const jwt = require('jsonwebtoken');

function createToken(userId) {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error('JWT_SECRET is missing from environment variables');
  }

  return jwt.sign(
    { sub: userId.toString() },
    secret,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    }
  );
}

function getCookieOptions() {
  const isProduction = process.env.NODE_ENV === 'production';

  return {
    httpOnly: true,
    secure: isProduction || process.env.COOKIE_SECURE === 'true',
    sameSite: process.env.COOKIE_SAME_SITE || 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
}

function setAuthCookie(res, token) {
  res.cookie(
    process.env.COOKIE_NAME || 'apd_records_token',
    token,
    getCookieOptions()
  );
}

function clearAuthCookie(res) {
  const { maxAge, ...options } = getCookieOptions();

  res.clearCookie(
    process.env.COOKIE_NAME || 'apd_records_token',
    options
  );
}

module.exports = {
  createToken,
  setAuthCookie,
  clearAuthCookie,
};