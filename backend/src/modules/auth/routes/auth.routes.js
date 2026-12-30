
const express = require('express');

const {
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
} = require('../controllers/auth.controller');

const {
  registerSchema,
  loginSchema,
  emailSchema,
  verifyLoginOtpSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} = require('../validators/auth.validator');

const validate = require('../../../middleware/validate');
const { protect } = require('../../../middleware/auth');

const router = express.Router();

// Registration
router.post('/register', validate(registerSchema), register);

// Email verification
router.get('/verify-email', verifyEmailController);
router.post('/resend-verification', validate(emailSchema), resendVerification);

// Login with OTP
router.post('/login', validate(loginSchema), login);
router.post(
  '/verify-login-otp',
  validate(verifyLoginOtpSchema),
  verifyLoginOtpController
);
router.post(
  '/resend-login-otp',
  validate(emailSchema),
  resendLoginOtpController
);

// Password recovery
router.post(
  '/forgot-password',
  validate(forgotPasswordSchema),
  forgotPasswordController
);
router.post(
  '/reset-password',
  validate(resetPasswordSchema),
  resetPasswordController
);

// Session
router.post('/logout', logout);
router.get('/me', protect, getMe);

module.exports = router;
