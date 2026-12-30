
const bcrypt = require('bcryptjs');
const crypto = require('node:crypto');

const User = require('../../users/models/User');

const {
  sendVerificationEmail,
  sendLoginOtpEmail,
  sendPasswordResetEmail,
} = require('../../../services/email.service');

const VERIFICATION_EXPIRY_MS = 24 * 60 * 60 * 1000;
const RESEND_COOLDOWN_MS = 60 * 1000;

const LOGIN_OTP_EXPIRY_MS = 5 * 60 * 1000;
const LOGIN_OTP_COOLDOWN_MS = 60 * 1000;
const LOGIN_OTP_MAX_ATTEMPTS = 5;

const PASSWORD_RESET_EXPIRY_MS = 60 * 60 * 1000;

function createHttpError(message, statusCode) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

function hashToken(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function createVerificationToken() {
  const rawToken = crypto.randomBytes(32).toString('hex');

  return {
    rawToken,
    hashedToken: hashToken(rawToken),
  };
}

// EMAIL VERIFICATION

async function sendVerificationForUser(user) {
  const { rawToken, hashedToken } = createVerificationToken();

  user.emailVerificationToken = hashedToken;
  user.emailVerificationExpires = new Date(
    Date.now() + VERIFICATION_EXPIRY_MS
  );

  user.emailVerificationSentAt = undefined;

  await user.save();

  const clientUrl = (process.env.CLIENT_URL || 'http://localhost:5173')
    .replace(/\/+$/, '');

  const verificationUrl =
    `${clientUrl}/verify-email?token=${encodeURIComponent(rawToken)}`;

  try {
    await sendVerificationEmail({
      name: user.name,
      email: user.email,
      verificationUrl,
    });

    user.emailVerificationSentAt = new Date();
    await user.save();

    console.log(`Verification email sent successfully to ${user.email}`);
  } catch (error) {
    user.emailVerificationSentAt = undefined;
    await user.save();

    console.error('EMAIL SENDING ERROR:', error.message);

    throw createHttpError(
      'Your account was created, but the verification email could not be sent. Please try resending it.',
      503
    );
  }
}

async function registerUser({ name, email, password }) {
  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await User.findOne({
    email: normalizedEmail,
  });

  if (existingUser) {
    throw createHttpError(
      'An account with this email already exists',
      409
    );
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await User.create({
    name,
    email: normalizedEmail,
    password: hashedPassword,
    role: 'artist',
    isEmailVerified: false,
  });

  await sendVerificationForUser(user);

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    isEmailVerified: user.isEmailVerified,
    createdAt: user.createdAt,
  };
}

async function verifyEmail(rawToken) {
  if (!rawToken || typeof rawToken !== 'string') {
    throw createHttpError('Verification token is missing', 400);
  }

  const hashedToken = hashToken(rawToken);

  const user = await User.findOne({
    emailVerificationToken: hashedToken,
    emailVerificationExpires: { $gt: new Date() },
    isEmailVerified: false,
  }).select('+emailVerificationToken +emailVerificationExpires');

  if (!user) {
    throw createHttpError(
      'This verification link is invalid or has expired. Please request a new one.',
      400
    );
  }

  user.isEmailVerified = true;
  user.emailVerificationToken = undefined;
  user.emailVerificationExpires = undefined;
  user.emailVerificationSentAt = undefined;

  await user.save();

  return {
    email: user.email,
    isEmailVerified: user.isEmailVerified,
  };
}

async function resendVerificationEmail(email) {
  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail,
    isEmailVerified: false,
    isActive: true,
  }).select('+emailVerificationSentAt');

  if (!user) return;

  const lastSentAt = user.emailVerificationSentAt
    ? new Date(user.emailVerificationSentAt).getTime()
    : 0;

  if (Date.now() - lastSentAt < RESEND_COOLDOWN_MS) {
    return;
  }

  await sendVerificationForUser(user);
}

// LOGIN STEP 1: VERIFY PASSWORD AND SEND OTP

async function loginUser({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail,
  }).select('+password +loginOtpSentAt');

  if (!user || !user.isActive) {
    throw createHttpError('Invalid email or password', 401);
  }

  const passwordMatches = await bcrypt.compare(
    password,
    user.password
  );

  if (!passwordMatches) {
    throw createHttpError('Invalid email or password', 401);
  }

  if (!user.isEmailVerified) {
    throw createHttpError(
      'Please verify your email before logging in.',
      403
    );
  }

  const lastSentAt = user.loginOtpSentAt
    ? new Date(user.loginOtpSentAt).getTime()
    : 0;

  if (Date.now() - lastSentAt < LOGIN_OTP_COOLDOWN_MS) {
    throw createHttpError(
      'A login verification code was recently sent. Please check your email.',
      429
    );
  }

  const otp = crypto.randomInt(100000, 1000000).toString();

  user.loginOtpHash = hashToken(otp);
  user.loginOtpExpires = new Date(
    Date.now() + LOGIN_OTP_EXPIRY_MS
  );
  user.loginOtpAttempts = 0;
  user.loginOtpSentAt = new Date();

  await user.save();

  try {
    await sendLoginOtpEmail({
      name: user.name,
      email: user.email,
      otp,
    });

    console.log(`Login OTP sent to ${user.email}`);
  } catch (error) {
    user.loginOtpHash = undefined;
    user.loginOtpExpires = undefined;
    user.loginOtpAttempts = 0;
    user.loginOtpSentAt = undefined;

    await user.save();

    console.error('LOGIN OTP EMAIL ERROR:', error.message);

    throw createHttpError(
      'Unable to send the login verification code. Please try again.',
      503
    );
  }

  return {
    requiresOtp: true,
    email: user.email,
    message: 'A verification code has been sent to your email address.',
  };
}

// LOGIN STEP 2: VERIFY OTP AND COMPLETE LOGIN

async function verifyLoginOtp({ email, otp }) {
  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail,
    isActive: true,
    isEmailVerified: true,
  }).select(
    '+loginOtpHash +loginOtpExpires +loginOtpAttempts'
  );

  if (!user || !user.loginOtpHash) {
    throw createHttpError(
      'No active login verification request was found. Please sign in again.',
      400
    );
  }

  if (
    !user.loginOtpExpires ||
    user.loginOtpExpires.getTime() <= Date.now()
  ) {
    user.loginOtpHash = undefined;
    user.loginOtpExpires = undefined;
    user.loginOtpAttempts = 0;
    user.loginOtpSentAt = undefined;

    await user.save();

    throw createHttpError(
      'Your verification code has expired. Please sign in again.',
      400
    );
  }

  if (user.loginOtpAttempts >= LOGIN_OTP_MAX_ATTEMPTS) {
    user.loginOtpHash = undefined;
    user.loginOtpExpires = undefined;
    user.loginOtpAttempts = 0;
    user.loginOtpSentAt = undefined;

    await user.save();

    throw createHttpError(
      'Too many incorrect attempts. Please sign in again.',
      429
    );
  }

  const suppliedOtpHash = hashToken(String(otp));
  const storedOtpHash = user.loginOtpHash;

  const matches = crypto.timingSafeEqual(
    Buffer.from(suppliedOtpHash, 'hex'),
    Buffer.from(storedOtpHash, 'hex')
  );

  if (!matches) {
    user.loginOtpAttempts += 1;

    const attemptsRemaining =
      LOGIN_OTP_MAX_ATTEMPTS - user.loginOtpAttempts;

    if (attemptsRemaining <= 0) {
      user.loginOtpHash = undefined;
      user.loginOtpExpires = undefined;
      user.loginOtpAttempts = 0;
      user.loginOtpSentAt = undefined;
    }

    await user.save();

    throw createHttpError(
      attemptsRemaining > 0
        ? `Incorrect verification code. ${attemptsRemaining} attempts remaining.`
        : 'Too many incorrect attempts. Please sign in again.',
      attemptsRemaining > 0 ? 401 : 429
    );
  }

  user.loginOtpHash = undefined;
  user.loginOtpExpires = undefined;
  user.loginOtpAttempts = 0;
  user.loginOtpSentAt = undefined;

  user.lastLoginAt = new Date();

  await user.save();

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    isEmailVerified: user.isEmailVerified,
    lastLoginAt: user.lastLoginAt,
  };
}

// RESEND LOGIN OTP

async function resendLoginOtp(email) {
  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail,
    isActive: true,
    isEmailVerified: true,
  }).select(
    '+loginOtpHash +loginOtpExpires +loginOtpSentAt'
  );

  if (!user || !user.loginOtpHash) {
    throw createHttpError(
      'No pending login verification was found. Please sign in again.',
      400
    );
  }

  const lastSentAt = user.loginOtpSentAt
    ? new Date(user.loginOtpSentAt).getTime()
    : 0;

  const timeSinceLastSent = Date.now() - lastSentAt;

  if (timeSinceLastSent < LOGIN_OTP_COOLDOWN_MS) {
    const secondsRemaining = Math.ceil(
      (LOGIN_OTP_COOLDOWN_MS - timeSinceLastSent) / 1000
    );

    throw createHttpError(
      `Please wait ${secondsRemaining} seconds before requesting another code.`,
      429
    );
  }

  const otp = crypto.randomInt(100000, 1000000).toString();

  user.loginOtpHash = hashToken(otp);
  user.loginOtpExpires = new Date(
    Date.now() + LOGIN_OTP_EXPIRY_MS
  );
  user.loginOtpAttempts = 0;
  user.loginOtpSentAt = new Date();

  await user.save();

  try {
    await sendLoginOtpEmail({
      name: user.name,
      email: user.email,
      otp,
    });

    console.log(`Login OTP resent to ${user.email}`);
  } catch (error) {
    user.loginOtpHash = undefined;
    user.loginOtpExpires = undefined;
    user.loginOtpAttempts = 0;
    user.loginOtpSentAt = undefined;

    await user.save();

    console.error('LOGIN OTP RESEND ERROR:', error.message);

    throw createHttpError(
      'Unable to resend the verification code. Please try again.',
      503
    );
  }

  return {
    email: user.email,
    message: 'A new verification code has been sent to your email address.',
  };
}

// FORGOT PASSWORD: GENERATE AND SEND RESET LINK

async function forgotPassword(email) {
  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail,
    isActive: true,
    isEmailVerified: true,
  });

  // Do not reveal whether an email address has an account.
  if (!user) {
    return {
      message:
        'If an account exists with this email, password recovery instructions will be sent.',
    };
  }

  const { rawToken, hashedToken } = createVerificationToken();

  user.passwordResetToken = hashedToken;
  user.passwordResetExpires = new Date(
    Date.now() + PASSWORD_RESET_EXPIRY_MS
  );

  await user.save();

  const clientUrl = (process.env.CLIENT_URL || 'http://localhost:5173')
    .replace(/\/+$/, '');

  const resetUrl =
    `${clientUrl}/reset-password?token=${encodeURIComponent(rawToken)}`;

  try {
    await sendPasswordResetEmail({
      name: user.name,
      email: user.email,
      resetUrl,
    });

    console.log(`Password reset email sent to ${user.email}`);
  } catch (error) {
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;

    await user.save();

    console.error('PASSWORD RESET EMAIL ERROR:', error.message);

    throw createHttpError(
      'Unable to send password recovery instructions. Please try again later.',
      503
    );
  }

  return {
    message:
      'If an account exists with this email, password recovery instructions will be sent.',
  };
}

// RESET PASSWORD: VALIDATE TOKEN AND SAVE NEW PASSWORD

async function resetPassword({ token, password }) {
  if (!token || typeof token !== 'string') {
    throw createHttpError(
      'Password reset token is missing or invalid.',
      400
    );
  }

  const hashedToken = hashToken(token);

  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: new Date() },
    isActive: true,
  }).select('+passwordResetToken +passwordResetExpires');

  if (!user) {
    throw createHttpError(
      'This password reset link is invalid or has expired. Please request a new one.',
      400
    );
  }

  user.password = await bcrypt.hash(password, 12);

  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;

  // Invalidate any outstanding login verification code.
  user.loginOtpHash = undefined;
  user.loginOtpExpires = undefined;
  user.loginOtpAttempts = 0;
  user.loginOtpSentAt = undefined;

  await user.save();

  console.log(`Password successfully reset for ${user.email}`);

  return {
    message:
      'Your password has been reset successfully. You can now sign in with your new password.',
  };
}

module.exports = {
  registerUser,
  loginUser,
  verifyLoginOtp,
  resendLoginOtp,
  verifyEmail,
  resendVerificationEmail,
  forgotPassword,
  resetPassword,
};
