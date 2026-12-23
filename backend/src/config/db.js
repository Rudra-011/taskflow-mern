const mongoose = require('mongoose');

/**
 * Connect to MongoDB.
 * The URI is always supplied by the environment — it is never hardcoded.
 * @param {string} [uri] optional override (used by the test bootstrap with MONGO_TEST_URI)
 */
const connectDB = async (uri = process.env.MONGO_URI) => {
  if (!uri) {
    throw new Error(
      'No MongoDB URI provided. Set MONGO_URI (and MONGO_TEST_URI for tests) in your .env file.'
    );
  }

  const conn = await mongoose.connect(uri);
  if (process.env.NODE_ENV !== 'test') {
    // eslint-disable-next-line no-console
    console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
  }
  return conn;
};

const disconnectDB = async () => {
  await mongoose.connection.close();
};

module.exports = { connectDB, disconnectDB };
