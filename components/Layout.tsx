import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useLocation, Link, useNavigate } from 'react-router-dom';
import { NAVIGATION } from '../constants';
import { useAuth } from '../context/AuthContext';
import ChatAssistant from './ChatAssistant';

const Layout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [qrCodeUrl, setQrCodeUrl] = useState('');

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  }, [location]);

  // Set URL for QR Code properly
  useEffect(() => {
      // On attend que window soit disponible
      if (typeof window !== 'undefined') {
          // URL spécifique demandée pour le QR code
          const url = "https://aistudio.google.com/apps/drive/1Oxhm6JfvIP8BBTMqjqtwBtM1LQbv15jt?showAssistant=true&resourceKey=&showPreview=true&fullscreenApplet=true";
          // On encode pour l'API
          setQrCodeUrl(`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(url)}&bgcolor=ffffff`);
      }
  }, []);

  const handleAuthClick = () => {
    setIsMobileMenuOpen(false);
    if (user) {
      if (user.role === 'citizen') navigate('/dashboard');
      else navigate('/admin-dashboard');
    } else {
      navigate('/login');
    }
  };

  const handleLogout = () => {
    setIsMobileMenuOpen(false);
    logout();
    navigate('/');
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
      {/* Top Bar (Institutional) */}
      <div className="bg-zig-green text-white py-2 px-4 text-xs md:text-sm hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-4">
            <a href="tel:+221339911234" className="flex items-center group hover:text-zig-gold transition-colors duration-300">
              <i className="fas fa-phone-alt mr-2 group-hover:rotate-12 transition-transform duration-300"></i>
              +221 33 991 12 34
            </a>
            <a href="mailto:contact@mairieziguinchor.sn" className="flex items-center group hover:text-zig-gold transition-colors duration-300">
              <i className="fas fa-envelope mr-2 group-hover:scale-110 transition-transform duration-300"></i>
              contact@mairieziguinchor.sn
            </a>
          </div>
          <div className="flex gap-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-zig-gold transition-colors duration-300 transform hover:scale-110"><i className="fab fa-facebook-f"></i></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-zig-gold transition-colors duration-300 transform hover:scale-110"><i className="fab fa-twitter"></i></a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-zig-gold transition-colors duration-300 transform hover:scale-110"><i className="fab fa-youtube"></i></a>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50 border-b-4 border-zig-gold transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            {/* Logo Section */}
            <div className="flex-shrink-0 flex items-center">
              <NavLink to="/" className="flex items-center gap-3 group" onClick={closeMobileMenu}>
                {/* Logo Icon */}
                <div className="h-12 w-12 bg-zig-green rounded-full flex items-center justify-center text-white border-2 border-zig-gold group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 ease-out shadow-sm">
                  <i className="fas fa-landmark text-xl"></i>
                </div>
                <div className="flex flex-col group-hover:opacity-80 transition-opacity duration-300">
                  <span className="text-zig-green font-bold text-lg leading-tight uppercase font-heading">Commune de</span>
                  <span className="text-gray-800 font-bold text-xl leading-tight uppercase font-heading">Ziguinchor</span>
                </div>
              </NavLink>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-1 items-center">
              {NAVIGATION.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `relative px-3 py-2 rounded-md text-sm font-semibold transition-all duration-300 ease-in-out group overflow-hidden ${
                      isActive
                        ? 'text-zig-green bg-green-50 shadow-inner'
                        : 'text-gray-600 hover:text-zig-green hover:bg-gray-50'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="relative z-10">{item.label}</span>
                      {isActive && (
                        <span className="absolute bottom-0 left-0 h-0.5 w-full bg-zig-green transform scale-x-100 transition-transform duration-300 origin-left"></span>
                      )}
                      {!isActive && (
                         <span className="absolute bottom-0 left-0 h-0.5 w-full bg-zig-green transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                      )}
                    </>
                  )}
                </NavLink>
              ))}
              
              <div className="ml-4 flex items-center space-x-2">
                <button
                   onClick={handleAuthClick}
                   className={`px-4 py-2 rounded-full text-sm font-bold shadow-md transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 ${
                       user 
                       ? 'bg-white border-2 border-zig-green text-zig-green hover:bg-green-50' 
                       : 'bg-zig-green text-white hover:bg-green-800'
                   }`}
                >
                  {user ? (
                    <span><i className="fas fa-user-circle mr-2"></i>Mon Espace</span>
                  ) : (
                    <span><i className="fas fa-sign-in-alt mr-2"></i>Connexion</span>
                  )}
                </button>
                {user && (
                    <button 
                        onClick={handleLogout}
                        className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                        title="Se déconnecter"
                    >
                        <i className="fas fa-power-off"></i>
                    </button>
                )}
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-600 hover:text-zig-green focus:outline-none p-2 transition-transform duration-200 active:scale-90"
                aria-label="Menu"
              >
                <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl transition-all duration-300 transform ${isMobileMenuOpen ? 'rotate-90' : 'rotate-0'}`}></i>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg z-50 animate-fade-in-down">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {NAVIGATION.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `block px-3 py-3 rounded-md text-base font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-zig-green bg-green-50 border-l-4 border-zig-green pl-2'
                        : 'text-gray-600 hover:text-zig-green hover:bg-gray-50 hover:pl-4'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
               <div className="border-t border-gray-100 mt-2 pt-2">
                   {user ? (
                       <>
                         <button onClick={handleAuthClick} className="w-full text-left block px-3 py-3 text-base font-bold text-zig-green">
                             <i className="fas fa-user-circle mr-2"></i>Mon Espace
                         </button>
                         <button onClick={handleLogout} className="w-full text-left block px-3 py-3 text-base font-medium text-red-600">
                             <i className="fas fa-power-off mr-2"></i>Déconnexion
                         </button>
                       </>
                   ) : (
                        <button onClick={handleAuthClick} className="w-full text-left block px-3 py-3 text-base font-bold text-zig-green">
                             <i className="fas fa-sign-in-alt mr-2"></i>Connexion / Inscription
                         </button>
                   )}
               </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow animate-fade-in">
        <Outlet />
      </main>

      {/* Chat Assistant */}
      <ChatAssistant />

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-1">
              <div className="flex flex-col gap-2 mb-4">
                 <span className="text-white font-bold text-lg uppercase font-heading">Ziguinchor</span>
                 <p className="text-sm text-gray-400">Capitale naturelle de la Casamance, carrefour culturel et économique.</p>
              </div>
              
              {/* QR Code Section */}
              <div className="mt-4 p-3 bg-white rounded-lg inline-block text-center w-full sm:w-auto shadow-lg transform hover:scale-105 transition-transform duration-300">
                 <p className="text-xs text-gray-800 font-bold mb-2">Version Mobile</p>
                 {qrCodeUrl && (
                     <img 
                        src={qrCodeUrl} 
                        alt="Scanner pour mobile" 
                        className="mx-auto w-24 h-24"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                     />
                 )}
                 <p className="text-[10px] text-gray-500 mt-1">Scanner pour ouvrir</p>
              </div>

              <div className="flex space-x-4 mt-4 justify-center md:justify-start">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300 transform hover:scale-125"><i className="fab fa-facebook text-xl"></i></a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300 transform hover:scale-125"><i className="fab fa-twitter text-xl"></i></a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300 transform hover:scale-125"><i className="fab fa-instagram text-xl"></i></a>
              </div>
            </div>

            <div>
              <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4 border-b border-gray-700 pb-2">Accès Rapide</h3>
              <ul className="space-y-2">
                <li><NavLink to="/commune" onClick={closeMobileMenu} className="block hover:text-zig-gold transition-all duration-300 hover:translate-x-1">Le Maire</NavLink></li>
                <li><NavLink to="/services" onClick={closeMobileMenu} className="block hover:text-zig-gold transition-all duration-300 hover:translate-x-1">Services Municipaux</NavLink></li>
                <li><NavLink to="/demarches" onClick={closeMobileMenu} className="block hover:text-zig-gold transition-all duration-300 hover:translate-x-1">État Civil</NavLink></li>
                <li><NavLink to="/documents" onClick={closeMobileMenu} className="block hover:text-zig-gold transition-all duration-300 hover:translate-x-1">Appels d'offres</NavLink></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4 border-b border-gray-700 pb-2">Contact</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start group">
                    <i className="fas fa-map-marker-alt mt-1 mr-3 text-zig-gold group-hover:scale-125 transition-transform duration-300"></i>
                    <span>Avenue du Capitaine Javelier,<br/>BP 123, Ziguinchor, Sénégal</span>
                </li>
                <li>
                    <a href="tel:+221339911234" className="flex items-center group hover:text-white transition-colors">
                        <i className="fas fa-phone-alt mr-3 text-zig-gold group-hover:rotate-12 transition-transform duration-300"></i>
                        <span>+221 33 991 12 34</span>
                    </a>
                </li>
                <li>
                    <a href="mailto:contact@mairieziguinchor.sn" className="flex items-center group hover:text-white transition-colors">
                        <i className="fas fa-envelope mr-3 text-zig-gold group-hover:scale-110 transition-transform duration-300"></i>
                        <span>contact@mairieziguinchor.sn</span>
                    </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4 border-b border-gray-700 pb-2">Horaires</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between hover:bg-gray-800 p-1 rounded transition-colors duration-200"><span>Lundi - Jeudi :</span> <span>08h00 - 16h00</span></li>
                <li className="flex justify-between hover:bg-gray-800 p-1 rounded transition-colors duration-200"><span>Vendredi :</span> <span>08h00 - 13h30</span></li>
                <li className="flex justify-between hover:bg-gray-800 p-1 rounded transition-colors duration-200"><span>Samedi - Dimanche :</span> <span className="text-red-400">Fermé</span></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} Commune de Ziguinchor. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;