import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-16">
      <div className="bg-zig-green text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-3xl md:text-5xl font-bold font-heading mb-4 animate-fade-in-up">Services Municipaux</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto animate-fade-in-up delay-100">Une administration proche de vous. Découvrez les domaines d'intervention de votre mairie.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
                <div 
                  key={service.id} 
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 ease-out transform hover:-translate-y-2 flex flex-col group animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                    <div className="p-8 flex-grow">
                        <div className="flex items-center justify-between mb-6">
                            <div className="w-14 h-14 bg-green-50 rounded-lg flex items-center justify-center text-zig-green text-2xl group-hover:bg-zig-green group-hover:text-white transition-colors duration-300">
                                <i className={`fas ${service.icon} transform group-hover:scale-110 transition-transform duration-300`}></i>
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-3 font-heading">{service.title}</h3>
                        <p className="text-gray-600 mb-6">{service.description}</p>
                        
                        <ul className="space-y-2">
                            {service.features.map((feature, idx) => (
                                <li key={idx} className="flex items-start text-sm text-gray-700">
                                    <i className="fas fa-check text-zig-gold mt-1 mr-2"></i>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="bg-gray-50 px-8 py-4 border-t border-gray-100 group-hover:bg-green-50 transition-colors duration-300">
                        <Link to="/contact" className="text-zig-green font-bold text-sm hover:text-green-800 transition-colors flex items-center group/link">
                            Contacter ce service 
                            <i className="fas fa-arrow-right ml-2 transform group-hover/link:translate-x-2 transition-transform duration-300"></i>
                        </Link>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Services;