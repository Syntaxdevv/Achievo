import { useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { ShieldCheck, X } from "lucide-react";

type ExportCaptchaProps = {
  onVerified: () => void;
  onCancel: () => void;
};

export default function ExportCaptcha({
  onVerified,
  onCancel,
}: ExportCaptchaProps) {
  const captchaRef = useRef<ReCAPTCHA>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

  const handleVerification = async (token: string | null) => {
    if (!token) {
      setError("Please complete the CAPTCHA verification.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/verify-recaptcha", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Verification failed.");
      }

      onVerified();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to verify CAPTCHA. Please try again.",
      );

      captchaRef.current?.reset();
    } finally {
      setLoading(false);
    }
  };

  if (!siteKey) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#17243A]/50 p-4">
        <div className="w-full max-w-md bg-white p-6 shadow-xl">
          <p className="text-sm font-semibold text-[#A92338]">
            CAPTCHA configuration missing
          </p>
          <p className="mt-2 text-sm text-[#737B85]">
            Please check your reCAPTCHA site key configuration.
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
            className="text-[#737B85] transition hover:text-[#17243A]"
            aria-label="Close verification">
            <X size={20} />
          </button>
        </div>

        <div className="my-6 flex justify-center">
          <ReCAPTCHA
            ref={captchaRef}
            sitekey={siteKey}
            onChange={handleVerification}
            onExpired={() => setError("CAPTCHA expired. Please verify again.")}
            onErrored={() =>
              setError("CAPTCHA failed to load. Please refresh and try again.")
            }
          />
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
