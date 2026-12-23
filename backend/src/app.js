const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoose = require('mongoose');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

// Middleware
app.use(helmet());

app.use(cors({
  origin: process.env.CLIENT_URL ||
    'http://localhost:5173'
}));

app.use(express.json({ limit: '100kb' }));
app.use(morgan('dev'));

// Health check
app.get('/api/health', (req, res) => {
  const connected = mongoose.connection.readyState === 1;

  res.status(connected ? 200 : 503).json({
    message: 'TaskFlow API is running',
    database: connected ? 'Connected' : 'Disconnected'
  });
});

// Task management APIs
app.use('/api/tasks', taskRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found'
  });
});

// Global error handler
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      message: 'Invalid JSON'
    });
  }

  if (err.status === 413) {
    return res.status(413).json({
      message: 'Request body too large'
    });
  }

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      message: 'Validation failed',
      errors: Object.values(err.errors)
        .map(e => e.message)
    });
  }

  console.error(err.message);

  res.status(500).json({
    message: 'Internal server error'
  });
});

module.exports = app;