
const nodemailer = require('nodemailer');

function createTransporter() {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    SMTP_USER,
    SMTP_PASS,
  } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error(
      'Email configuration is incomplete. Check SMTP_HOST, SMTP_USER and SMTP_PASS.'
    );
  }

  const port = Number(SMTP_PORT || 587);

  console.log('[SMTP] Creating transporter:', {
    host: SMTP_HOST,
    port,
    secure: SMTP_SECURE === 'true',
    userConfigured: Boolean(SMTP_USER),
    passwordConfigured: Boolean(SMTP_PASS),
  });

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: SMTP_SECURE === 'true',

    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 20000,

    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

// EMAIL VERIFICATION

async function sendVerificationEmail({ name, email, verificationUrl }) {
  const transporter = createTransporter();

  const safeName = escapeHtml(name);
  const safeUrl = escapeHtml(verificationUrl);
  const from = process.env.EMAIL_FROM || process.env.SMTP_USER;

  try {
    const info = await transporter.sendMail({
      from,
      to: email,
      subject: 'Verify your APD Records account',

      text: [
        `Hello ${name},`,
        '',
        'Welcome to APD Records!',
        '',
        'Thank you for joining APD Records.',
        'Please verify your email address using the link below:',
        '',
        verificationUrl,
        '',
        'This verification link expires in 24 hours.',
        'If you did not create this account, you can ignore this email.',
      ].join('\n'),

      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Verify your APD Records account</title>
          </head>

          <body style="margin:0;padding:40px 16px;background:#101114;font-family:Arial,Helvetica,sans-serif;">
            <div style="max-width:520px;margin:0 auto;padding:40px 32px;background:#191a1f;border:1px solid #303139;border-radius:14px;">
              <div style="text-align:center;margin-bottom:32px;">
                <h1 style="margin:0;color:#ffffff;font-size:28px;letter-spacing:4px;">
                  APD RECORDS
                </h1>
                <p style="margin:10px 0 0;color:#a1a1aa;font-size:11px;letter-spacing:3px;">
                  MUSIC DISTRIBUTION
                </p>
              </div>

              <div style="height:1px;background:#38383f;margin-bottom:30px;"></div>

              <h2 style="color:#ffffff;font-size:23px;margin:0 0 16px;">
                Verify your email
              </h2>

              <p style="color:#c4c4cc;font-size:15px;line-height:1.7;">
                Hello ${safeName},
              </p>

              <p style="color:#c4c4cc;font-size:15px;line-height:1.7;">
                Welcome to APD Records. We're excited to have you join our music distribution platform.
              </p>

              <p style="color:#c4c4cc;font-size:15px;line-height:1.7;">
                Please verify your email address to activate your artist account.
              </p>

              <div style="text-align:center;margin:32px 0;">
                <a href="${safeUrl}"
                   style="display:inline-block;padding:15px 32px;background:#d4a94e;color:#151515;text-decoration:none;border-radius:6px;font-size:14px;font-weight:bold;letter-spacing:1px;">
                  VERIFY EMAIL
                </a>
              </div>

              <p style="color:#a1a1aa;font-size:13px;line-height:1.7;">
                This verification link expires in 24 hours.
              </p>

              <p style="color:#a1a1aa;font-size:13px;line-height:1.7;">
                If you did not create an APD Records account, you can safely ignore this email.
              </p>

              <div style="height:1px;background:#38383f;margin:30px 0 20px;"></div>

              <p style="color:#71717a;font-size:11px;line-height:1.6;text-align:center;">
                © ${new Date().getFullYear()} APD Records. All rights reserved.
              </p>
            </div>
          </body>
        </html>
      `,
    });

    console.log('[SMTP] Verification email accepted:', {
      messageId: info.messageId,
      accepted: info.accepted,
      rejected: info.rejected,
    });

    return info;
  } catch (error) {
    console.error('[SMTP] Verification email failed:', error.code, error.message);
    throw error;
  }
}

// LOGIN OTP EMAIL

async function sendLoginOtpEmail({ name, email, otp }) {
  const transporter = createTransporter();

  const safeName = escapeHtml(name);
  const safeOtp = escapeHtml(otp);
  const from = process.env.EMAIL_FROM || process.env.SMTP_USER;

  try {
    const info = await transporter.sendMail({
      from,
      to: email,
      subject: 'Your APD Records login verification code',

      text: [
        `Hello ${name},`,
        '',
        'A login attempt was made on your APD Records account.',
        '',
        `Your login verification code is: ${otp}`,
        '',
        'This code expires in 5 minutes.',
        'You have a maximum of 5 attempts to enter the correct code.',
        '',
        'If you did not attempt to log in, please secure your account.',
        '',
        'APD Records',
        'Music Distribution',
      ].join('\n'),

      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>APD Records Login Verification</title>
          </head>

          <body style="margin:0;padding:40px 16px;background:#101114;font-family:Arial,Helvetica,sans-serif;">
            <div style="max-width:520px;margin:0 auto;padding:40px 32px;background:#191a1f;border:1px solid #303139;border-radius:14px;">
              <div style="text-align:center;margin-bottom:32px;">
                <h1 style="margin:0;color:#ffffff;font-size:28px;letter-spacing:4px;">
                  APD RECORDS
                </h1>
                <p style="margin:10px 0 0;color:#a1a1aa;font-size:11px;letter-spacing:3px;">
                  MUSIC DISTRIBUTION
                </p>
              </div>

              <div style="height:1px;background:#38383f;margin-bottom:30px;"></div>

              <h2 style="color:#ffffff;font-size:23px;margin:0 0 16px;">
                Login verification
              </h2>

              <p style="color:#c4c4cc;font-size:15px;line-height:1.7;">
                Hello ${safeName},
              </p>

              <p style="color:#c4c4cc;font-size:15px;line-height:1.7;">
                Please use the following one-time password to complete your APD Records login.
              </p>

              <div style="margin:30px 0;padding:22px;background:#222329;border:1px solid #d4a94e;border-radius:8px;text-align:center;">
                <p style="margin:0 0 12px;color:#a1a1aa;font-size:11px;letter-spacing:2px;">
                  YOUR VERIFICATION CODE
                </p>

                <div style="color:#d4a94e;font-size:36px;font-weight:bold;letter-spacing:10px;">
                  ${safeOtp}
                </div>
              </div>

              <p style="color:#c4c4cc;font-size:14px;line-height:1.7;">
                This code expires in <strong style="color:#ffffff;">5 minutes</strong>.
                You have a maximum of 5 attempts.
              </p>

              <p style="color:#a1a1aa;font-size:13px;line-height:1.7;">
                Never share this code with anyone. APD Records will never ask you to disclose your OTP.
              </p>

              <p style="color:#a1a1aa;font-size:13px;line-height:1.7;">
                If you did not attempt to log in, you can ignore this email and consider changing your password.
              </p>

              <div style="height:1px;background:#38383f;margin:30px 0 20px;"></div>

              <p style="color:#71717a;font-size:11px;line-height:1.6;text-align:center;">
                © ${new Date().getFullYear()} APD Records. All rights reserved.
              </p>
            </div>
          </body>
        </html>
      `,
    });

    console.log('[SMTP] Login OTP email accepted:', {
      messageId: info.messageId,
      accepted: info.accepted,
      rejected: info.rejected,
    });

    return info;
  } catch (error) {
    console.error('[SMTP] Login OTP email failed:', error.code, error.message);
    throw error;
  }
}

// PASSWORD RESET EMAIL

async function sendPasswordResetEmail({ name, email, resetUrl }) {
  const transporter = createTransporter();

  const safeName = escapeHtml(name);
  const safeUrl = escapeHtml(resetUrl);
  const from = process.env.EMAIL_FROM || process.env.SMTP_USER;

  try {
    const info = await transporter.sendMail({
      from,
      to: email,
      subject: 'Reset your APD Records password',

      text: [
        `Hello ${name},`,
        '',
        'We received a request to reset your APD Records password.',
        '',
        'Use the link below to create a new password:',
        '',
        resetUrl,
        '',
        'This link expires in 1 hour and can only be used once.',
        '',
        'If you did not request a password reset, ignore this email.',
        '',
        'APD Records',
        'Music Distribution',
      ].join('\n'),

      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Reset your APD Records password</title>
          </head>

          <body style="margin:0;padding:40px 16px;background:#101114;font-family:Arial,Helvetica,sans-serif;">
            <div style="max-width:520px;margin:0 auto;padding:40px 32px;background:#191a1f;border:1px solid #303139;border-radius:14px;">
              <div style="text-align:center;margin-bottom:32px;">
                <h1 style="margin:0;color:#ffffff;font-size:28px;letter-spacing:4px;">
                  APD RECORDS
                </h1>
                <p style="margin:10px 0 0;color:#a1a1aa;font-size:11px;letter-spacing:3px;">
                  MUSIC DISTRIBUTION
                </p>
              </div>

              <div style="height:1px;background:#38383f;margin-bottom:30px;"></div>

              <h2 style="color:#ffffff;font-size:23px;margin:0 0 16px;">
                Reset your password
              </h2>

              <p style="color:#c4c4cc;font-size:15px;line-height:1.7;">
                Hello ${safeName},
              </p>

              <p style="color:#c4c4cc;font-size:15px;line-height:1.7;">
                We received a request to reset the password associated with your APD Records account.
              </p>

              <p style="color:#c4c4cc;font-size:15px;line-height:1.7;">
                Click the button below to securely create a new password.
              </p>

              <div style="text-align:center;margin:32px 0;">
                <a href="${safeUrl}"
                   style="display:inline-block;padding:15px 32px;background:#d4a94e;color:#151515;text-decoration:none;border-radius:6px;font-size:14px;font-weight:bold;letter-spacing:1px;">
                  RESET PASSWORD
                </a>
              </div>

              <p style="color:#a1a1aa;font-size:13px;line-height:1.7;">
                This password reset link expires in 1 hour and can only be used once.
              </p>

              <p style="color:#a1a1aa;font-size:13px;line-height:1.7;">
                If you did not request this password reset, you can safely ignore this email. Your current password will remain unchanged.
              </p>

              <div style="height:1px;background:#38383f;margin:30px 0 20px;"></div>

              <p style="color:#71717a;font-size:11px;line-height:1.6;text-align:center;">
                © ${new Date().getFullYear()} APD Records. All rights reserved.
              </p>
            </div>
          </body>
        </html>
      `,
    });

    console.log('[SMTP] Password reset email accepted:', {
      messageId: info.messageId,
      accepted: info.accepted,
      rejected: info.rejected,
    });

    return info;
  } catch (error) {
    console.error('[SMTP] Password reset email failed:', error.code, error.message);
    throw error;
  }
}

module.exports = {
  sendVerificationEmail,
  sendLoginOtpEmail,
  sendPasswordResetEmail,
};
