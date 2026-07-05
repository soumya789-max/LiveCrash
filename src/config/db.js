import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

export async function connectDB() {
  try {
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
      throw new Error('MONGODB_URI is not defined in environment variables');
    }

    // Set connection event listeners
    mongoose.connection.on('error', (err) => {
      console.error('MongoDB connection error after initial connection:', err);
      process.exit(1);
    });

    mongoose.connection.on('disconnected', () => {
      console.error('MongoDB disconnected! Gracefully crashing process...');
      process.exit(1);
    });

    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected successfully: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`MongoDB connection failed on startup: ${error.message}`);
    process.exit(1);
  }
}
