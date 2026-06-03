import { useEffect, useState } from 'react';

interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
}

interface TelegramWebApp {
  ready: () => void;
  expand: () => void;
  close: () => void;
  sendData: (data: string) => void;
  initData: string;
  user?: TelegramUser;
  viewportHeight: number;
  viewportStableHeight: number;
  headerColor: string;
  backgroundColor: string;
}

declare global {
  interface Window {
    Telegram?: {
      WebApp: TelegramWebApp;
    };
  }
}

export function useTelegramUI() {
  const [isReady, setIsReady] = useState(false);
  const [user, setUser] = useState<TelegramUser | null>(null);

  useEffect(() => {
    const webApp = window.Telegram?.WebApp;

    if (webApp) {
      // Initialize Telegram Web App
      webApp.ready();
      setUser(webApp.user ?? null);
      setIsReady(true);

      // Set theme
      document.documentElement.style.setProperty('--tg-theme-bg-color', webApp.backgroundColor);
      document.documentElement.style.setProperty('--tg-theme-text-color', '#ffffff');

      return () => {
        // Cleanup
      };
    } else {
      // Fallback for development (not in Telegram)
      setUser({
        id: 123456,
        first_name: 'Developer',
        username: 'developer',
      });
      setIsReady(true);
    }
  }, []);

  const expand = () => {
    window.Telegram?.WebApp?.expand?.();
  };

  const close = () => {
    window.Telegram?.WebApp?.close?.();
  };

  const sendData = (data: string) => {
    window.Telegram?.WebApp?.sendData?.(data);
  };

  return {
    isReady,
    user,
    expand,
    close,
    sendData,
  };
}
