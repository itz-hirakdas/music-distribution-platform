
const { z } = require('zod');

// ============================================
// EMAIL VALIDATION
// ============================================

const emailSchema = z.object({
  email: z.string()
    .trim()
    .email('Enter a valid email address')
    .max(254)
    .transform((value) => value.toLowerCase()),
}).strict();

// ============================================
// REGISTRATION
// ============================================

const registerSchema = z.object({
  name: z.string()
    .trim()
    .min(2, 'Name must contain at least 2 characters')
    .max(80, 'Name is too long'),

  email: z.string()
    .trim()
    .email('Enter a valid email address')
    .max(254)
    .transform((value) => value.toLowerCase()),

  password: z.string()
    .min(8, 'Password must contain at least 8 characters')
    .max(72, 'Password is too long'),

  confirmPassword: z.string(),
}).strict().refine(
  (data) => data.password === data.confirmPassword,
  {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  }
);

// ============================================
// LOGIN: EMAIL + PASSWORD ONLY
// ============================================

const loginSchema = z.object({
  email: z.string()
    .trim()
    .email('Enter a valid email address')
    .max(254)
    .transform((value) => value.toLowerCase()),

  password: z.string()
    .min(1, 'Password is required')
    .max(72, 'Password is too long'),
}).strict();

// ============================================
// REGISTRATION EMAIL OTP
// ============================================

const verifyEmailOtpSchema = z.object({
  email: z.string()
    .trim()
    .email('Enter a valid email address')
    .max(254)
    .transform((value) => value.toLowerCase()),

  otp: z.string()
    .regex(/^\d{6}$/, 'Enter a valid 6-digit verification code'),
}).strict();

// ============================================
// FORGOT PASSWORD
// ============================================

const forgotPasswordSchema = z.object({
  email: z.string()
    .trim()
    .email('Enter a valid email address')
    .max(254)
    .transform((value) => value.toLowerCase()),
}).strict();

// ============================================
// STEP 1: VERIFY PASSWORD RESET OTP
// ============================================

const verifyPasswordResetOtpSchema = z.object({
  email: z.string()
    .trim()
    .email('Enter a valid email address')
    .max(254)
    .transform((value) => value.toLowerCase()),

  otp: z.string()
    .regex(/^\d{6}$/, 'Enter a valid 6-digit password reset code'),
}).strict();

// ============================================
// STEP 2: SET NEW PASSWORD
// ============================================

const resetPasswordSchema = z.object({
  email: z.string()
    .trim()
    .email('Enter a valid email address')
    .max(254)
    .transform((value) => value.toLowerCase()),

  resetToken: z.string()
    .regex(/^[a-fA-F0-9]{64}$/, 'Invalid or expired password reset session'),

  password: z.string()
    .min(8, 'Password must contain at least 8 characters')
    .max(72, 'Password is too long'),

  confirmPassword: z.string(),
}).strict().refine(
  (data) => data.password === data.confirmPassword,
  {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  }
);

// ============================================
// EXPORTS
// ============================================

module.exports = {
  registerSchema,
  loginSchema,
  emailSchema,
  verifyEmailOtpSchema,
  forgotPasswordSchema,
  verifyPasswordResetOtpSchema,
  resetPasswordSchema,
};
