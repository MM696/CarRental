import React from 'react';
import useGoogleAuth from '../hooks/useGoogleAuth';
import { useAppDispatch } from '../store/hooks';
import { googleAuth } from '../store/slices/authSlice';

interface GoogleAuthButtonProps {
  onSuccess: (user: { id: string; email: string; name: string; picture: string }) => void;
  onError: (error: string) => void;
  text?: string;
  className?: string;
}

const GoogleAuthButton: React.FC<GoogleAuthButtonProps> = ({
  onSuccess,
  onError,
  className = ""
}) => {
  const dispatch = useAppDispatch();
  
  const handleGoogleSuccess = async (user: { id: string; email: string; name: string; picture: string }, credential: string) => {
    dispatch(googleAuth(credential));
    onSuccess(user);
  };

  const { googleButtonRef, isLoaded } = useGoogleAuth({
    onSuccess: handleGoogleSuccess,
    onError
  });

  if (!isLoaded) {
    return (
      <div className={`flex items-center justify-center py-3 px-4 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition-colors ${className}`}>
        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-600"></div>
        <span className="ml-2 text-gray-600">Loading...</span>
      </div>
    );
  }

  return (
    <div className={className}>
      <div ref={googleButtonRef} />
    </div>
  );
};

export default GoogleAuthButton;
