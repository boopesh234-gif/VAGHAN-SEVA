const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let memoryServerInstance = null;

const connectDB = async () => {
  try {
    const mongoUrl = process.env.MONGO_URL || 'mongodb://localhost:27017';
    await mongoose.connect(mongoUrl, {
      dbName: 'Vaghan_seva',
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`✅ MongoDB connected successfully to ${mongoUrl}/Vaghan_seva`);
  } catch (error) {
    console.error(`❌ MongoDB connection failed: ${error.message}`);

    // Fallback
    try {
      console.log('⚡ Starting in-memory MongoDB server...');
      memoryServerInstance = await MongoMemoryServer.create();
      const memUri = memoryServerInstance.getUri();
      await mongoose.connect(memUri, { dbName: 'Vaghan_seva' });
      console.log(`✅ In-memory MongoDB started at ${memUri}`);
    } catch (memError) {
      console.error(`❌ Failed to start in-memory MongoDB: ${memError.message}`);
      process.exit(1);
    }
  }
};

module.exports = connectDB;
