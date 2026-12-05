import type { VercelRequest, VercelResponse } from "@vercel/node";

type TurnstileVerification = {
  success: boolean;
  hostname?: string;
  action?: string;
  "error-codes"?: string[];
};

export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed.",
    });
  }

  try {
    const { token } = req.body ?? {};

    const secretKey = process.env.TURNSTILE_SECRET_KEY;

    const allowedHostnames = (
      process.env.TURNSTILE_HOSTNAMES ?? ""
    )
      .split(",")
      .map((hostname) => hostname.trim().toLowerCase())
      .filter(Boolean);

    if (!secretKey || allowedHostnames.length === 0) {
      console.error("Turnstile server configuration is missing.");

      return res.status(500).json({
        success: false,
        message: "Server security configuration error.",
      });
    }

    if (
      typeof token !== "string" ||
      !token ||
      token.length > 2048
    ) {
      return res.status(400).json({
        success: false,
        message: "A valid security token is required.",
      });
    }

    const verificationResponse = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          secret: secretKey,
          response: token,
        }),
      },
    );

    if (!verificationResponse.ok) {
      console.error(
        "Cloudflare response status:",
        verificationResponse.status,
      );

      return res.status(502).json({
        success: false,
        message: "Unable to contact Cloudflare verification.",
      });
    }

    const verification =
      (await verificationResponse.json()) as TurnstileVerification;

    if (!verification.success) {
      console.error(
        "Turnstile verification failed:",
        verification["error-codes"],
      );

      return res.status(400).json({
        success: false,
        message: "Security verification failed. Please try again.",
      });
    }

    const verifiedHostname = verification.hostname?.toLowerCase();

    if (
      !verifiedHostname ||
      !allowedHostnames.includes(verifiedHostname)
    ) {
      return res.status(403).json({
        success: false,
        message: "Verification hostname mismatch.",
      });
    }

    if (verification.action !== "resume_export") {
      return res.status(403).json({
        success: false,
        message: "Verification action mismatch.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Security verification successful.",
    });
  } catch (error) {
    console.error("Turnstile verification error:", error);

    return res.status(500).json({
      success: false,
      message: "Unexpected verification error.",
    });
  }
}
