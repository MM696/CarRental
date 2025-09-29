import fs from 'fs';
import path from 'path';

const atlasConnectionString = 'mongodb+srv://anthonymelvince_db_user:KEXThQchLfOdOjd1@cluster0.ixlv8z6.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

const envContent = `# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration - MongoDB Atlas
MONGODB_URI=${atlasConnectionString}

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here-change-this-in-production

# Google OAuth Configuration
GOOGLE_CLIENT_ID=your-google-client-id-here

# Frontend URL
FRONTEND_URL=http://localhost:3000
`;

const envPath = path.join(process.cwd(), '.env');

try {
  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env file updated successfully with MongoDB Atlas connection!');
  console.log('🔗 Using Atlas cluster: cluster0.ixlv8z6.mongodb.net');
} catch (error) {
  console.error('❌ Error updating .env file:', error.message);
}
