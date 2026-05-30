const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const errorMiddleware = require('./middlewares/errorMiddleware');

const app = express();

// Configure CORS and JSON body parsers
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Default / Health check endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to the Chit Chat Backend API!',
    status: 'Healthy',
    timestamp: new Date().toISOString()
  });
});

// Bind API route versioning
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/services', serviceRoutes);

// Fallback 404 Route handler
app.use((req, res, next) => {
  const error = new Error(`Resource not found - ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
});

// Global Centralized Error Middleware
app.use(errorMiddleware);

module.exports = app;
