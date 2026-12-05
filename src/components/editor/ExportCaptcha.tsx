import { useEffect, useRef, useState } from "react";
import { ShieldCheck, X } from "lucide-react";

type ExportCaptchaProps = {
  onVerified: () => void;
  onCancel: () => void;
};

type TurnstileOptions = {
  sitekey: string;
  action: string;
  theme: "light";
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": (errorCode: string) => void;
};

type TurnstileVerificationResult = {
  success?: boolean;
  message?: string;
};

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: TurnstileOptions) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

const SCRIPT_ID = "cloudflare-turnstile-script";

const SCRIPT_URL =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

let turnstileScriptPromise: Promise<void> | null = null;

function loadTurnstileScript(): Promise<void> {
  if (window.turnstile) {
    return Promise.resolve();
  }

  if (turnstileScriptPromise) {
    return turnstileScriptPromise;
  }

  turnstileScriptPromise = new Promise((resolve, reject) => {
    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;

    if (!script) {
      script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src = SCRIPT_URL;
      script.async = true;
      script.defer = true;

      document.head.appendChild(script);
    }

    const handleLoad = () => {
      if (window.turnstile) {
        resolve();
      } else {
        turnstileScriptPromise = null;
        reject(new Error("Turnstile failed to initialize."));
      }
    };

    const handleError = () => {
      turnstileScriptPromise = null;
      reject(new Error("Unable to load Cloudflare Turnstile."));
    };

    script.addEventListener("load", handleLoad, { once: true });
    script.addEventListener("error", handleError, { once: true });
  });

  return turnstileScriptPromise;
}

export default function ExportCaptcha({
  onVerified,
  onCancel,
}: ExportCaptchaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;

  const handleVerification = async (token: string) => {
    if (!token) {
      setError("Please complete the security verification.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/verify-turnstile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token }),
      });

      const responseText = await response.text();

      let result: TurnstileVerificationResult;

      try {
        result = JSON.parse(responseText);
      } catch {
        console.error("[Turnstile] Invalid server response:", responseText);

        throw new Error(
          "The server returned an invalid response. Please try again.",
        );
      }

      if (!response.ok || !result.success) {
        console.error("[Turnstile] Verification rejected:", {
          status: response.status,
          message: result.message,
        });

        throw new Error(result.message || "Security verification failed.");
      }

      onVerified();
    } catch (err) {
      console.error("[Turnstile] Verification request error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to verify your request. Please try again.",
      );

      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.reset(widgetIdRef.current);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!siteKey || !containerRef.current) {
      return;
    }

    let cancelled = false;

    loadTurnstileScript()
      .then(() => {
        if (cancelled || !containerRef.current || !window.turnstile) {
          return;
        }

        widgetIdRef.current = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          action: "resume_export",
          theme: "light",

          callback: (token) => {
            void handleVerification(token);
          },

          "expired-callback": () => {
            setError("Verification expired. Please verify again.");
          },

          "error-callback": (errorCode) => {
            console.error("[Turnstile] Error code:", errorCode);

            setError(`Verification failed. Error code: ${errorCode}`);
          },
        });
      })
      .catch((err) => {
        console.error("[Turnstile] Script loading error:", err);

        if (!cancelled) {
          setError(
            "Unable to load Cloudflare Turnstile. Please refresh and try again.",
          );
        }
      });

    return () => {
      cancelled = true;

      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [siteKey]);

  if (!siteKey) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#17243A]/50 p-4">
        <div className="w-full max-w-md bg-white p-6 shadow-xl">
          <p className="text-sm font-semibold text-[#A92338]">
            Security configuration missing
          </p>

          <p className="mt-2 text-sm text-[#737B85]">
            Please check your Cloudflare Turnstile site key configuration.
          </p>

          <button
            onClick={onCancel}
            className="mt-5 w-full bg-[#17243A] px-4 py-3 text-sm font-semibold text-white"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#17243A]/50 p-4">
      <div className="w-full max-w-md border border-[#E9E4D9] bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center bg-[#F7F4EF]">
              <ShieldCheck size={20} className="text-[#A92338]" />
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#17243A]">
                Security Verification
              </h2>

              <p className="mt-0.5 text-xs text-[#737B85]">
                Verify before exporting your resume.
              </p>
            </div>
          </div>

          <button
            onClick={onCancel}
            disabled={loading}
            className="text-[#737B85] transition hover:text-[#17243A] disabled:opacity-50"
            aria-label="Close verification"
          >
            <X size={20} />
          </button>
        </div>

        <div className="my-6 flex min-h-[65px] justify-center">
          <div ref={containerRef} />
        </div>

        {error && (
          <p className="mb-4 text-center text-xs text-[#A92338]">{error}</p>
        )}

        {loading && (
          <p className="mb-4 text-center text-xs text-[#737B85]">
            Verifying your request...
          </p>
        )}

        <button
          onClick={onCancel}
          disabled={loading}
          className="w-full border border-[#E9E4D9] px-4 py-3 text-sm font-semibold text-[#263B55] transition hover:bg-[#F7F4EF] disabled:opacity-50">
          Cancel
        </button>
      </div>
    </div>
  );
}
