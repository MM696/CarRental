import fs from 'fs';
import path from 'path';

const envContent = `# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
# Replace with your actual MongoDB connection string
# For local MongoDB:
MONGODB_URI=mongodb://localhost:27017/car-booking

# For MongoDB Atlas (cloud) - replace with your actual connection string:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/car-booking

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here-change-this-in-production

# Google OAuth Configuration
GOOGLE_CLIENT_ID=your-google-client-id-here

# Frontend URL
FRONTEND_URL=http://localhost:3000
`;

const envPath = path.join(process.cwd(), '.env');

try {
  if (!fs.existsSync(envPath)) {
    fs.writeFileSync(envPath, envContent);
    console.log('✅ .env file created successfully!');
    console.log('📝 Please edit the .env file and add your actual database connection string.');
  } else {
    console.log('⚠️  .env file already exists.');
  }
} catch (error) {
  console.error('❌ Error creating .env file:', error.message);
}
