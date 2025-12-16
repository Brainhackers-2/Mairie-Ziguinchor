import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AdminRequest, RequestStatus, RequestType, Attachment } from '../types';
import { useAuth } from './AuthContext';
import { useNotification } from '../components/NotificationSystem';

interface RequestContextType {
  requests: AdminRequest[];
  createRequest: (type: RequestType, data: Record<string, string>, attachments: Attachment[]) => Promise<void>;
  updateRequestStatus: (id: string, status: RequestStatus, comment?: string) => Promise<void>;
  getUserRequests: () => AdminRequest[];
  getPendingRequests: () => AdminRequest[];
  refreshRequests: () => void;
}

const RequestContext = createContext<RequestContextType | undefined>(undefined);

export const useRequests = () => {
  const context = useContext(RequestContext);
  if (!context) {
    throw new Error('useRequests must be used within an RequestProvider');
  }
  return context;
};

export const RequestProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const { addNotification } = useNotification();
  const [requests, setRequests] = useState<AdminRequest[]>([]);

  // Safe localStorage helper
  const saveToLocalStorage = (data: AdminRequest[]) => {
      try {
          localStorage.setItem('zig_requests', JSON.stringify(data));
          setRequests(data);
      } catch (e: any) {
          if (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED') {
              alert("⚠️ Mémoire du navigateur pleine. Impossible de sauvegarder cette demande avec les pièces jointes. Veuillez supprimer des anciennes demandes ou utiliser des fichiers plus petits.");
              console.error("LocalStorage Quota Exceeded");
              // On ne met pas à jour le state pour éviter la désynchronisation avec le storage
              throw new Error("Espace de stockage insuffisant sur votre appareil.");
          } else {
              console.error("Erreur de sauvegarde:", e);
          }
      }
  };

  const loadFromStorage = useCallback(() => {
    try {
        const storedRequests = localStorage.getItem('zig_requests');
        if (storedRequests) {
          setRequests(JSON.parse(storedRequests));
        } else {
          // Données initiales
          const now = new Date();
          const dummyData: AdminRequest[] = [
            {
              id: 'req-1',
              userId: 'cit-demo',
              userName: 'Mamadou Ndiaye',
              type: 'naissance',
              status: 'pending',
              date: now.toLocaleDateString('fr-FR'),
              createdAt: now.toISOString(),
              data: { 
                "Nom de l'enfant": 'Ndiaye', 
                "Prénom de l'enfant": 'Mamadou', 
                "Date de naissance": '1995-05-12',
                "Lieu de naissance": "Ziguinchor",
                "Nom du Père": "Ousmane Ndiaye",
                "Nom de la Mère": "Aminata Gomis"
              },
              attachments: []
            },
            {
              id: 'req-2',
              userId: 'cit-demo2',
              userName: 'Fatou Diop',
              type: 'residence',
              status: 'approved',
              date: '12/10/2023',
              createdAt: '2023-10-12T09:30:00.000Z',
              processedAt: '2023-10-12T14:45:00.000Z',
              data: { 
                  "Adresse de résidence": 'Boucotte Sud',
                  "Numéro CNI": "1234567890123"
              },
              attachments: [],
              adminComment: "Dossier conforme. Document prêt."
            }
          ];
          setRequests(dummyData);
          localStorage.setItem('zig_requests', JSON.stringify(dummyData));
        }
    } catch (error) {
        console.error("Erreur chargement storage", error);
        setRequests([]);
    }
  }, []);

  useEffect(() => {
    loadFromStorage();
    const handleStorageChange = (e: StorageEvent) => {
        if (e.key === 'zig_requests') {
            loadFromStorage();
        }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [loadFromStorage]);

  const refreshRequests = () => {
      loadFromStorage();
  };

  const createRequest = async (type: RequestType, data: Record<string, string>, attachments: Attachment[]) => {
    if (!user) return;
    await new Promise(resolve => setTimeout(resolve, 500));

    const now = new Date();
    const newRequest: AdminRequest = {
      id: `req-${Date.now()}`,
      userId: user.id,
      userName: user.name,
      type,
      status: 'pending',
      date: now.toLocaleDateString('fr-FR'),
      createdAt: now.toISOString(),
      data,
      attachments
    };

    const updated = [newRequest, ...requests];
    
    // Tenter de sauvegarder (peut throw si quota exceeded)
    saveToLocalStorage(updated);
    
    addNotification(
      "Demande envoyée", 
      "Votre dossier a été transmis aux services municipaux.", 
      "success"
    );
  };

  const updateRequestStatus = async (id: string, status: RequestStatus, comment?: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));

    const updatedRequests = requests.map(req => {
        if (req.id === id) {
            return { 
                ...req, 
                status, 
                adminComment: comment,
                processedAt: new Date().toISOString()
            };
        }
        return req;
    });
    
    saveToLocalStorage(updatedRequests);

    const msg = status === 'approved' ? "Dossier validé avec succès." : "Dossier refusé.";
    addNotification("Traitement effectué", msg, status === 'approved' ? 'success' : 'info');
  };

  const getUserRequests = () => {
    if (!user) return [];
    return requests.filter(req => req.userId === user.id);
  };

  const getPendingRequests = () => {
    return requests;
  };

  return (
    <RequestContext.Provider value={{ 
      requests, 
      createRequest, 
      updateRequestStatus, 
      getUserRequests,
      getPendingRequests,
      refreshRequests
    }}>
      {children}
    </RequestContext.Provider>
  );
};