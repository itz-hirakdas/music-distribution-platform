
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');

const authRoutes = require('./modules/auth/routes/auth.routes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

// Security
app.use(helmet());

// CORS
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));

// Request parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// TEMPORARY REQUEST LOGGER
app.use((req, res, next) => {
  console.log(`[REQUEST] ${req.method} ${req.originalUrl}`);

  res.on('finish', () => {
    console.log(
      `[RESPONSE] ${req.method} ${req.originalUrl} - ${res.statusCode}`
    );
  });

  next();
});

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'APD Records API is running',
    service: 'APD Records',
    database: 'MongoDB',
    timestamp: new Date().toISOString(),
  });
});

// Authentication routes
app.use('/api/auth', authRoutes);

// Not found handler
app.use(notFound);

// Global error handler
app.use(errorHandler);

module.exports = app;
