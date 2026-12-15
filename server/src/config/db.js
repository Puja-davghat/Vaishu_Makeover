import mongoose from 'mongoose';

/**
 * Connects to MongoDB using the configured connection string.
 * @param {string} uri - MongoDB connection URI
 * @returns {Promise<boolean>} True if connected, false otherwise
 */
export async function connectDatabase(uri) {
  if (!uri) {
    console.warn('[DB] MONGODB_URI is not defined. Running without database persistence.');
    return false;
  }

  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`[DB] Connected to MongoDB (${mongoose.connection.name})`);
    return true;
  } catch (error) {
    console.error('[DB] Connection failed:', error.message);
    return false;
  }
}

export function isDatabaseConnected() {
  return mongoose.connection.readyState === 1;
}
