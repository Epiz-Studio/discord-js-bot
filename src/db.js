const mongoose = require('mongoose');
async function connectDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) { console.log('MongoDB: MONGODB_URI not set, running without database'); return null; }
  await mongoose.connect(uri, { dbName: process.env.MONGODB_DB || 'epiz-studio' });
  console.log('MongoDB Atlas connected');
  return mongoose.connection;
}
module.exports = { connectDb, mongoose };
