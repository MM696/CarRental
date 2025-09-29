# Full-Stack Car Booking Website Setup Guide

## 🚀 Complete Backend + Frontend with MongoDB & Redux

This guide will help you set up the complete full-stack car booking website with authentication, MongoDB database, and Redux state management.

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Google OAuth credentials

## 🗂️ Project Structure

```
car-booking-react/
├── backend/                 # Node.js/Express backend
│   ├── src/
│   │   ├── models/         # MongoDB models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Auth middleware
│   │   └── app.ts         # Main server file
│   ├── package.json
│   └── tsconfig.json
├── src/                    # React frontend
│   ├── components/         # React components
│   ├── pages/             # Page components
│   ├── store/             # Redux store
│   ├── services/          # API services
│   └── hooks/             # Custom hooks
└── package.json
```

## 🔧 Backend Setup

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Environment Configuration

Create `backend/.env`:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/car-booking
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/car-booking

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key-here

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id-here

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

### 3. Start Backend Server

```bash
# Development mode
npm run dev

# Build and start production
npm run build
npm start
```

## 🎨 Frontend Setup

### 1. Install Frontend Dependencies

```bash
# Already installed, but if needed:
npm install
```

### 2. Environment Configuration

Create `.env` in the root directory:

```env
# API Configuration
VITE_API_URL=http://localhost:5000/api

# Google OAuth
VITE_GOOGLE_CLIENT_ID=your-google-client-id-here
```

### 3. Start Frontend Development Server

```bash
npm run dev
```

## 🗄️ Database Setup

### Option A: Local MongoDB

1. Install MongoDB locally
2. Start MongoDB service
3. Use `MONGODB_URI=mongodb://localhost:27017/car-booking`

### Option B: MongoDB Atlas (Recommended)

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get connection string
4. Use `MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/car-booking`

## 🔐 Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 Client ID
5. Add authorized origins:
   - `http://localhost:3000` (development)
   - `https://yourdomain.com` (production)
6. Copy Client ID to both backend and frontend `.env` files

## 🚀 Running the Application

### Development Mode

1. **Start Backend:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Start Frontend:**
   ```bash
   npm run dev
   ```

3. **Access Application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api

### Production Mode

1. **Build Backend:**
   ```bash
   cd backend
   npm run build
   npm start
   ```

2. **Build Frontend:**
   ```bash
   npm run build
   ```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/google` - Google OAuth
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

### User Management
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update profile
- `DELETE /api/user/account` - Delete account

## 🔄 Redux State Management

### Auth State
```typescript
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
```

### Available Actions
- `loginUser(credentials)` - Login with email/password
- `registerUser(userData)` - Register new user
- `googleAuth(credential)` - Google OAuth
- `getCurrentUser()` - Get current user data
- `updateProfile(profileData)` - Update user profile
- `logoutUser()` - Logout user

## 🛡️ Security Features

- **Password Hashing**: bcrypt with 12 salt rounds
- **JWT Authentication**: Secure token-based auth
- **Input Validation**: Express-validator for all inputs
- **CORS Protection**: Configured for frontend domain
- **Google OAuth**: Secure third-party authentication
- **Environment Variables**: Sensitive data in .env files

## 🎯 Features Implemented

### Backend
- ✅ Express.js server with TypeScript
- ✅ MongoDB integration with Mongoose
- ✅ User authentication (email/password + Google OAuth)
- ✅ JWT token management
- ✅ Password hashing with bcrypt
- ✅ Input validation and sanitization
- ✅ CORS configuration
- ✅ Error handling middleware

### Frontend
- ✅ React with TypeScript
- ✅ Redux Toolkit for state management
- ✅ Google OAuth integration
- ✅ Responsive design with Tailwind CSS
- ✅ Form validation
- ✅ Loading states and error handling
- ✅ Protected routes
- ✅ Scroll animations

## 🔧 Troubleshooting

### Common Issues

1. **MongoDB Connection Error:**
   - Check MongoDB is running
   - Verify connection string
   - Check network access (for Atlas)

2. **Google OAuth Error:**
   - Verify Client ID in both .env files
   - Check authorized origins in Google Console
   - Ensure HTTPS in production

3. **CORS Error:**
   - Check FRONTEND_URL in backend .env
   - Verify frontend is running on correct port

4. **JWT Token Error:**
   - Check JWT_SECRET is set
   - Verify token is being sent in Authorization header

## 📝 Next Steps

1. **Deploy Backend:**
   - Deploy to Heroku, Railway, or Vercel
   - Set up production MongoDB
   - Configure environment variables

2. **Deploy Frontend:**
   - Deploy to Vercel, Netlify, or GitHub Pages
   - Update API URLs for production

3. **Add Features:**
   - Car booking functionality
   - Payment integration
   - Email notifications
   - Admin dashboard

## 🎉 Success!

Your full-stack car booking website is now ready with:
- ✅ Complete authentication system
- ✅ MongoDB database integration
- ✅ Redux state management
- ✅ Google OAuth support
- ✅ TypeScript support
- ✅ Modern UI with animations

Happy coding! 🚗💨
