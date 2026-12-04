import type { VercelRequest, VercelResponse } from "@vercel/node";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed.",
    });
  }

  try {
    const { token } = req.body ?? {};
    const secretKey = process.env.RECAPTCHA_SECRET_KEY;

    if (!secretKey) {
      return res.status(500).json({
        success: false,
        message: "Server configuration error.",
      });
    }

    if (!token || typeof token !== "string") {
      return res.status(400).json({
        success: false,
        message: "CAPTCHA token is required.",
      });
    }

    const response = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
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

    if (!response.ok) {
      return res.status(502).json({
        success: false,
        message: "Unable to contact reCAPTCHA.",
      });
    }

    const verification = await response.json();

    if (!verification.success) {
      return res.status(400).json({
        success: false,
        message: "CAPTCHA verification failed.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "CAPTCHA verification successful.",
    });
  } catch (error) {
    console.error("reCAPTCHA verification error:", error);

    return res.status(500).json({
      success: false,
      message: "Unexpected verification error.",
    });
  }
}
