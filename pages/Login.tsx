import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'citizen' | 'agent'>('citizen');
  const [isRegistering, setIsRegistering] = useState(false);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<1 | 2>(1);

  // État pour les erreurs spécifiques par champ
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
    fullName?: string;
    otp?: string;
    general?: string;
  }>({});
  
  // On récupère agentConfig et resetAgentConfig
  const { registerCitizen, loginCitizen, loginAgentStep1, loginAgentStep2, isLoading, agentConfig, resetAgentConfig } = useAuth();
  const navigate = useNavigate();

  const clearErrors = () => setFieldErrors({});

  const validateForm = () => {
    const errors: typeof fieldErrors = {};
    let isValid = true;

    if (activeTab === 'citizen' && isRegistering) {
        if (!fullName.trim()) { errors.fullName = "Le nom complet est requis."; isValid = false; }
    }

    // Validation Email (Commun)
    if (step === 1) {
        if (!email.trim()) {
            errors.email = "L'adresse email est requise.";
            isValid = false;
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            errors.email = "Format d'email invalide.";
            isValid = false;
        }

        if (!password.trim()) {
            errors.password = "Le mot de passe est requis.";
            isValid = false;
        }
    }

    // Validation OTP (Agent étape 2)
    if (activeTab === 'agent' && step === 2) {
        if (!otp.trim()) {
            errors.otp = "Le code OTP est requis.";
            isValid = false;
        } else if (otp.length < 4) {
            errors.otp = "Le code doit contenir au moins 4 caractères.";
            isValid = false;
        }
    }

    setFieldErrors(errors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearErrors();

    if (!validateForm()) return;

    try {
      if (activeTab === 'citizen') {
        if (isRegistering) {
            // Inscription
            await registerCitizen({
                email,
                password,
                name: fullName,
                phone
            });
        } else {
            // Connexion Citoyen
            await loginCitizen(email, password);
        }
        navigate('/dashboard');
      } else {
        // Logique Agent
        if (step === 1) {
          // Étape 1 : Email + Mot de passe
          await loginAgentStep1(email, password);
          setStep(2);
          
          // Utilisation de la config dynamique pour l'alerte de démo
          alert(`SIMULATION SÉCURITÉ : Votre code OTP actuel est ${agentConfig.OTP_CODE}`);
        } else {
          // Étape 2 : OTP
          await loginAgentStep2(otp);
          navigate('/admin-dashboard');
        }
      }
    } catch (error: any) {
      const msg = error.message || "Erreur de connexion";
      
      if (msg.toLowerCase().includes("email")) {
          setFieldErrors(prev => ({ ...prev, email: msg }));
      } else if (msg.toLowerCase().includes("mot de passe")) {
          setFieldErrors(prev => ({ ...prev, password: msg }));
      } else if (msg.toLowerCase().includes("code") || msg.toLowerCase().includes("otp")) {
          setFieldErrors(prev => ({ ...prev, otp: msg }));
      } else {
          setFieldErrors(prev => ({ ...prev, general: msg }));
      }
    }
  };

  const handleResetAgent = () => {
      if (window.confirm("Voulez-vous réinitialiser les accès Agent aux valeurs par défaut ? (Email: admin@mairie.sn, MDP: admin)")) {
          resetAgentConfig();
          setEmail('admin@mairie.sn');
          setPassword('admin');
          setStep(1);
          setFieldErrors({});
          alert("Accès réinitialisés : admin@mairie.sn / admin");
      }
  };

  const toggleMode = (e: React.MouseEvent) => {
      e.preventDefault();
      setIsRegistering(!isRegistering);
      setFullName('');
      setPhone('');
      setFieldErrors({});
  };

  const handleTabChange = (tab: 'citizen' | 'agent') => {
      setActiveTab(tab);
      setStep(1);
      setIsRegistering(false);
      setFieldErrors({});
      // Reset fields when switching tabs for UX
      setEmail('');
      setPassword('');
  };

  // --- DEMO FILL HELPERS ---
  const fillDemoCitizen = () => {
      setActiveTab('citizen');
      setIsRegistering(false);
      setEmail('citoyen@demo.sn');
      setPassword('password123');
      // Create this user implicitly in DB if not exists for demo flow (handled by AuthContext mock usually, or just assume it works for demo)
      // Actually, since register is strict, we might fail if user doesn't exist.
      // Better to pre-fill Register if not strictly login.
      // For this Mock, let's prefill Register.
      setIsRegistering(true);
      setEmail('citoyen' + Math.floor(Math.random() * 1000) + '@demo.sn');
      setPassword('password123');
      setFullName('Jean Michel Démo');
      setPhone('77 000 00 00');
  };

  const fillDemoAgent = () => {
      setActiveTab('agent');
      setStep(1);
      setEmail(agentConfig.EMAIL);
      setPassword(agentConfig.PASSWORD);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center mb-6">
            <div className="h-16 w-16 bg-zig-green rounded-full flex items-center justify-center text-white border-2 border-zig-gold shadow-lg">
                <i className="fas fa-landmark text-2xl"></i>
            </div>
        </div>
        <h2 className="text-center text-3xl font-extrabold text-gray-900 font-heading">
          {activeTab === 'agent' ? 'Espace Agent' : (isRegistering ? 'Créer un compte' : 'Espace Citoyen')}
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          {activeTab === 'agent' 
            ? 'Accès sécurisé réservé au personnel municipal' 
            : (isRegistering ? 'Créez votre compte unique pour suivre vos démarches' : 'Connectez-vous pour retrouver vos demandes')}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl sm:rounded-lg sm:px-10 border border-gray-100 relative">
          
          {/* DEMO BUTTONS */}
          <div className="absolute top-0 right-0 -mt-12 flex gap-2">
             <button onClick={fillDemoCitizen} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded shadow-sm hover:bg-blue-200">
                 Démo Citoyen
             </button>
             <button onClick={fillDemoAgent} className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded shadow-sm hover:bg-purple-200">
                 Démo Agent
             </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-200 mb-6">
            <button
              className={`flex-1 pb-4 text-center font-medium text-sm transition-colors duration-200 ${activeTab === 'citizen' ? 'text-zig-green border-b-2 border-zig-green' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => handleTabChange('citizen')}
            >
              Citoyen
            </button>
            <button
              className={`flex-1 pb-4 text-center font-medium text-sm transition-colors duration-200 ${activeTab === 'agent' ? 'text-zig-green border-b-2 border-zig-green' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => handleTabChange('agent')}
            >
              Agent Mairie
            </button>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            
            {/* Erreur Générale */}
            {fieldErrors.general && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
                    <div className="flex">
                        <div className="flex-shrink-0">
                            <i className="fas fa-exclamation-circle text-red-500"></i>
                        </div>
                        <div className="ml-3">
                            <p className="text-sm text-red-700">{fieldErrors.general}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Registration Fields */}
            {activeTab === 'citizen' && isRegistering && (
                <div className="space-y-6 animate-fade-in">
                    <div>
                        <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Nom complet</label>
                        <div className="mt-1">
                            <input
                                id="fullName"
                                name="fullName"
                                type="text"
                                value={fullName}
                                onChange={(e) => { setFullName(e.target.value); setFieldErrors({...fieldErrors, fullName: undefined}); }}
                                className={`appearance-none block w-full px-3 py-2 border ${fieldErrors.fullName ? 'border-red-300' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-zig-green focus:border-zig-green sm:text-sm`}
                                placeholder="Ex: Moussa Diop"
                            />
                        </div>
                        {fieldErrors.fullName && <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>}
                    </div>
                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Téléphone</label>
                        <div className="mt-1">
                            <input
                                id="phone"
                                name="phone"
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-zig-green focus:border-zig-green sm:text-sm"
                                placeholder="Ex: 77 000 00 00"
                            />
                        </div>
                    </div>
                </div>
            )}

            {step === 1 && (
              <>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    {activeTab === 'citizen' ? 'Email' : 'Email Professionnel'}
                  </label>
                  <div className="mt-1">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setFieldErrors({...fieldErrors, email: undefined}); }}
                      className={`appearance-none block w-full px-3 py-2 border ${fieldErrors.email ? 'border-red-300 ring-1 ring-red-300' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-zig-green focus:border-zig-green sm:text-sm`}
                      placeholder={activeTab === 'agent' ? 'admin@mairie.sn' : 'citoyen@email.com'}
                    />
                  </div>
                  {fieldErrors.email && <p className="mt-1 text-xs text-red-600 animate-pulse">{fieldErrors.email}</p>}
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    Mot de passe
                  </label>
                  <div className="mt-1">
                    <input
                      id="password"
                      name="password"
                      type="password"
                      value={password}
                      onChange={(e) => { setPassword(e.target.value); setFieldErrors({...fieldErrors, password: undefined}); }}
                      className={`appearance-none block w-full px-3 py-2 border ${fieldErrors.password ? 'border-red-300 ring-1 ring-red-300' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-zig-green focus:border-zig-green sm:text-sm`}
                    />
                  </div>
                  {fieldErrors.password && <p className="mt-1 text-xs text-red-600 animate-pulse">{fieldErrors.password}</p>}
                </div>
              </>
            )}

            {step === 2 && activeTab === 'agent' && (
              <div className="animate-fade-in">
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <i className="fas fa-shield-alt text-blue-400"></i>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-blue-700">
                        Double authentification requise. Entrez le code OTP reçu.
                      </p>
                    </div>
                  </div>
                </div>
                <label htmlFor="otp" className="block text-sm font-medium text-gray-700">
                  Code de sécurité (OTP)
                </label>
                <div className="mt-1">
                  <input
                    id="otp"
                    name="otp"
                    type="text"
                    value={otp}
                    onChange={(e) => { setOtp(e.target.value); setFieldErrors({...fieldErrors, otp: undefined}); }}
                    className={`appearance-none block w-full px-3 py-2 border ${fieldErrors.otp ? 'border-red-300 ring-1 ring-red-300' : 'border-gray-300'} rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-zig-green focus:border-zig-green sm:text-sm tracking-widest text-center text-lg`}
                    placeholder="••••"
                  />
                </div>
                {fieldErrors.otp && <p className="mt-1 text-xs text-red-600 text-center animate-pulse">{fieldErrors.otp}</p>}
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-zig-green hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zig-green disabled:opacity-50 transition-colors"
              >
                {isLoading 
                  ? <i className="fas fa-circle-notch fa-spin"></i> 
                  : (step === 1 && activeTab === 'agent' ? 'Vérifier Identifiants' : (isRegistering ? "Créer mon compte" : (step === 2 ? 'Valider OTP' : 'Me connecter')))
                }
              </button>
            </div>
            
            {/* Bouton de secours pour Agent */}
            {activeTab === 'agent' && (
                <div className="text-center mt-4">
                    <button 
                        type="button"
                        onClick={handleResetAgent}
                        className="text-xs text-gray-400 hover:text-zig-green hover:underline transition-colors"
                    >
                        Identifiants oubliés ? Réinitialiser aux valeurs par défaut
                    </button>
                </div>
            )}
          </form>

          {activeTab === 'citizen' && (
             <div className="mt-6">
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">
                        {isRegistering ? "Déjà un compte ?" : "Nouveau sur le portail ?"}
                    </span>
                    </div>
                </div>
                <div className="mt-6 text-center">
                    <button 
                        onClick={toggleMode} 
                        className="font-medium text-zig-green hover:text-green-800 focus:outline-none transition-colors"
                    >
                    {isRegistering ? "Connectez-vous ici" : "Créer un compte citoyen"}
                    </button>
                </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;