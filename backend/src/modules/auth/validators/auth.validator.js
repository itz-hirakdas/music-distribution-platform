
const { z } = require('zod');

// Email validation
const emailSchema = z.object({
  email: z.string()
    .trim()
    .email('Enter a valid email address')
    .max(254)
    .transform((value) => value.toLowerCase()),
}).strict();

// Registration validation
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

// Login validation
const loginSchema = z.object({
  email: z.string()
    .trim()
    .email('Enter a valid email address')
    .transform((value) => value.toLowerCase()),

  password: z.string()
    .min(1, 'Password is required')
    .max(72, 'Password is too long'),
}).strict();

// Login OTP verification
const verifyLoginOtpSchema = z.object({
  email: z.string()
    .trim()
    .email('Enter a valid email address')
    .max(254)
    .transform((value) => value.toLowerCase()),

  otp: z.string()
    .regex(/^\d{6}$/, 'Enter a valid 6-digit verification code'),
}).strict();

// Forgot password validation
const forgotPasswordSchema = z.object({
  email: z.string()
    .trim()
    .email('Enter a valid email address')
    .max(254)
    .transform((value) => value.toLowerCase()),
}).strict();

// Reset password validation
const resetPasswordSchema = z.object({
  token: z.string()
    .trim()
    .min(1, 'Password reset token is required'),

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

module.exports = {
  registerSchema,
  loginSchema,
  emailSchema,
  verifyLoginOtpSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
};
