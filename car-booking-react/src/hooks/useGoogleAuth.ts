import { useEffect, useRef, useState } from 'react';

interface GoogleUser {
  id: string;
  email: string;
  name: string;
  picture: string;
}

interface UseGoogleAuthOptions {
  onSuccess?: (user: GoogleUser, credential: string) => void;
  onError?: (error: string) => void;
}

declare global {
  interface Window {
    google: any;
  }
}

export const useGoogleAuth = (options: UseGoogleAuthOptions = {}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const googleButtonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load Google Identity Services script
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      setIsLoaded(true);
    };
    document.head.appendChild(script);

    return () => {
      // Cleanup script
      const existingScript = document.querySelector('script[src="https://accounts.google.com/gsi/client"]');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  useEffect(() => {
    if (isLoaded && googleButtonRef.current) {
      try {
        window.google.accounts.id.initialize({
          client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID || 'your-google-client-id',
          callback: (response: any) => {
            setIsLoading(true);
            try {
              // Decode the JWT token to get user info
              const payload = JSON.parse(atob(response.credential.split('.')[1]));
              const user: GoogleUser = {
                id: payload.sub,
                email: payload.email,
                name: payload.name,
                picture: payload.picture
              };
              options.onSuccess?.(user, response.credential);
            } catch (error) {
              options.onError?.('Failed to process Google authentication');
            } finally {
              setIsLoading(false);
            }
          },
          auto_select: false,
          cancel_on_tap_outside: true
        });

        window.google.accounts.id.renderButton(googleButtonRef.current, {
          theme: 'outline',
          size: 'large',
          width: '100%',
          text: 'continue_with',
          shape: 'rectangular'
        });
      } catch (error) {
        options.onError?.('Failed to initialize Google authentication');
      }
    }
  }, [isLoaded, options]);

  return {
    googleButtonRef,
    isLoaded,
    isLoading
  };
};

export default useGoogleAuth;
