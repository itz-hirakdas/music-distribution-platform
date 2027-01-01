
const {
  registerUser,
  loginUser,
  verifyEmail,
  resendVerificationEmail,
  forgotPassword,
  verifyPasswordResetOtp,
  resetPassword,
} = require('../services/auth.service');

const {
  createToken,
  setAuthCookie,
  clearAuthCookie,
} = require('../../../utils/token');

// ============================================
// REGISTER ACCOUNT
// ============================================

async function register(req, res, next) {
  try {
    const user = await registerUser(req.body);

    return res.status(201).json({
      success: true,
      message:
        'Account created. A 6-digit verification code has been sent to your email address.',
      user,
    });
  } catch (error) {
    next(error);
  }
}

// ============================================
// VERIFY REGISTRATION EMAIL OTP
// ============================================

async function verifyEmailController(req, res, next) {
  try {
    const user = await verifyEmail(req.body);

    return res.status(200).json({
      success: true,
      message: 'Email verified successfully. You can now log in.',
      user,
    });
  } catch (error) {
    next(error);
  }
}

// ============================================
// RESEND REGISTRATION OTP
// ============================================

async function resendVerification(req, res, next) {
  try {
    await resendVerificationEmail(req.body.email);

    return res.status(200).json({
      success: true,
      message:
        'If an unverified account exists for that email, a verification code will be sent.',
    });
  } catch (error) {
    next(error);
  }
}

// ============================================
// LOGIN: EMAIL + PASSWORD ONLY
// ============================================

async function login(req, res, next) {
  try {
    const user = await loginUser(req.body);

    const token = createToken(user.id);

    setAuthCookie(res, token);

    return res.status(200).json({
      success: true,
      message: 'Login successful.',
      user,
    });
  } catch (error) {
    next(error);
  }
}

// ============================================
// FORGOT PASSWORD: SEND OTP
// ============================================

async function forgotPasswordController(req, res, next) {
  try {
    const result = await forgotPassword(req.body.email);

    return res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    next(error);
  }
}

// ============================================
// STEP 1: VERIFY PASSWORD RESET OTP
// ============================================

async function verifyPasswordResetOtpController(req, res, next) {
  try {
    const result = await verifyPasswordResetOtp(req.body);

    return res.status(200).json({
      success: true,
      message: result.message,
      resetToken: result.resetToken,
    });
  } catch (error) {
    next(error);
  }
}

// ============================================
// STEP 2: CHANGE PASSWORD
// ============================================

async function resetPasswordController(req, res, next) {
  try {
    const result = await resetPassword(req.body);

    return res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    next(error);
  }
}

// ============================================
// LOGOUT
// ============================================

function logout(req, res) {
  clearAuthCookie(res);

  return res.status(200).json({
    success: true,
    message: 'Logged out successfully.',
  });
}

// ============================================
// CURRENT AUTHENTICATED USER
// ============================================

function getMe(req, res) {
  return res.status(200).json({
    success: true,
    user: req.user,
  });
}

// ============================================
// EXPORTS
// ============================================

module.exports = {
  register,
  verifyEmailController,
  resendVerification,
  login,
  forgotPasswordController,
  verifyPasswordResetOtpController,
  resetPasswordController,
  logout,
  getMe,
};
