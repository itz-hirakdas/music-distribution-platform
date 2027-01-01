
const express = require('express');

const {
  register,
  verifyEmailController,
  resendVerification,
  login,
  forgotPasswordController,
  verifyPasswordResetOtpController,
  resetPasswordController,
  logout,
  getMe,
} = require('../controllers/auth.controller');

const {
  registerSchema,
  loginSchema,
  emailSchema,
  verifyEmailOtpSchema,
  forgotPasswordSchema,
  verifyPasswordResetOtpSchema,
  resetPasswordSchema,
} = require('../validators/auth.validator');

const validate = require('../../../middleware/validate');
const { protect } = require('../../../middleware/auth');

const router = express.Router();

// ============================================
// REGISTRATION
// ============================================

router.post(
  '/register',
  validate(registerSchema),
  register
);

router.post(
  '/verify-email',
  validate(verifyEmailOtpSchema),
  verifyEmailController
);

router.post(
  '/resend-verification',
  validate(emailSchema),
  resendVerification
);

// ============================================
// LOGIN: EMAIL + PASSWORD ONLY
// ============================================

router.post(
  '/login',
  validate(loginSchema),
  login
);

// ============================================
// PASSWORD RECOVERY: TWO STEPS
// ============================================

// Send password reset OTP
router.post(
  '/forgot-password',
  validate(forgotPasswordSchema),
  forgotPasswordController
);

// STEP 1: Verify six-digit OTP
router.post(
  '/verify-password-reset-otp',
  validate(verifyPasswordResetOtpSchema),
  verifyPasswordResetOtpController
);

// STEP 2: Set new password using reset token
router.post(
  '/reset-password',
  validate(resetPasswordSchema),
  resetPasswordController
);

// ============================================
// SESSION
// ============================================

router.post('/logout', logout);

router.get(
  '/me',
  protect,
  getMe
);

module.exports = router;
