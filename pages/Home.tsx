import React from 'react';
import { Link } from 'react-router-dom';
import { LATEST_NEWS, UPCOMING_EVENTS } from '../constants';
import { useNotification } from '../components/NotificationSystem';

// Image de secours générique (Paysage/Ville)
const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1596464716127-f9a86b5b3b4f?auto=format&fit=crop&w=1920&q=80";

const Home: React.FC = () => {
  const { isSubscribed, subscribe, unsubscribe } = useNotification();

  const handleSubscription = () => {
    // Action immédiate (Toggle) sans confirmation bloquante
    if (isSubscribed) {
        unsubscribe();
    } else {
        subscribe();
    }
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
      e.currentTarget.src = FALLBACK_IMAGE;
      e.currentTarget.onerror = null; // Prevent infinite loop
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="relative bg-zig-green overflow-hidden">
        <div className="absolute inset-0 opacity-40">
            <img 
                src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=1920&auto=format&fit=crop" 
                alt="Paysage Casamance" 
                onError={handleImageError}
                className="w-full h-full object-cover animate-slow-zoom"
            />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight font-heading shadow-black drop-shadow-lg mb-6 animate-fade-in-up">
            Bienvenue à Ziguinchor
          </h1>
          <p className="mt-4 max-w-2xl text-xl text-white drop-shadow-md font-medium animate-fade-in-up delay-100">
            Le portail numérique au service des citoyens. Retrouvez vos services, vos démarches et l'actualité de votre commune.
          </p>
          <div className="mt-10 flex gap-4 flex-col sm:flex-row animate-fade-in-up delay-200">
            <Link
              to="/demarches"
              className="px-8 py-3 border border-transparent text-base font-bold rounded-full text-zig-green bg-white hover:bg-gray-100 md:text-lg md:px-10 shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl active:scale-95"
            >
              Démarches en ligne
            </Link>
            <Link
              to="/commune"
              className="px-8 py-3 border-2 border-white text-base font-bold rounded-full text-white hover:bg-white hover:text-zig-green md:text-lg md:px-10 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg active:scale-95"
            >
              Découvrir la ville
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Access Grid */}
      <section className="py-12 bg-gray-50 relative -mt-16 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-lg border-b-4 border-zig-green text-center hover:shadow-2xl transition-all duration-300 ease-out transform hover:-translate-y-2 group">
                    <div className="text-zig-green text-4xl mb-4 group-hover:scale-110 transition-transform duration-300"><i className="fas fa-file-signature"></i></div>
                    <h3 className="text-xl font-bold mb-2 font-heading group-hover:text-zig-green transition-colors">État Civil</h3>
                    <p className="text-gray-600 mb-4">Actes de naissance, mariage, certificats. Toutes les infos pratiques.</p>
                    <Link to="/demarches" className="text-zig-green font-semibold hover:underline group-hover:translate-x-1 inline-block transition-transform">Consulter &rarr;</Link>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-lg border-b-4 border-zig-gold text-center hover:shadow-2xl transition-all duration-300 ease-out transform hover:-translate-y-2 group">
                    <div className="text-zig-gold text-4xl mb-4 group-hover:scale-110 transition-transform duration-300"><i className="fas fa-hard-hat"></i></div>
                    <h3 className="text-xl font-bold mb-2 font-heading group-hover:text-zig-gold transition-colors">Urbanisme</h3>
                    <p className="text-gray-600 mb-4">Permis de construire, cadastre et travaux publics.</p>
                    <Link to="/services" className="text-zig-gold font-semibold hover:underline group-hover:translate-x-1 inline-block transition-transform">En savoir plus &rarr;</Link>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-lg border-b-4 border-zig-red text-center hover:shadow-2xl transition-all duration-300 ease-out transform hover:-translate-y-2 group">
                    <div className="text-zig-red text-4xl mb-4 group-hover:scale-110 transition-transform duration-300"><i className="fas fa-bullhorn"></i></div>
                    <h3 className="text-xl font-bold mb-2 font-heading group-hover:text-zig-red transition-colors">Signalements</h3>
                    <p className="text-gray-600 mb-4">Signaler un incident, un problème de voirie ou de salubrité.</p>
                    <Link to="/contact" className="text-zig-red font-semibold hover:underline group-hover:translate-x-1 inline-block transition-transform">Nous contacter &rarr;</Link>
                </div>
            </div>
        </div>
      </section>

      {/* Latest News & Events Split */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                
                {/* News Column (2/3) */}
                <div className="lg:col-span-2">
                    <div className="flex justify-between items-end mb-8 border-b border-gray-200 pb-4">
                        <h2 className="text-3xl font-bold text-gray-900 font-heading">Actualités Communales</h2>
                        <Link to="/actualites" className="text-zig-green font-semibold hover:underline hover:text-green-800 transition-colors">Toutes les actus</Link>
                    </div>
                    
                    <div className="space-y-8">
                        {LATEST_NEWS.map(news => (
                            <Link key={news.id} to="/actualites" className="flex flex-col md:flex-row gap-6 group cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors duration-200">
                                <div className="w-full md:w-1/3 overflow-hidden rounded-lg shadow-sm bg-gray-100">
                                    <img 
                                        src={news.imageUrl} 
                                        alt={news.title} 
                                        onError={handleImageError}
                                        className="w-full h-48 object-cover group-hover:scale-110 transition duration-500 ease-in-out" 
                                    />
                                </div>
                                <div className="w-full md:w-2/3 flex flex-col justify-center">
                                    <span className="text-sm text-zig-green font-bold uppercase tracking-wide mb-1">{news.category} &bull; {news.date}</span>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-zig-green transition-colors duration-300">{news.title}</h3>
                                    <p className="text-gray-600 line-clamp-2">{news.excerpt}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Events Column (1/3) */}
                <div className="lg:col-span-1">
                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 hover:shadow-md transition-shadow duration-300">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6 font-heading border-l-4 border-zig-gold pl-3">Agenda</h2>
                        <div className="space-y-6">
                            {UPCOMING_EVENTS.map(event => (
                                <div key={event.id} className="relative pl-6 border-l border-gray-300 pb-2 hover:border-zig-green transition-colors duration-300 group">
                                    <div className="absolute -left-1.5 top-1 h-3 w-3 rounded-full bg-zig-gold border-2 border-white group-hover:scale-125 transition-transform duration-300"></div>
                                    <span className="text-xs font-bold text-gray-500 uppercase block mb-1 group-hover:text-zig-green transition-colors">{event.date}</span>
                                    <h4 className="text-lg font-bold text-gray-800 leading-tight mb-1">{event.title}</h4>
                                    <p className="text-sm text-gray-600 mb-1"><i className="fas fa-map-marker-alt text-gray-400 mr-1"></i> {event.location}</p>
                                    <p className="text-sm text-gray-500 italic">{event.description}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8 text-center">
                            <Link to="/contact" className="inline-block px-6 py-2 border border-gray-300 rounded-full text-sm font-semibold hover:bg-gray-200 hover:border-gray-400 transition-all duration-300 active:scale-95">Voir tout l'agenda</Link>
                        </div>
                    </div>
                    
                    {/* Newsletter / Push Info Box */}
                    <div className={`mt-8 p-6 rounded-xl text-center transform transition-all duration-300 shadow-lg ${isSubscribed ? 'bg-white border-2 border-zig-green text-zig-green' : 'bg-zig-green text-white hover:scale-[1.02]'}`}>
                        <i className={`fas ${isSubscribed ? 'fa-bell-slash' : 'fa-bell'} text-3xl mb-3 ${!isSubscribed && 'animate-bounce'}`}></i>
                        <h3 className="text-lg font-bold mb-2">
                            {isSubscribed ? 'Alertes activées' : 'Restez informé'}
                        </h3>
                        <p className={`text-sm mb-4 ${isSubscribed ? 'text-gray-600' : 'opacity-90'}`}>
                            {isSubscribed 
                                ? 'Vous recevez les actualités et alertes urgentes de la mairie.' 
                                : 'Recevez les communiqués officiels et alertes météo en temps réel.'}
                        </p>
                        <button 
                            onClick={handleSubscription}
                            className={`w-full font-bold py-2 rounded shadow transition-colors duration-300 active:scale-95 ${
                                isSubscribed 
                                ? 'bg-gray-200 text-gray-700 hover:bg-gray-300' 
                                : 'bg-zig-gold text-gray-900 hover:bg-yellow-400'
                            }`}
                        >
                            {isSubscribed ? 'Désactiver les notifications' : 'Activer les notifications'}
                        </button>
                    </div>
                </div>

            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;