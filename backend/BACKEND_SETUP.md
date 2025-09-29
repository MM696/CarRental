# Car Booking Backend Setup Guide

## 🚀 JavaScript Backend for Car Booking Website

This is a standalone JavaScript backend that can be deployed separately on Render or any other hosting platform.

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Google OAuth credentials

## 🗂️ Project Structure

```
backend/
├── models/
│   └── User.js          # User model
├── routes/
│   ├── auth.js          # Authentication routes
│   └── user.js          # User management routes
├── middleware/
│   └── auth.js          # Authentication middleware
├── server.js            # Main server file
├── package.json         # Dependencies
└── .env                 # Environment variables
```

## 🔧 Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Create a `.env` file in the backend directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/car-booking

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key-here

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id-here

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

### 3. MongoDB Setup

#### Option A: Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. Use `MONGODB_URI=mongodb://localhost:27017/car-booking`

#### Option B: MongoDB Atlas (Recommended for Render)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get connection string
4. Use `MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/car-booking`

### 4. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 Client ID
5. Add authorized origins:
   - `http://localhost:3000` (development)
   - `https://yourdomain.com` (production)
6. Copy Client ID to `.env` file

## 🚀 Running the Backend

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/google` - Google OAuth login/signup
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

### User Management
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile
- `DELETE /api/user/account` - Delete user account

### Health Check
- `GET /api/health` - Check if API is running

## 🌐 Deployment on Render

### 1. Prepare for Deployment

1. Make sure your `.env` file has production values
2. Test locally with `npm start`

### 2. Deploy to Render

1. Push your code to GitHub
2. Connect your GitHub repository to Render
3. Create a new Web Service
4. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node.js
5. Add environment variables in Render dashboard:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `GOOGLE_CLIENT_ID`
   - `FRONTEND_URL` (your frontend URL)
6. Deploy!

### 3. Environment Variables for Render

Add these in your Render service settings:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/car-booking
JWT_SECRET=your-super-secret-jwt-key-here
GOOGLE_CLIENT_ID=your-google-client-id-here
FRONTEND_URL=https://your-frontend-url.com
NODE_ENV=production
PORT=10000
```

## 🛡️ Security Features

- **Password Hashing**: bcrypt with 12 salt rounds
- **JWT Authentication**: Secure token-based auth
- **Input Validation**: Express-validator for all inputs
- **CORS Protection**: Configured for frontend domain
- **Google OAuth**: Secure third-party authentication
- **Environment Variables**: Sensitive data in .env files

## 🔧 Features Implemented

- ✅ Express.js server
- ✅ MongoDB integration with Mongoose
- ✅ User authentication (email/password + Google OAuth)
- ✅ JWT token management
- ✅ Password hashing with bcrypt
- ✅ Input validation and sanitization
- ✅ CORS configuration
- ✅ Error handling middleware
- ✅ Ready for Render deployment

## 🔧 Troubleshooting

### Common Issues

1. **MongoDB Connection Error:**
   - Check MongoDB is running
   - Verify connection string
   - Check network access (for Atlas)

2. **Google OAuth Error:**
   - Verify Client ID in .env file
   - Check authorized origins in Google Console
   - Ensure HTTPS in production

3. **CORS Error:**
   - Check FRONTEND_URL in .env
   - Verify frontend is running on correct port

4. **JWT Token Error:**
   - Check JWT_SECRET is set
   - Verify token is being sent in Authorization header

## 📝 Next Steps

1. **Deploy Backend:**
   - Deploy to Render
   - Test all endpoints
   - Monitor logs

2. **Update Frontend:**
   - Update API URL to your deployed backend
   - Test authentication flow

3. **Add Features:**
   - Car booking functionality
   - Payment integration
   - Email notifications
   - Admin dashboard

## 🎉 Success!

Your backend is now ready for deployment on Render! 🚀

The backend provides a complete authentication system with:
- User registration and login
- Google OAuth integration
- JWT token management
- MongoDB database integration
- CORS support for frontend integration
