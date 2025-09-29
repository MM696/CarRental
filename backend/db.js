import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/car-booking';

const connectDB = async () => {
  try {
    // Debug: Show what URI is being used
    console.log('🔍 Attempting to connect to MongoDB...');
    console.log('📍 MONGODB_URI:', MONGODB_URI);
    console.log('🔧 Environment variables loaded:', {
      MONGODB_URI: process.env.MONGODB_URI ? '✅ Set' : '❌ Not set',
      NODE_ENV: process.env.NODE_ENV || 'Not set'
    });
    
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB successfully');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    console.log('\n🔧 To fix this issue:');
    console.log('1. Make sure MongoDB is installed and running');
    console.log('2. Start MongoDB service: mongod');
    console.log('3. Or use MongoDB Atlas (cloud) by setting MONGODB_URI in .env');
    console.log('4. Example Atlas URI: mongodb+srv://username:password@cluster.mongodb.net/car-booking\n');
    
    // Don't exit the process, let the server continue running
    // The API will still work for testing without database
    console.log('⚠️  Server will continue running without database connection');
  }
};

export default connectDB;
