const mongoose = require('mongoose');

/**
 * Connect to MongoDB Atlas using IPv4.
 * Connection strings are supplied through environment variables.
 * A separate URI can be supplied for automated testing.
 */
const connectDB = async (uri = process.env.MONGO_URI) => {
  if (!uri) {
    throw new Error(
      'No MongoDB URI provided. Set MONGO_URI and MONGO_TEST_URI in your .env file.'
    );
  }

  const conn = await mongoose.connect(uri, {
    family: 4,
  });

  if (process.env.NODE_ENV !== 'test') {
    console.log(
      `MongoDB connected: ${conn.connection.host}/${conn.connection.name}`
    );
  }

  return conn;
};

/**
 * Close the active MongoDB connection.
 */
const disconnectDB = async () => {
  await mongoose.connection.close();
};

module.exports = {
  connectDB,
  disconnectDB,
};