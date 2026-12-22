const path = require('path');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const applicationRoutes = require('./routes/applicationRoutes');

// Load environment variables from backend/.env regardless of working directory
dotenv.config({ path: path.join(__dirname, '.env') });

// Create the Express application
const app = express();

// Middleware: allow requests from our React frontend
app.use(cors());

// Middleware: parse incoming JSON request bodies (for POST and PUT requests)
app.use(express.json());

// Basic test route to verify the server is running
app.get('/', (req, res) => {
  res.json({ message: 'CareerTrack API is running!' });
});

// Mount internship application API routes
app.use('/api/applications', applicationRoutes);

// JSON 404 handler for unknown API routes
app.use('/api', (req, res) => {
  res.status(404).json({ message: 'API route not found' });
});

// Global error handler so malformed JSON and unexpected errors return JSON
app.use((err, req, res, _next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ message: 'Invalid JSON request body' });
  }
  console.error('Unhandled server error:', err.message);
  return res.status(500).json({ message: 'Server error. Please try again.' });
});

// Choose port from .env or fall back to 5000
const PORT = process.env.PORT || 5000;

// Connect to MongoDB first, then start listening for HTTP requests
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
};

startServer();
