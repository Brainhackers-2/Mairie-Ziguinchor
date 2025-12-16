import React from 'react';
import { DOCUMENTS } from '../constants';
import { jsPDF } from "jspdf";
import { DocumentItem } from '../types';

const Documents: React.FC = () => {
  
  const handleDownload = (e: React.MouseEvent, doc: DocumentItem) => {
    e.preventDefault();
    
    // Création d'un document PDF simulé
    const pdf = new jsPDF();
    
    // En-tête (Logo simulé + Texte)
    pdf.setFillColor(0, 106, 78); // zig-green
    pdf.rect(0, 0, 210, 30, 'F');
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(18);
    pdf.setFont("helvetica", "bold");
    pdf.text("COMMUNE DE ZIGUINCHOR", 105, 18, { align: "center" });
    
    // Corps du document
    pdf.setTextColor(0, 0, 0);
    pdf.setFontSize(12);
    pdf.setFont("helvetica", "normal");
    pdf.text(`Document : ${doc.title}`, 20, 50);
    pdf.text(`Date de publication : ${doc.date}`, 20, 60);
    pdf.text(`Type : ${doc.type}`, 20, 70);
    
    pdf.setFontSize(10);
    pdf.setTextColor(100, 100, 100);
    pdf.text("Ceci est un document officiel numérique généré par le portail de la mairie.", 20, 90);
    pdf.text("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor", 20, 100);
    pdf.text("incididunt ut labore et dolore magna aliqua.", 20, 105);

    // Pied de page
    pdf.setDrawColor(200, 200, 200);
    pdf.line(20, 270, 190, 270);
    pdf.setFontSize(8);
    pdf.text("Mairie de Ziguinchor - Avenue du Capitaine Javelier - BP 123", 105, 280, { align: "center" });

    // Sauvegarde et téléchargement
    pdf.save(`${doc.title.replace(/ /g, "_")}.pdf`);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-8 font-heading">Documents Publics</h1>
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <ul className="divide-y divide-gray-200">
                    {DOCUMENTS.map((doc) => (
                        <li key={doc.id}>
                            <a href="#" onClick={(e) => handleDownload(e, doc)} className="block hover:bg-green-50 transition-all duration-200 ease-in-out border-l-4 border-transparent hover:border-zig-green hover:pl-1">
                                <div className="px-4 py-4 sm:px-6 flex items-center justify-between group">
                                    <div className="flex items-center truncate">
                                        <div className="flex-shrink-0 h-10 w-10 rounded bg-red-100 text-red-600 flex items-center justify-center group-hover:bg-red-200 group-hover:scale-110 transition-all duration-200">
                                            <i className="fas fa-file-pdf text-xl"></i>
                                        </div>
                                        <div className="ml-4 truncate">
                                            <div className="text-sm font-medium text-zig-green truncate group-hover:text-green-800 transition-colors">{doc.title}</div>
                                            <div className="text-xs text-gray-500">Ajouté le {doc.date}</div>
                                        </div>
                                    </div>
                                    <div className="ml-2 flex-shrink-0 flex flex-col items-end">
                                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800 group-hover:bg-green-200 transition-colors">
                                            {doc.type}
                                        </span>
                                        <span className="text-xs text-gray-400 mt-1">{doc.size}</span>
                                        <span className="text-[10px] text-zig-green mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <i className="fas fa-download mr-1"></i> Télécharger
                                        </span>
                                    </div>
                                </div>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </div>
  );
};

export default Documents;