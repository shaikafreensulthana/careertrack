const mongoose = require('mongoose');

// Connects our Node.js backend to MongoDB Atlas
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    // Exit with failure code 1 if the database cannot connect
    process.exit(1);
  }
};

module.exports = connectDB;
