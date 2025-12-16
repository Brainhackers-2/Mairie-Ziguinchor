import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';

// Configuration par défaut (utilisée au premier lancement ou si reset)
const DEFAULT_AGENT_CONFIG = {
    EMAIL: 'admin@mairie.sn',
    PASSWORD: 'admin',
    OTP_CODE: '8888',
    NAME: 'Administrateur Principal'
};

export interface AgentConfig {
    EMAIL: string;
    PASSWORD: string;
    OTP_CODE: string;
    NAME: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  agentConfig: AgentConfig; // On expose la config actuelle
  updateAgentConfig: (newConfig: AgentConfig) => void; // Fonction pour modifier la config
  resetAgentConfig: () => void; // Fonction pour réinitialiser la config par défaut
  registerCitizen: (data: { email: string; password: string; name: string; phone: string }) => Promise<void>;
  loginCitizen: (email: string, password: string) => Promise<void>;
  loginAgentStep1: (email: string, password?: string) => Promise<boolean>;
  loginAgentStep2: (otp: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Fonction utilitaire pour générer un ID unique format ZIG
const generateCitizenId = () => {
    const year = new Date().getFullYear();
    const random = Math.floor(1000 + Math.random() * 9000); // Génère 4 chiffres aléatoires
    return `ZIG-${year}-${random}`;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [agentConfig, setAgentConfig] = useState<AgentConfig>(DEFAULT_AGENT_CONFIG);
  const [tempAgentEmail, setTempAgentEmail] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Initialisation : Charger session utilisateur ET config agent
  useEffect(() => {
    // 1. Charger User
    const storedUser = localStorage.getItem('zig_session_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    // 2. Charger Config Agent Personnalisée
    const storedConfig = localStorage.getItem('zig_agent_config');
    if (storedConfig) {
        setAgentConfig(JSON.parse(storedConfig));
    }
  }, []);

  // Fonction pour mettre à jour les identifiants agent
  const updateAgentConfig = (newConfig: AgentConfig) => {
      setAgentConfig(newConfig);
      localStorage.setItem('zig_agent_config', JSON.stringify(newConfig));
      
      // Si l'utilisateur actuel est un agent, on met à jour son nom dans la session
      if (user && user.role === 'agent') {
          const updatedUser = { ...user, name: newConfig.NAME, email: newConfig.EMAIL };
          setUser(updatedUser);
          localStorage.setItem('zig_session_user', JSON.stringify(updatedUser));
      }
  };

  // Fonction pour réinitialiser les identifiants agent par défaut
  const resetAgentConfig = () => {
      setAgentConfig(DEFAULT_AGENT_CONFIG);
      localStorage.removeItem('zig_agent_config');
      if (user && user.role === 'agent') {
          logout(); // Déconnexion par sécurité si on reset
      }
  };

  // --- INSCRIPTION CITOYEN ---
  const registerCitizen = async (data: { email: string; password: string; name: string; phone: string }) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    const usersDB = JSON.parse(localStorage.getItem('zig_users_db') || '[]');
    const existingUser = usersDB.find((u: any) => u.email === data.email);
    if (existingUser) {
        setIsLoading(false);
        throw new Error("Cet adresse email est déjà utilisée.");
    }

    // Génération de l'ID Unique officiel
    let newId = generateCitizenId();
    // Vérification de collision (très rare mais bonne pratique)
    while (usersDB.find((u: any) => u.id === newId)) {
        newId = generateCitizenId();
    }

    const newUser = {
        id: newId, // Ex: ZIG-2023-4582
        email: data.email,
        password: data.password,
        name: data.name,
        phone: data.phone,
        role: 'citizen' as UserRole
    };

    usersDB.push(newUser);
    localStorage.setItem('zig_users_db', JSON.stringify(usersDB));

    const sessionUser = { ...newUser };
    // @ts-ignore
    delete sessionUser.password;
    
    setUser(sessionUser);
    localStorage.setItem('zig_session_user', JSON.stringify(sessionUser));
    setIsLoading(false);
  };

  // --- CONNEXION CITOYEN ---
  const loginCitizen = async (email: string, password?: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    const usersDB = JSON.parse(localStorage.getItem('zig_users_db') || '[]');
    const foundUser = usersDB.find((u: any) => u.email === email && u.password === password);

    if (foundUser) {
        const sessionUser = { ...foundUser };
        // @ts-ignore
        delete sessionUser.password;
        setUser(sessionUser);
        localStorage.setItem('zig_session_user', JSON.stringify(sessionUser));
    } else {
        setIsLoading(false);
        throw new Error("Email ou mot de passe incorrect.");
    }
    setIsLoading(false);
  };

  // --- CONNEXION AGENT (Dynamique) ---
  const loginAgentStep1 = async (email: string, password?: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsLoading(false);

    // On compare avec la config ACTUELLE (state)
    if (email === agentConfig.EMAIL && password === agentConfig.PASSWORD) {
      setTempAgentEmail(email);
      return true; 
    } else {
      throw new Error("Identifiants agent incorrects.");
    }
  };

  const loginAgentStep2 = async (otp: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);

    if (otp === agentConfig.OTP_CODE) {
      const agentUser = {
        id: 'agent-01',
        email: agentConfig.EMAIL,
        name: agentConfig.NAME,
        role: 'agent' as UserRole
      };
      setUser(agentUser);
      localStorage.setItem('zig_session_user', JSON.stringify(agentUser));
      setTempAgentEmail(null);
    } else {
      throw new Error("Code de sécurité invalide.");
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('zig_session_user');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user, 
      agentConfig, 
      updateAgentConfig,
      resetAgentConfig,
      registerCitizen,
      loginCitizen, 
      loginAgentStep1, 
      loginAgentStep2, 
      logout,
      isLoading 
    }}>
      {children}
    </AuthContext.Provider>
  );
};