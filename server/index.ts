import express from "express";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const app = express();
const PORT = 3001;

app.use(express.json({ limit: "10kb" }));

app.post("/api/verify-recaptcha", async (req, res) => {
  try {
    const { token } = req.body;

    const secretKey = process.env.RECAPTCHA_SECRET_KEY;

    if (!secretKey) {
      console.error("reCAPTCHA secret key is missing.");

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
        message: "Unable to contact reCAPTCHA verification service.",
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
      message: "An unexpected verification error occurred.",
    });
  }
});

app.listen(PORT, () => {
  console.log(
    `Achievo verification server running at http://localhost:${PORT}`,
  );
});
