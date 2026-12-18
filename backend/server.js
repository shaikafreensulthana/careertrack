const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const applicationRoutes = require('./routes/applicationRoutes');

// Load environment variables from .env file into process.env
dotenv.config();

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
