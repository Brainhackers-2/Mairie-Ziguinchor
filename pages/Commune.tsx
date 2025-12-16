import React from 'react';
import { TEAM } from '../constants';

const Commune: React.FC = () => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
      e.currentTarget.src = "https://images.unsplash.com/photo-1596464716127-f9a86b5b3b4f?auto=format&fit=crop&w=800&q=80";
      e.currentTarget.onerror = null;
  };

  const handleAvatarError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
      e.currentTarget.src = "https://ui-avatars.com/api/?background=random&color=fff&name=Member";
      e.currentTarget.onerror = null;
  };

  return (
    <div className="bg-gray-50 pb-16">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900 font-heading">La Commune</h1>
            <p className="mt-2 text-lg text-gray-600">Découvrez l'histoire, le patrimoine et l'équipe municipale de Ziguinchor.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-16">
        
        {/* Presentation & History */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
                <h2 className="text-2xl font-bold text-zig-green mb-4 font-heading">Histoire & Patrimoine</h2>
                <div className="prose text-gray-700">
                    <p className="mb-4">
                        Située au sud-ouest du Sénégal, au bord du fleuve Casamance, Ziguinchor est le chef-lieu de la région administrative du même nom. Carrefour commercial et culturel historique, la ville joue un rôle central dans l'économie du sud du pays.
                    </p>
                    <p className="mb-4">
                        Fondée au XVIIe siècle, Ziguinchor a su préserver un patrimoine architectural colonial tout en se modernisant. Sa position géographique en fait une zone de transit stratégique et un pôle touristique majeur grâce à sa végétation luxuriante et son climat agréable.
                    </p>
                    <p>
                        Aujourd'hui, la commune s'oriente vers le développement durable, l'amélioration des infrastructures urbaines et la valorisation de son capital culturel unique.
                    </p>
                </div>
            </div>
            <div className="relative h-80 rounded-xl overflow-hidden shadow-xl group">
                {/* Image spécifique Fleuve/Casamance */}
                <img 
                    src="https://images.unsplash.com/photo-1544256620-e41b7dd2c93d?q=80&w=800&auto=format&fit=crop" 
                    alt="Ziguinchor Historique" 
                    onError={handleImageError}
                    className="w-full h-full object-cover" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                    <span className="text-white font-bold text-lg">Le Fleuve Casamance, artère vitale de la région</span>
                </div>
            </div>
        </section>

        {/* Le Maire */}
        <section className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="flex flex-col md:flex-row">
                <div className="md:w-1/3 bg-gray-200">
                    {/* Portrait plus formel */}
                    <img 
                        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop" 
                        alt="Le Maire" 
                        onError={handleImageError}
                        className="w-full h-full object-cover object-top" 
                    />
                </div>
                <div className="md:w-2/3 p-8 md:p-12 flex flex-col justify-center">
                    <span className="text-zig-gold font-bold uppercase tracking-wider mb-2">Le mot du Maire</span>
                    <h2 className="text-3xl font-bold text-gray-900 mb-6 font-heading">Engagement et Transparence</h2>
                    <blockquote className="text-xl text-gray-600 italic border-l-4 border-zig-green pl-4 mb-6">
                        "Notre mission est de bâtir une commune solidaire, dynamique et résiliente. Ensemble, faisons de Ziguinchor un modèle de développement participatif où chaque citoyen est acteur du changement."
                    </blockquote>
                    <p className="font-bold text-gray-900">M. le Maire de Ziguinchor</p>
                </div>
            </div>
        </section>

        {/* Governance / Organigramme */}
        <section>
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 font-heading">Gouvernance Municipale</h2>
                <p className="mt-2 text-gray-600">L'équipe au service de la population.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {TEAM.map((member, idx) => (
                    <div key={idx} className="bg-white rounded-lg shadow-md p-6 text-center border-t-4 border-transparent hover:border-zig-green transition">
                        <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 overflow-hidden">
                             {/* Placeholder avatar avec ID fixe pour constance */}
                             <img 
                                src={`https://images.unsplash.com/photo-${1500000000000 + idx * 500}?auto=format&fit=crop&w=100&h=100`} 
                                alt={member.name} 
                                onError={handleAvatarError}
                                className="w-full h-full object-cover" 
                             />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                        <p className="text-sm text-zig-green font-medium">{member.role}</p>
                    </div>
                ))}
            </div>
        </section>
      </div>
    </div>
  );
};

export default Commune;