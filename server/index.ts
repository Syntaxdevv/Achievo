import express from "express";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const app = express();
const PORT = 3001;

app.use(express.json({ limit: "10kb" }));

type TurnstileVerification = {
  success: boolean;
  hostname?: string;
  action?: string;
  "error-codes"?: string[];
};

app.post("/api/verify-turnstile", async (req, res) => {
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
      console.error("Turnstile configuration is missing.");

      return res.status(500).json({
        success: false,
        message: "Server security configuration error.",
      });
    }

    if (
      !token ||
      typeof token !== "string" ||
      token.length > 2048
    ) {
      return res.status(400).json({
        success: false,
        message: "A valid security token is required.",
      });
    }

    const response = await fetch(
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

    if (!response.ok) {
      return res.status(502).json({
        success: false,
        message: "Unable to contact Cloudflare verification.",
      });
    }

    const verification =
      (await response.json()) as TurnstileVerification;

    if (!verification.success) {
      return res.status(400).json({
        success: false,
        message: "Security verification failed. Please try again.",
      });
    }

    const verifiedHostname =
      verification.hostname?.toLowerCase();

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
});

app.listen(PORT, () => {
  console.log(
    `Achievo verification server running at http://localhost:${PORT}`,
  );
});
