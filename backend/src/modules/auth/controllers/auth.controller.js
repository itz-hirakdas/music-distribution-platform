
const {
  registerUser,
  loginUser,
  verifyLoginOtp,
  resendLoginOtp,
  verifyEmail,
  resendVerificationEmail,
  forgotPassword,
  resetPassword,
} = require('../services/auth.service');

const {
  createToken,
  setAuthCookie,
  clearAuthCookie,
} = require('../../../utils/token');

// Register account
async function register(req, res, next) {
  try {
    const user = await registerUser(req.body);

    return res.status(201).json({
      success: true,
      message:
        'Account created. Please check your email to verify your account.',
      user,
    });
  } catch (error) {
    next(error);
  }
}

// Verify registration email
async function verifyEmailController(req, res, next) {
  try {
    const result = await verifyEmail(req.query.token);

    return res.status(200).json({
      success: true,
      message: 'Email verified successfully. You can now log in.',
      user: result,
    });
  } catch (error) {
    next(error);
  }
}

// Resend registration verification email
async function resendVerification(req, res, next) {
  try {
    await resendVerificationEmail(req.body.email);

    return res.status(200).json({
      success: true,
      message:
        'If an unverified account exists for that email, a verification email will be sent.',
    });
  } catch (error) {
    next(error);
  }
}

// STEP 1: Check credentials and send login OTP.
async function login(req, res, next) {
  try {
    const result = await loginUser(req.body);

    return res.status(200).json({
      success: true,
      requiresOtp: true,
      message: result.message,
      email: result.email,
    });
  } catch (error) {
    next(error);
  }
}

// STEP 2: Verify OTP and create login session.
async function verifyLoginOtpController(req, res, next) {
  try {
    const user = await verifyLoginOtp(req.body);

    const token = createToken(user.id);

    setAuthCookie(res, token);

    return res.status(200).json({
      success: true,
      message: 'Login successful. Your email has been verified.',
      user,
    });
  } catch (error) {
    next(error);
  }
}

// Resend login OTP
async function resendLoginOtpController(req, res, next) {
  try {
    const result = await resendLoginOtp(req.body.email);

    return res.status(200).json({
      success: true,
      message: result.message,
      email: result.email,
    });
  } catch (error) {
    next(error);
  }
}

// Request password reset email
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

// Reset password using the emailed token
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

// Logout
function logout(req, res) {
  clearAuthCookie(res);

  return res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
}

// Current authenticated user
function getMe(req, res) {
  return res.status(200).json({
    success: true,
    user: req.user,
  });
}

module.exports = {
  register,
  verifyEmailController,
  resendVerification,
  login,
  verifyLoginOtpController,
  resendLoginOtpController,
  forgotPasswordController,
  resetPasswordController,
  logout,
  getMe,
};
