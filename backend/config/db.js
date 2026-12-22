const mongoose = require('mongoose');

const MONGO_URI_PATTERN = /^mongodb(\+srv)?:\/\/.+/;

// Connects our Node.js backend to MongoDB Atlas
const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI?.trim();

  if (!mongoUri) {
    console.error(
      'MongoDB Connection Error: MONGO_URI is not set. Create backend/.env (see backend/.env.example) and add your MongoDB connection string.'
    );
    process.exit(1);
  }

  if (!MONGO_URI_PATTERN.test(mongoUri)) {
    console.error(
      'MongoDB Connection Error: MONGO_URI must start with mongodb:// or mongodb+srv:// (replace any placeholder in backend/.env).'
    );
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    conn.connection.on('error', (err) => {
      console.error(`MongoDB Runtime Error: ${err.message}`);
    });
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    // Exit with failure code 1 if the database cannot connect
    process.exit(1);
  }
};

module.exports = connectDB;
