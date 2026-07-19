const mongoose = require('mongoose');
require('dotenv').config();

// Connects to MongoDB using the URI from environment variables
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(`Connected to MongoDB: ${mongoose.connection.name}`);
  } catch (err) {
    console.error('Database connection failed:', err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
