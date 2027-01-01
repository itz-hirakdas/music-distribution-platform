
const bcrypt = require('bcryptjs');
const crypto = require('node:crypto');

const User = require('../../users/models/User');

const {
  sendVerificationOtpEmail,
  sendPasswordResetOtpEmail,
} = require('../../../services/email.service');

const VERIFICATION_OTP_EXPIRY_MS = 5 * 60 * 1000;
const VERIFICATION_OTP_COOLDOWN_MS = 60 * 1000;
const VERIFICATION_OTP_MAX_ATTEMPTS = 5;

const PASSWORD_RESET_OTP_EXPIRY_MS = 5 * 60 * 1000;
const PASSWORD_RESET_TOKEN_EXPIRY_MS = 10 * 60 * 1000;
const PASSWORD_RESET_OTP_COOLDOWN_MS = 60 * 1000;
const PASSWORD_RESET_OTP_MAX_ATTEMPTS = 5;

function createHttpError(message, statusCode) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

function hashToken(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function compareOtp(suppliedValue, storedHash) {
  if (
    typeof storedHash !== 'string' ||
    !/^[a-f0-9]{64}$/i.test(storedHash)
  ) {
    return false;
  }

  const suppliedHash = hashToken(String(suppliedValue));

  return crypto.timingSafeEqual(
    Buffer.from(suppliedHash, 'hex'),
    Buffer.from(storedHash, 'hex')
  );
}

// ============================================
// REGISTRATION EMAIL OTP
// ============================================

function clearVerificationOtp(user) {
  user.emailVerificationOtpHash = undefined;
  user.emailVerificationOtpExpires = undefined;
  user.emailVerificationOtpAttempts = 0;
  user.emailVerificationSentAt = undefined;

  user.emailVerificationToken = undefined;
  user.emailVerificationExpires = undefined;
}

async function sendVerificationOtp(user) {
  const otp = crypto.randomInt(100000, 1000000).toString();

  user.emailVerificationOtpHash = hashToken(otp);
  user.emailVerificationOtpExpires = new Date(
    Date.now() + VERIFICATION_OTP_EXPIRY_MS
  );
  user.emailVerificationOtpAttempts = 0;
  user.emailVerificationSentAt = new Date();

  user.emailVerificationToken = undefined;
  user.emailVerificationExpires = undefined;

  await user.save();

  try {
    await sendVerificationOtpEmail({
      name: user.name,
      email: user.email,
      otp,
    });

    console.log(`Registration verification OTP sent to ${user.email}`);
  } catch (error) {
    clearVerificationOtp(user);
    await user.save();

    console.error('REGISTRATION OTP EMAIL ERROR:', error.message);

    throw createHttpError(
      'Your account was created, but the verification code could not be sent. Please request another code.',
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

  await sendVerificationOtp(user);

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    isEmailVerified: user.isEmailVerified,
    createdAt: user.createdAt,
  };
}

// ============================================
// VERIFY REGISTRATION EMAIL OTP
// ============================================

async function verifyEmail({ email, otp }) {
  if (!email || !otp || !/^\d{6}$/.test(String(otp))) {
    throw createHttpError(
      'A valid email address and 6-digit verification code are required.',
      400
    );
  }

  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail,
    isActive: true,
    isEmailVerified: false,
  }).select(
    '+emailVerificationOtpHash ' +
    '+emailVerificationOtpExpires ' +
    '+emailVerificationOtpAttempts'
  );

  if (!user || !user.emailVerificationOtpHash) {
    throw createHttpError(
      'No active email verification request was found.',
      400
    );
  }

  if (
    !user.emailVerificationOtpExpires ||
    user.emailVerificationOtpExpires.getTime() <= Date.now()
  ) {
    clearVerificationOtp(user);
    await user.save();

    throw createHttpError(
      'Your verification code has expired. Please request another code.',
      400
    );
  }

  if (
    user.emailVerificationOtpAttempts >= VERIFICATION_OTP_MAX_ATTEMPTS
  ) {
    clearVerificationOtp(user);
    await user.save();

    throw createHttpError(
      'Too many incorrect attempts. Please request another verification code.',
      429
    );
  }

  const matches = compareOtp(
    String(otp),
    user.emailVerificationOtpHash
  );

  if (!matches) {
    user.emailVerificationOtpAttempts += 1;

    const attemptsRemaining =
      VERIFICATION_OTP_MAX_ATTEMPTS -
      user.emailVerificationOtpAttempts;

    if (attemptsRemaining <= 0) {
      clearVerificationOtp(user);
    }

    await user.save();

    throw createHttpError(
      attemptsRemaining > 0
        ? `Incorrect verification code. ${attemptsRemaining} attempts remaining.`
        : 'Too many incorrect attempts. Please request another verification code.',
      attemptsRemaining > 0 ? 401 : 429
    );
  }

  user.isEmailVerified = true;

  clearVerificationOtp(user);

  await user.save();

  console.log(`Email successfully verified for ${user.email}`);

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    isEmailVerified: user.isEmailVerified,
  };
}

// ============================================
// RESEND REGISTRATION OTP
// ============================================

async function resendVerificationEmail(email) {
  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail,
    isEmailVerified: false,
    isActive: true,
  }).select(
    '+emailVerificationOtpHash ' +
    '+emailVerificationOtpExpires ' +
    '+emailVerificationSentAt'
  );

  if (!user) return;

  const lastSentAt = user.emailVerificationSentAt
    ? new Date(user.emailVerificationSentAt).getTime()
    : 0;

  const timeSinceLastSent = Date.now() - lastSentAt;

  if (timeSinceLastSent < VERIFICATION_OTP_COOLDOWN_MS) {
    throw createHttpError(
      `Please wait ${Math.ceil(
        (VERIFICATION_OTP_COOLDOWN_MS - timeSinceLastSent) / 1000
      )} seconds before requesting another code.`,
      429
    );
  }

  await sendVerificationOtp(user);
}

// ============================================
// LOGIN: EMAIL + PASSWORD ONLY
// ============================================

async function loginUser({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail,
  }).select('+password');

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

// ============================================
// FORGOT PASSWORD: SEND OTP
// ============================================

async function forgotPassword(email) {
  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail,
    isActive: true,
    isEmailVerified: true,
  }).select('+passwordResetSentAt');

  if (!user) {
    return {
      message:
        'If an account exists with this email, a password recovery code will be sent.',
    };
  }

  const lastSentAt = user.passwordResetSentAt
    ? new Date(user.passwordResetSentAt).getTime()
    : 0;

  const timeSinceLastSent = Date.now() - lastSentAt;

  if (timeSinceLastSent < PASSWORD_RESET_OTP_COOLDOWN_MS) {
    throw createHttpError(
      `Please wait ${Math.ceil(
        (PASSWORD_RESET_OTP_COOLDOWN_MS - timeSinceLastSent) / 1000
      )} seconds before requesting another code.`,
      429
    );
  }

  const otp = crypto.randomInt(100000, 1000000).toString();

  user.passwordResetToken = hashToken(otp);
  user.passwordResetExpires = new Date(
    Date.now() + PASSWORD_RESET_OTP_EXPIRY_MS
  );
  user.passwordResetAttempts = 0;
  user.passwordResetSentAt = new Date();

  await user.save();

  try {
    await sendPasswordResetOtpEmail({
      name: user.name,
      email: user.email,
      otp,
    });

    console.log(`Password reset OTP sent to ${user.email}`);
  } catch (error) {
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    user.passwordResetAttempts = 0;
    user.passwordResetSentAt = undefined;

    await user.save();

    console.error('PASSWORD RESET OTP EMAIL ERROR:', error.message);

    throw createHttpError(
      'Unable to send the password recovery code. Please try again later.',
      503
    );
  }

  return {
    message:
      'If an account exists with this email, a password recovery code will be sent.',
  };
}

// ============================================
// STEP 1: VERIFY PASSWORD RESET OTP
// ============================================

async function verifyPasswordResetOtp({ email, otp }) {
  if (!email || !otp || !/^\d{6}$/.test(String(otp))) {
    throw createHttpError(
      'A valid email address and 6-digit verification code are required.',
      400
    );
  }

  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail,
    isActive: true,
    isEmailVerified: true,
  }).select(
    '+passwordResetToken ' +
    '+passwordResetExpires ' +
    '+passwordResetAttempts'
  );

  if (!user || !user.passwordResetToken) {
    throw createHttpError(
      'No active password recovery request was found. Please request a new code.',
      400
    );
  }

  if (
    !user.passwordResetExpires ||
    user.passwordResetExpires.getTime() <= Date.now()
  ) {
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    user.passwordResetAttempts = 0;
    user.passwordResetSentAt = undefined;

    await user.save();

    throw createHttpError(
      'Your verification code has expired. Please request a new code.',
      400
    );
  }

  if (
    user.passwordResetAttempts >= PASSWORD_RESET_OTP_MAX_ATTEMPTS
  ) {
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    user.passwordResetAttempts = 0;
    user.passwordResetSentAt = undefined;

    await user.save();

    throw createHttpError(
      'Too many incorrect attempts. Please request a new recovery code.',
      429
    );
  }

  const matches = compareOtp(
    String(otp),
    user.passwordResetToken
  );

  if (!matches) {
    user.passwordResetAttempts += 1;

    const attemptsRemaining =
      PASSWORD_RESET_OTP_MAX_ATTEMPTS -
      user.passwordResetAttempts;

    if (attemptsRemaining <= 0) {
      user.passwordResetToken = undefined;
      user.passwordResetExpires = undefined;
      user.passwordResetAttempts = 0;
      user.passwordResetSentAt = undefined;
    }

    await user.save();

    throw createHttpError(
      attemptsRemaining > 0
        ? `Incorrect verification code. ${attemptsRemaining} attempts remaining.`
        : 'Too many incorrect attempts. Please request another recovery code.',
      attemptsRemaining > 0 ? 401 : 429
    );
  }

  // Generate a separate, random, temporary reset token.
  const resetToken = crypto.randomBytes(32).toString('hex');

  // Replace the OTP hash with the reset token hash.
  // The OTP cannot be reused after successful verification.
  user.passwordResetToken = hashToken(resetToken);

  user.passwordResetExpires = new Date(
    Date.now() + PASSWORD_RESET_TOKEN_EXPIRY_MS
  );

  user.passwordResetAttempts = 0;

  await user.save();

  return {
    resetToken,
    message: 'Email verified successfully. You can now change your password.',
  };
}

// ============================================
// STEP 2: CHANGE PASSWORD USING RESET TOKEN
// ============================================

async function resetPassword({ email, resetToken, password }) {
  if (
    !email ||
    typeof resetToken !== 'string' ||
    !/^[a-f0-9]{64}$/i.test(resetToken) ||
    !password
  ) {
    throw createHttpError(
      'A valid email address, reset token and new password are required.',
      400
    );
  }

  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail,
    isActive: true,
    isEmailVerified: true,
  }).select(
    '+password ' +
    '+passwordResetToken ' +
    '+passwordResetExpires ' +
    '+passwordResetAttempts'
  );

  if (!user || !user.passwordResetToken) {
    throw createHttpError(
      'No active password reset session was found. Please verify your email again.',
      400
    );
  }

  if (
    !user.passwordResetExpires ||
    user.passwordResetExpires.getTime() <= Date.now()
  ) {
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    user.passwordResetAttempts = 0;
    user.passwordResetSentAt = undefined;

    await user.save();

    throw createHttpError(
      'Your password reset session has expired. Please verify your email again.',
      400
    );
  }

  // Only the reset token issued after OTP verification is accepted.
  const tokenMatches = compareOtp(
    resetToken,
    user.passwordResetToken
  );

  if (!tokenMatches) {
    throw createHttpError(
      'Invalid password reset session. Please verify your email again.',
      401
    );
  }

  user.password = await bcrypt.hash(password, 12);

  // Invalidate reset token immediately after successful use.
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  user.passwordResetAttempts = 0;
  user.passwordResetSentAt = undefined;

  // Clear any legacy login OTP data.
  user.loginOtpHash = undefined;
  user.loginOtpExpires = undefined;
  user.loginOtpAttempts = 0;
  user.loginOtpSentAt = undefined;

  await user.save();

  console.log(`Password successfully reset for ${user.email}`);

  return {
    message:
      'Your password has been changed successfully. You can now sign in.',
  };
}

// ============================================
// EXPORTS
// ============================================

module.exports = {
  registerUser,
  loginUser,
  verifyEmail,
  resendVerificationEmail,
  forgotPassword,
  verifyPasswordResetOtp,
  resetPassword,
};
