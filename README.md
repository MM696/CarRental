# 🚗 Car Rental Booking System

A modern full-stack car rental booking application built with React, TypeScript, Node.js, and MongoDB. Features user authentication, car browsing, search functionality, and a responsive design.

## ✨ Features

- 🔐 **User Authentication**
  - Email/password registration and login
  - Google OAuth integration
  - JWT-based session management
  - Secure password hashing with bcrypt

- 🚙 **Car Browsing**
  - Browse luxury cars, supercars, hypercars, and muscle cars
  - Search and filter functionality
  - Detailed car information with images
  - Responsive car grid layout

- 🎨 **Modern UI/UX**
  - Beautiful, responsive design with Tailwind CSS
  - Smooth scroll animations
  - Interactive components
  - Mobile-friendly interface

- 🔄 **State Management**
  - Redux Toolkit for centralized state management
  - Persistent authentication state
  - Optimized API calls

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Redux Toolkit** - State management
- **React Router** - Navigation
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Google Auth Library** - OAuth integration

## 📁 Project Structure

```
CarRental/
├── car-booking-react/          # Frontend React application
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── Header.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── CarGrid.tsx
│   │   │   ├── CarSearch.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── GoogleAuthButton.tsx
│   │   ├── pages/             # Page components
│   │   │   ├── Login.tsx
│   │   │   └── SignUp.tsx
│   │   ├── store/             # Redux store
│   │   │   ├── index.ts
│   │   │   ├── hooks.ts
│   │   │   └── slices/
│   │   │       └── authSlice.ts
│   │   ├── services/          # API services
│   │   │   └── api.ts
│   │   ├── hooks/             # Custom React hooks
│   │   │   ├── useGoogleAuth.ts
│   │   │   └── useScrollAnimation.ts
│   │   ├── data/              # Static data
│   │   │   └── cars.ts
│   │   └── App.tsx            # Main app component
│   ├── public/                # Static assets
│   └── package.json
│
└── backend/                    # Backend API server
    ├── controllers/           # Route controllers
    │   ├── authController.js
    │   └── userController.js
    ├── models/                # Database models
    │   └── User.js
    ├── routes/                # API routes
    │   ├── auth.js
    │   └── user.js
    ├── middleware/            # Express middleware
    │   └── auth.js
    ├── db.js                  # Database connection
    ├── server.js              # Main server file
    └── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- Google Cloud Console account (for OAuth)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd CarRental
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd car-booking-react
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd ../backend
   npm install
   ```

### Environment Setup

#### Backend Environment Variables

Create a `.env` file in the `backend/` directory:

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
FRONTEND_URL=http://localhost:5173
```

#### Frontend Environment Variables

Create a `.env` file in the `car-booking-react/` directory:

```env
# API Configuration
VITE_API_URL=http://localhost:5000/api

# Google OAuth
VITE_GOOGLE_CLIENT_ID=your-google-client-id-here
```

### MongoDB Setup

#### Option A: Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. Use `MONGODB_URI=mongodb://localhost:27017/car-booking`

#### Option B: MongoDB Atlas (Recommended)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get connection string
4. Use `MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/car-booking`

### Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 Client ID
5. Add authorized origins:
   - `http://localhost:5173` (development)
   - `https://yourdomain.com` (production)
6. Copy Client ID to both `.env` files

## 🏃 Running the Application

### Development Mode

1. **Start Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   Backend will run on `http://localhost:5000`

2. **Start Frontend Development Server**
   ```bash
   cd car-booking-react
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

### Production Mode

1. **Build and Start Backend**
   ```bash
   cd backend
   npm start
   ```

2. **Build Frontend**
   ```bash
   cd car-booking-react
   npm run build
   npm run preview
   ```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/google` - Google OAuth login/signup
- `GET /api/auth/me` - Get current user (protected)
- `POST /api/auth/logout` - Logout user

### User Management
- `GET /api/user/profile` - Get user profile (protected)
- `PUT /api/user/profile` - Update user profile (protected)
- `DELETE /api/user/account` - Delete user account (protected)

### Health Check
- `GET /api/health` - Check if API is running

## 🔒 Security Features

- Password hashing with bcrypt (12 salt rounds)
- JWT token-based authentication
- Input validation and sanitization
- CORS protection
- Environment variable protection
- Secure Google OAuth integration

## 🎯 Available Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

## 🚢 Deployment

### Backend Deployment (Render/Heroku/Railway)

1. Push code to GitHub
2. Connect repository to hosting platform
3. Set environment variables:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `GOOGLE_CLIENT_ID`
   - `FRONTEND_URL`
   - `NODE_ENV=production`
   - `PORT` (usually auto-assigned)

### Frontend Deployment (Vercel/Netlify)

1. Connect repository to hosting platform
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Set environment variables:
   - `VITE_API_URL` (your deployed backend URL)
   - `VITE_GOOGLE_CLIENT_ID`

## 📝 Additional Documentation

- [Backend Setup Guide](./backend/BACKEND_SETUP.md)
- [Full Stack Setup Guide](./car-booking-react/FULL_STACK_SETUP.md)
- [Google OAuth Setup Guide](./car-booking-react/GOOGLE_OAUTH_SETUP.md)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Built with ❤️ for car rental enthusiasts

---

**Note**: Make sure to set up all environment variables before running the application. Refer to the setup guides for detailed instructions.

