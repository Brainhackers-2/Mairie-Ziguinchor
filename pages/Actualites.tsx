import React from 'react';
import { Link } from 'react-router-dom';
import { LATEST_NEWS, UPCOMING_EVENTS } from '../constants';

const Actualites: React.FC = () => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
      e.currentTarget.src = "https://images.unsplash.com/photo-1596464716127-f9a86b5b3b4f?auto=format&fit=crop&w=800&q=80";
      e.currentTarget.onerror = null;
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8 font-heading">Actualités & Événements</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {LATEST_NEWS.map(news => (
                    <div key={news.id} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
                        <img 
                            src={news.imageUrl} 
                            alt={news.title} 
                            onError={handleImageError}
                            className="w-full h-48 object-cover" 
                        />
                        <div className="p-6 flex-grow">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-bold text-zig-gold uppercase">{news.category}</span>
                                <span className="text-xs text-gray-500">{news.date}</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{news.title}</h3>
                            <p className="text-gray-600 text-sm">{news.excerpt}</p>
                        </div>
                        <div className="bg-gray-50 px-6 py-4 border-t border-gray-100">
                            <Link to="/contact" className="text-zig-green font-semibold text-sm hover:underline">
                                Plus d'informations
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mt-16 mb-8 font-heading">Agenda à venir</h2>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="divide-y divide-gray-200">
                    {UPCOMING_EVENTS.map(event => (
                        <div key={event.id} className="p-6 flex flex-col md:flex-row md:items-center">
                            <div className="md:w-1/4 mb-4 md:mb-0">
                                <div className="inline-block bg-green-50 rounded-lg px-4 py-2 text-center border border-green-100">
                                    <span className="block text-zig-green font-bold text-lg">{event.date.split(' ')[0]}</span>
                                    <span className="block text-gray-500 text-xs uppercase">{event.date.split(' ').slice(1).join(' ')}</span>
                                </div>
                            </div>
                            <div className="md:w-3/4">
                                <h3 className="text-lg font-bold text-gray-900">{event.title}</h3>
                                <p className="text-gray-600 text-sm mt-1"><i className="fas fa-map-marker-alt text-gray-400 mr-1"></i> {event.location}</p>
                                <p className="text-gray-500 mt-2 text-sm">{event.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
  );
};

export default Actualites;