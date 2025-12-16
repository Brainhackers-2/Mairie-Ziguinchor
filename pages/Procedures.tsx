import React, { useState } from 'react';
import { PROCEDURES } from '../constants';
import { Procedure } from '../types';

const Procedures: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleProcedure = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="lg:text-center mb-12">
          <h2 className="text-base text-zig-green font-semibold tracking-wide uppercase">État Civil & Administration</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl font-heading">
            Vos Démarches Administratives
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
            Retrouvez ici toutes les informations nécessaires pour effectuer vos demandes de documents officiels.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sidebar Guide */}
            <div className="lg:col-span-1">
                <div className="bg-gray-50 rounded-lg p-6 sticky top-24 border border-gray-200 hover:shadow-md transition-shadow duration-300">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Besoin d'aide ?</h3>
                    <p className="text-sm text-gray-600 mb-4">
                        Nos agents d'accueil sont disponibles pour vous orienter.
                    </p>
                    <div className="flex items-center text-zig-green font-bold mb-2 group cursor-pointer">
                        <i className="fas fa-phone-alt mr-2 group-hover:rotate-12 transition-transform"></i> +221 33 991 12 34
                    </div>
                    <div className="text-xs text-gray-500 mb-6">Du Lundi au Vendredi, 8h-16h</div>
                    
                    <hr className="border-gray-200 my-4" />
                    
                    <h4 className="font-semibold text-gray-800 mb-2">Documents les plus demandés</h4>
                    <ul className="text-sm space-y-2 text-gray-600">
                        <li className="hover:text-zig-green hover:translate-x-1 transition-all duration-200 cursor-pointer"><i className="fas fa-file-alt mr-2 text-gray-400"></i>Acte de naissance</li>
                        <li className="hover:text-zig-green hover:translate-x-1 transition-all duration-200 cursor-pointer"><i className="fas fa-file-alt mr-2 text-gray-400"></i>Certificat de résidence</li>
                        <li className="hover:text-zig-green hover:translate-x-1 transition-all duration-200 cursor-pointer"><i className="fas fa-file-alt mr-2 text-gray-400"></i>Légalisation</li>
                    </ul>
                </div>
            </div>

            {/* Accordion List */}
            <div className="lg:col-span-2 space-y-4">
                {PROCEDURES.map((proc: Procedure, index: number) => (
                    <div key={index} className="border border-gray-200 rounded-lg overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md bg-white">
                        <button
                            onClick={() => toggleProcedure(index)}
                            className={`w-full flex justify-between items-center p-6 bg-white focus:outline-none hover:bg-gray-50 transition-colors duration-200 ${openIndex === index ? 'text-zig-green bg-gray-50' : 'text-gray-900'}`}
                        >
                            <span className="text-lg font-bold text-left">{proc.title}</span>
                            <span className="ml-6 flex-shrink-0 transition-transform duration-300 transform" style={{ transform: openIndex === index ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                {openIndex === index ? (
                                    <i className="fas fa-minus-circle text-xl"></i>
                                ) : (
                                    <i className="fas fa-plus-circle text-xl text-gray-400 hover:text-zig-green transition-colors"></i>
                                )}
                            </span>
                        </button>
                        
                        <div className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                            <div className="px-6 pb-6 bg-gray-50 border-t border-gray-100">
                                <p className="mt-4 text-gray-700 mb-6">{proc.description}</p>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <h4 className="font-bold text-sm text-gray-900 uppercase mb-2">Pièces à fournir</h4>
                                        <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                                            {proc.requirements.map((req, rIdx) => (
                                                <li key={rIdx} className="hover:text-gray-900 transition-colors">{req}</li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="space-y-3">
                                        <div>
                                            <h4 className="font-bold text-sm text-gray-900 uppercase mb-1">Coût</h4>
                                            <p className="text-sm text-zig-green font-bold">{proc.cost}</p>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-sm text-gray-900 uppercase mb-1">Délai de délivrance</h4>
                                            <p className="text-sm text-gray-800">{proc.delay}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Procedures;