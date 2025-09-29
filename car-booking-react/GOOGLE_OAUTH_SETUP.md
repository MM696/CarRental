# Google OAuth Setup Instructions

## 1. Create Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API
4. Go to "Credentials" in the left sidebar
5. Click "Create Credentials" → "OAuth 2.0 Client IDs"
6. Choose "Web application"
7. Add your domain to "Authorized JavaScript origins":
   - For development: `http://localhost:3000`
   - For production: `https://yourdomain.com`
8. Copy the Client ID

## 2. Environment Configuration

Create a `.env` file in the root directory with:

```
VITE_GOOGLE_CLIENT_ID=your-google-client-id-here
```

Replace `your-google-client-id-here` with your actual Google Client ID.

**Note**: This project uses Vite, so environment variables must be prefixed with `VITE_` to be accessible in the frontend.

## 3. Features Implemented

- ✅ Google OAuth login button on login page
- ✅ Google OAuth signup button on signup page
- ✅ Modern Google Identity Services integration
- ✅ TypeScript support
- ✅ Error handling
- ✅ Loading states
- ✅ Responsive design

## 4. Usage

The Google OAuth buttons will automatically appear on both login and signup pages. Users can click "Continue with Google" to authenticate using their Google accounts.

## 5. Backend Integration

Currently, the OAuth success handlers just log the user data and redirect. To complete the integration:

1. Send user data to your backend API
2. Create or update user records
3. Set up proper session management
4. Handle OAuth errors appropriately

## 6. Security Notes

- Never expose your Google Client Secret in frontend code
- Use HTTPS in production
- Validate OAuth tokens on your backend
- Implement proper session management
