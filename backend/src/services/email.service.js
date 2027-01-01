
const axios = require("axios");

const BREVO_API_URL = "https://api.brevo.com/v3/smtp/email";

async function sendEmail({ email, subject, text, html }) {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.EMAIL_FROM || process.env.SMTP_USER;

  if (!apiKey || !senderEmail) {
    throw new Error("Email service is not configured.");
  }

  try {
    const response = await axios.post(
      BREVO_API_URL,
      {
        sender: {
          name: "APD RECORDS",
          email: senderEmail,
        },
        to: [{ email }],
        subject,
        textContent: text,
        htmlContent: html,
      },
      {
        headers: {
          accept: "application/json",
          "api-key": apiKey,
          "content-type": "application/json",
        },
        timeout: 15000,
      }
    );

    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Email delivery failed.";

    console.error("Brevo email error:", message);
    throw new Error(message);
  }
}

async function sendVerificationOtpEmail({ name, email, otp }) {
  return sendEmail({
    email,
    subject: "Verify your APD RECORDS account",
    text: `Hello ${name},

Your APD RECORDS email verification code is: ${otp}

This code expires in 5 minutes.

If you did not create an APD RECORDS account, you can ignore this email.

APD RECORDS`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;padding:30px;color:#171717;">
        <h2 style="margin-bottom:8px;">Welcome to APD RECORDS</h2>
        <p>Hello ${escapeHtml(name)},</p>
        <p>Use the following code to verify your email address:</p>
        <div style="font-size:32px;font-weight:bold;letter-spacing:9px;padding:20px;background:#f3f3f3;text-align:center;border-radius:8px;">
          ${escapeHtml(otp)}
        </div>
        <p>This verification code expires in <strong>5 minutes</strong>.</p>
        <p>If you did not create an account, you can ignore this email.</p>
        <p style="margin-top:30px;">APD RECORDS</p>
      </div>
    `,
  });
}

async function sendVerificationEmail({ name, email, verificationUrl }) {
  return sendEmail({
    email,
    subject: "Verify your APD RECORDS account",
    text: `Hello ${name},

Verify your email address using this link:
${verificationUrl}

APD RECORDS`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;padding:30px;color:#171717;">
        <h2>Verify your email address</h2>
        <p>Hello ${escapeHtml(name)},</p>
        <p>Click the link below to verify your APD RECORDS account:</p>
        <p>
          <a href="${escapeHtml(verificationUrl)}"
             style="display:inline-block;padding:12px 22px;background:#171717;color:#fff;text-decoration:none;border-radius:6px;">
            Verify email
          </a>
        </p>
        <p>APD RECORDS</p>
      </div>
    `,
  });
}

async function sendLoginOtpEmail({ name, email, otp }) {
  return sendEmail({
    email,
    subject: "Your APD RECORDS login code",
    text: `Hello ${name},

Your APD RECORDS login verification code is: ${otp}

If you did not attempt to sign in, please secure your account.

APD RECORDS`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;padding:30px;color:#171717;">
        <h2>Login verification</h2>
        <p>Hello ${escapeHtml(name)},</p>
        <p>Your login verification code is:</p>
        <div style="font-size:32px;font-weight:bold;letter-spacing:9px;padding:20px;background:#f3f3f3;text-align:center;border-radius:8px;">
          ${escapeHtml(otp)}
        </div>
        <p>If you did not attempt to sign in, please secure your account.</p>
        <p>APD RECORDS</p>
      </div>
    `,
  });
}

async function sendPasswordResetOtpEmail({ name, email, otp }) {
  return sendEmail({
    email,
    subject: "Your APD RECORDS password reset code",
    text: `Hello ${name},

Your APD RECORDS password reset code is: ${otp}

This code expires in 5 minutes.

If you did not request a password reset, you can ignore this email.

APD RECORDS`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;padding:30px;color:#171717;">
        <h2>Password reset verification</h2>
        <p>Hello ${escapeHtml(name)},</p>
        <p>Use this code to reset your APD RECORDS password:</p>
        <div style="font-size:32px;font-weight:bold;letter-spacing:9px;padding:20px;background:#f3f3f3;text-align:center;border-radius:8px;">
          ${escapeHtml(otp)}
        </div>
        <p>This code expires in <strong>5 minutes</strong>.</p>
        <p>If you did not request a password reset, you can ignore this email.</p>
        <p style="margin-top:30px;">APD RECORDS</p>
      </div>
    `,
  });
}

// Legacy link-based email function retained for compatibility.
async function sendPasswordResetEmail({ name, email, resetUrl }) {
  return sendEmail({
    email,
    subject: "Reset your APD RECORDS password",
    text: `Hello ${name},

Use the following link to reset your password:
${resetUrl}

If you did not request a password reset, ignore this email.

APD RECORDS`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;padding:30px;color:#171717;">
        <h2>Password reset</h2>
        <p>Hello ${escapeHtml(name)},</p>
        <p>Click below to reset your password:</p>
        <p>
          <a href="${escapeHtml(resetUrl)}"
             style="display:inline-block;padding:12px 22px;background:#171717;color:#fff;text-decoration:none;border-radius:6px;">
            Reset password
          </a>
        </p>
        <p>If you did not request this, ignore this email.</p>
        <p>APD RECORDS</p>
      </div>
    `,
  });
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

module.exports = {
  sendVerificationOtpEmail,
  sendVerificationEmail,
  sendLoginOtpEmail,
  sendPasswordResetOtpEmail,
  sendPasswordResetEmail,
};
