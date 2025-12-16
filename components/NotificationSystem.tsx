import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AppNotification } from '../types';

interface NotificationContextType {
  isSubscribed: boolean;
  subscribe: () => Promise<void>;
  unsubscribe: () => void;
  addNotification: (title: string, message: string, type?: 'info' | 'alert' | 'success') => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  // Check initial permission status on mount
  useEffect(() => {
    // Note: On ne met pas auto-true juste parce que la permission est "granted", 
    // l'utilisateur peut vouloir être désabonné dans l'UI même si le navigateur a la permission.
    // Mais pour la démo, on peut vérifier le localStorage
    const savedState = localStorage.getItem('zig_notif_subscribed');
    if (savedState === 'true') {
        setIsSubscribed(true);
    }
  }, []);

  const addNotification = useCallback((title: string, message: string, type: 'info' | 'alert' | 'success' = 'info') => {
    const id = Date.now().toString();
    const newNotif: AppNotification = { id, title, message, type, timestamp: Date.now() };
    
    setNotifications(prev => [...prev, newNotif]);

    // Send native notification ONLY if subscribed AND hidden
    if (isSubscribed && document.hidden && 'Notification' in window && Notification.permission === 'granted') {
      new Notification(title, { body: message, icon: '/favicon.ico' });
    }

    // Auto dismiss toast after 6 seconds
    setTimeout(() => {
      removeNotification(id);
    }, 6000);
  }, [isSubscribed]);

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const subscribe = async () => {
    // 1. Demande permission native (browser)
    let permission = 'denied';
    if ('Notification' in window) {
      try {
        permission = await Notification.requestPermission();
      } catch (e) {
        console.warn("Erreur permission notification native", e);
      }
    }

    // 2. Active l'état UI quoi qu'il arrive (Fallback Toasts)
    setIsSubscribed(true);
    localStorage.setItem('zig_notif_subscribed', 'true');

    if (permission === 'granted') {
      addNotification("Abonnement réussi", "Vous recevrez les alertes de la mairie sur votre appareil.", "success");
    } else {
      addNotification("Abonnement activé", "Notifications natives bloquées par le navigateur, mais vous verrez les alertes sur le site.", "info");
    }
      
    // Simulation pour démo
    setTimeout(() => {
        addNotification(
            "Info Mairie", 
            "Merci de votre abonnement aux alertes citoyennes.", 
            "success"
        );
    }, 1500);
  };

  const unsubscribe = () => {
    setIsSubscribed(false);
    localStorage.setItem('zig_notif_subscribed', 'false');
    addNotification("Désabonnement", "Vous ne recevrez plus les alertes.", "info");
  };

  return (
    <NotificationContext.Provider value={{ isSubscribed, subscribe, unsubscribe, addNotification }}>
      {children}
      
      {/* Toast Container */}
      <div className="fixed top-20 right-0 sm:right-4 z-[60] flex flex-col gap-2 p-4 w-full sm:w-96 pointer-events-none">
        {notifications.map((notif) => (
          <div 
            key={notif.id}
            className={`
                pointer-events-auto transform transition-all duration-500 ease-in-out translate-x-0 opacity-100
                bg-white border-l-4 shadow-xl rounded-md p-4 flex items-start
                ${notif.type === 'alert' ? 'border-zig-red' : notif.type === 'success' ? 'border-zig-green' : 'border-zig-gold'}
            `}
            role="alert"
          >
            <div className="flex-shrink-0">
                {notif.type === 'alert' && <i className="fas fa-exclamation-triangle text-zig-red text-xl"></i>}
                {notif.type === 'success' && <i className="fas fa-check-circle text-zig-green text-xl"></i>}
                {notif.type === 'info' && <i className="fas fa-info-circle text-zig-gold text-xl"></i>}
            </div>
            <div className="ml-3 w-0 flex-1 pt-0.5">
              <p className="text-sm font-bold text-gray-900">{notif.title}</p>
              <p className="mt-1 text-sm text-gray-500">{notif.message}</p>
            </div>
            <div className="ml-4 flex-shrink-0 flex">
              <button
                className="bg-white rounded-md inline-flex text-gray-400 hover:text-gray-500 focus:outline-none"
                onClick={() => removeNotification(notif.id)}
              >
                <span className="sr-only">Fermer</span>
                <i className="fas fa-times"></i>
              </button>
            </div>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
};