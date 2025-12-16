import React, { useState, useEffect } from 'react';
import { useAuth, AgentConfig } from '../context/AuthContext';
import { useRequests } from '../context/RequestContext';
import { RequestStatus, Attachment, AdminRequest } from '../types';

interface ActionModalState {
    isOpen: boolean;
    requestId: string | null;
    actionType: 'approved' | 'rejected' | null;
}

type DateFilterType = 'all' | 'today' | 'week' | 'month' | 'year';

// --- Helper Formatter ---
const formatDateTime = (isoString?: string) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    return date.toLocaleString('fr-FR', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
    });
};

const DashboardAgent: React.FC = () => {
  const { user, agentConfig, updateAgentConfig } = useAuth();
  const { getPendingRequests, updateRequestStatus } = useRequests();
  const [filter, setFilter] = useState<'all' | 'pending'>('pending');
  const [dateFilter, setDateFilter] = useState<DateFilterType>('all');
  const [searchTerm, setSearchTerm] = useState(''); // État pour la barre de recherche
  
  // Modal State for Actions (Approve/Reject)
  const [modalState, setModalState] = useState<ActionModalState>({ isOpen: false, requestId: null, actionType: null });
  const [comment, setComment] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // Modal State for File Preview
  const [previewFile, setPreviewFile] = useState<Attachment | null>(null);

  // Modal State for Settings
  const [showSettings, setShowSettings] = useState(false);
  const [settingsForm, setSettingsForm] = useState<AgentConfig>(agentConfig);

  useEffect(() => {
      setSettingsForm(agentConfig);
  }, [agentConfig]);

  // Helper pour parser la date (DD/MM/YYYY)
  const parseDate = (dateStr: string) => {
      const parts = dateStr.split('/');
      if (parts.length === 3) {
          // day, month (0-indexed), year
          return new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
      }
      return new Date(); // fallback
  };

  const checkDateFilter = (reqDateStr: string, filterType: DateFilterType) => {
      if (filterType === 'all') return true;

      const reqDate = parseDate(reqDateStr);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (filterType === 'today') {
          return reqDate.getTime() === today.getTime();
      }

      if (filterType === 'week') {
          const oneWeekAgo = new Date(today);
          oneWeekAgo.setDate(today.getDate() - 7);
          return reqDate >= oneWeekAgo && reqDate <= new Date(); // approximation
      }

      if (filterType === 'month') {
          return reqDate.getMonth() === today.getMonth() && reqDate.getFullYear() === today.getFullYear();
      }

      if (filterType === 'year') {
          return reqDate.getFullYear() === today.getFullYear();
      }

      return true;
  };

  // Filtrage combiné : Status ET Date ET Recherche
  const requests = getPendingRequests().filter(r => {
      const matchesStatus = filter === 'all' || r.status === 'pending';
      const matchesDate = checkDateFilter(r.date, dateFilter);
      
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = 
        r.userName.toLowerCase().includes(searchLower) || 
        r.userId.toLowerCase().includes(searchLower) ||
        r.id.toLowerCase().includes(searchLower);
      
      return matchesStatus && matchesDate && matchesSearch;
  });

  const handleExportCSV = () => {
      // En-têtes CSV
      const headers = ["ID Requête", "ID Citoyen", "Nom Citoyen", "Type", "Date Création", "Statut", "Date Traitement"];
      
      // Lignes
      const rows = requests.map(r => [
          r.id,
          r.userId,
          r.userName,
          r.type,
          r.createdAt ? formatDateTime(r.createdAt) : r.date,
          r.status,
          r.processedAt ? formatDateTime(r.processedAt) : "N/A"
      ]);

      // Construction du contenu CSV
      const csvContent = "data:text/csv;charset=utf-8," 
          + headers.join(",") + "\n"
          + rows.map(e => e.join(",")).join("\n");

      // Création du lien et téléchargement
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `export_demandes_${new Date().toISOString().slice(0,10)}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  };

  const openActionModal = (id: string, action: 'approved' | 'rejected') => {
      setModalState({ isOpen: true, requestId: id, actionType: action });
      setComment(""); // Reset comment
  };

  const closeActionModal = () => {
      setModalState({ isOpen: false, requestId: null, actionType: null });
      setComment("");
  };

  const handleConfirmAction = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalState.requestId || !modalState.actionType) return;

    setIsProcessing(true);
    try {
        await updateRequestStatus(modalState.requestId, modalState.actionType, comment);
        closeActionModal();
    } catch (error) {
        alert("Une erreur est survenue lors du traitement.");
    } finally {
        setIsProcessing(false);
    }
  };

  const handleUpdateSettings = (e: React.FormEvent) => {
      e.preventDefault();
      if(!settingsForm.EMAIL || !settingsForm.PASSWORD || !settingsForm.OTP_CODE) {
          alert("Tous les champs sont requis.");
          return;
      }
      updateAgentConfig(settingsForm);
      alert("Paramètres de sécurité mis à jour avec succès.");
      setShowSettings(false);
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'approved': return <span className="px-2 py-1 text-xs font-bold rounded-full bg-green-100 text-green-800">Validé</span>;
      case 'rejected': return <span className="px-2 py-1 text-xs font-bold rounded-full bg-red-100 text-red-800">Refusé</span>;
      default: return <span className="px-2 py-1 text-xs font-bold rounded-full bg-yellow-100 text-yellow-800">En attente</span>;
    }
  };

  const downloadFile = (url: string, filename: string) => {
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
             <div>
                <h1 className="text-3xl font-bold text-gray-900 font-heading">Espace Agent Municipal</h1>
                <p className="text-gray-600">Connecté en tant que <span className="font-bold text-zig-green">{user?.name}</span> (Admin)</p>
            </div>
            
            <div className="flex gap-3">
                <button
                    onClick={() => setShowSettings(true)}
                    className="flex items-center px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700 transition-colors shadow-sm"
                >
                    <i className="fas fa-cog mr-2"></i> Paramètres
                </button>
            </div>
        </div>
        
        {/* BARRE D'OUTILS (Recherche, Filtres, Export) */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6 flex flex-col md:flex-row items-center gap-4">
             {/* Recherche */}
             <div className="flex-grow relative w-full md:w-auto">
                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                     <i className="fas fa-search text-gray-400"></i>
                 </div>
                 <input
                     type="text"
                     className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-zig-green focus:border-zig-green sm:text-sm"
                     placeholder="ID, Nom du citoyen..."
                     value={searchTerm}
                     onChange={(e) => setSearchTerm(e.target.value)}
                 />
                 {searchTerm && (
                     <button 
                        onClick={() => setSearchTerm('')}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                     >
                         <i className="fas fa-times"></i>
                     </button>
                 )}
             </div>

             {/* Filtres Date */}
             <div className="flex items-center gap-2 w-full md:w-auto">
                 <span className="text-sm text-gray-500 whitespace-nowrap"><i className="far fa-calendar-alt mr-1"></i>Période:</span>
                 <select 
                    value={dateFilter} 
                    onChange={(e) => setDateFilter(e.target.value as DateFilterType)}
                    className="block w-full pl-3 pr-8 py-2 text-base border-gray-300 focus:outline-none focus:ring-zig-green focus:border-zig-green sm:text-sm rounded-md"
                 >
                     <option value="all">Tout</option>
                     <option value="today">Aujourd'hui</option>
                     <option value="week">Cette semaine</option>
                     <option value="month">Ce mois</option>
                     <option value="year">Cette année</option>
                 </select>
             </div>

             {/* Filtres Statut */}
             <div className="flex bg-gray-100 p-1 rounded-lg">
                <button 
                    onClick={() => setFilter('pending')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${filter === 'pending' ? 'bg-white text-zig-green shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                >
                    À Traiter
                </button>
                <button 
                    onClick={() => setFilter('all')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${filter === 'all' ? 'bg-white text-zig-green shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                >
                    Tout
                </button>
             </div>

             {/* Export Button */}
             <button 
                onClick={handleExportCSV}
                className="w-full md:w-auto flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
                title="Exporter en CSV"
             >
                 <i className="fas fa-file-csv mr-2 text-green-600"></i> Exporter
             </button>
        </div>

        <div className="bg-white shadow rounded-lg overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Identité Citoyen</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Détails Demande</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {requests.length === 0 ? (
                        <tr>
                            <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                                <div className="flex flex-col items-center">
                                    <i className="fas fa-search text-5xl text-gray-200 mb-4"></i>
                                    <p className="text-lg font-medium">Aucun dossier trouvé.</p>
                                    {(searchTerm || dateFilter !== 'all') && <p className="text-sm">Essayez de modifier vos filtres de recherche.</p>}
                                </div>
                            </td>
                        </tr>
                    ) : (
                        requests.map(req => (
                            <tr key={req.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap align-top w-1/5">
                                    <div className="flex items-center">
                                        <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold uppercase">
                                            {req.userName.charAt(0)}
                                        </div>
                                        <div className="ml-4">
                                            <div className="text-sm font-bold text-gray-900">{req.userName}</div>
                                            {/* MISE EN AVANT DE L'ID */}
                                            <div className="text-xs font-mono font-bold text-zig-green bg-green-50 px-1.5 py-0.5 rounded inline-block mt-1">
                                                ID: {req.userId}
                                            </div>
                                            {/* Date de création affichée ici */}
                                            <div className="text-xs text-gray-500 mt-1">
                                                Reçu le : {req.createdAt ? formatDateTime(req.createdAt) : req.date}
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                
                                <td className="px-6 py-4 align-top w-2/5">
                                    <div className="text-sm text-zig-green uppercase font-bold mb-2 flex items-center gap-2">
                                        {req.type.replace('_', ' ')}
                                        {req.type === 'construction' && <i className="fas fa-hard-hat text-orange-400"></i>}
                                        {req.type === 'naissance' && <i className="fas fa-baby text-blue-400"></i>}
                                        {req.type === 'deces' && <i className="fas fa-ribbon text-gray-600"></i>}
                                    </div>
                                    
                                    {/* Form Data Display */}
                                    <div className="bg-gray-50 p-3 rounded-md text-sm border border-gray-100 mb-2">
                                        {Object.entries(req.data).map(([key, value]) => (
                                            <div key={key} className="flex flex-col sm:flex-row mb-1 border-b border-gray-100 last:border-0 pb-1 last:pb-0">
                                                <span className="font-semibold text-gray-600 sm:w-1/2 text-xs uppercase tracking-wide">{key}:</span>
                                                <span className="text-gray-900 sm:w-1/2">{value}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Attachments Display */}
                                    {req.attachments && req.attachments.length > 0 && (
                                        <div className="mt-2">
                                            <p className="text-xs font-bold text-gray-500 mb-1"><i className="fas fa-paperclip mr-1"></i> Pièces jointes ({req.attachments.length})</p>
                                            <div className="flex flex-wrap gap-2">
                                                {req.attachments.map((file, idx) => (
                                                    <button 
                                                        key={idx}
                                                        onClick={() => setPreviewFile(file)}
                                                        className="flex items-center text-xs bg-white border border-gray-300 rounded px-2 py-1 hover:bg-zig-green hover:border-zig-green hover:text-white transition-colors shadow-sm group"
                                                        title="Voir le document"
                                                    >
                                                        <i className={`fas ${file.type.includes('image') ? 'fa-image' : 'fa-file-pdf'} mr-2`}></i>
                                                        <span className="truncate max-w-[100px]">{file.name}</span>
                                                        <i className="fas fa-eye ml-2 opacity-0 group-hover:opacity-100 transition-opacity"></i>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </td>

                                <td className="px-6 py-4 whitespace-nowrap align-top w-1/5">
                                    {getStatusBadge(req.status)}
                                    {req.adminComment && (
                                        <div className="mt-2 text-xs text-gray-600 bg-yellow-50 p-2 rounded border border-yellow-100 italic">
                                            <i className="fas fa-quote-left mr-1 text-gray-400"></i> {req.adminComment}
                                        </div>
                                    )}
                                    {req.processedAt && (
                                        <div className="mt-2 text-[10px] text-gray-400 italic">
                                            Traité le {formatDateTime(req.processedAt)}
                                        </div>
                                    )}
                                </td>
                                
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium align-top w-1/5">
                                    {req.status === 'pending' ? (
                                        <div className="flex flex-col gap-2 items-end">
                                            <button 
                                                onClick={() => openActionModal(req.id, 'approved')}
                                                className="w-28 justify-center text-white bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded text-xs transition-all shadow-sm flex items-center transform hover:scale-105"
                                            >
                                                <i className="fas fa-check mr-2"></i> Valider
                                            </button>
                                            <button 
                                                onClick={() => openActionModal(req.id, 'rejected')}
                                                className="w-28 justify-center text-white bg-red-600 hover:bg-red-700 px-3 py-1.5 rounded text-xs transition-all shadow-sm flex items-center transform hover:scale-105"
                                            >
                                                <i className="fas fa-times mr-2"></i> Refuser
                                            </button>
                                        </div>
                                    ) : (
                                        <span className="text-gray-400 italic text-xs border border-gray-200 rounded px-2 py-1">Dossier clôturé</span>
                                    )}
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>

        {/* --- SETTINGS MODAL --- */}
        {showSettings && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-60 backdrop-blur-sm animate-fade-in">
                <div className="bg-white rounded-lg shadow-xl max-w-lg w-full animate-fade-in-up overflow-hidden">
                    <div className="px-6 py-4 bg-gray-800 text-white flex justify-between items-center">
                        <h3 className="text-lg font-bold flex items-center">
                            <i className="fas fa-shield-alt mr-2"></i> Configuration Accès Agent
                        </h3>
                        <button onClick={() => setShowSettings(false)} className="text-white hover:text-gray-300 transition-colors">
                            <i className="fas fa-times"></i>
                        </button>
                    </div>
                    <form onSubmit={handleUpdateSettings} className="p-6 space-y-4">
                         <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 text-sm text-yellow-800 mb-4">
                             Attention : La modification de ces paramètres affectera immédiatement votre prochaine connexion.
                         </div>
                         
                         <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">Nom affiché</label>
                             <input 
                                type="text" 
                                value={settingsForm.NAME} 
                                onChange={(e) => setSettingsForm({...settingsForm, NAME: e.target.value})}
                                className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-zig-green focus:border-zig-green"
                             />
                         </div>
                         <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">Email de connexion</label>
                             <input 
                                type="email" 
                                value={settingsForm.EMAIL} 
                                onChange={(e) => setSettingsForm({...settingsForm, EMAIL: e.target.value})}
                                className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-zig-green focus:border-zig-green"
                             />
                         </div>
                         <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">Nouveau Mot de passe</label>
                             <input 
                                type="text" 
                                value={settingsForm.PASSWORD} 
                                onChange={(e) => setSettingsForm({...settingsForm, PASSWORD: e.target.value})}
                                className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-zig-green focus:border-zig-green font-mono"
                             />
                         </div>
                         <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">Code OTP (Double Authentification)</label>
                             <input 
                                type="text" 
                                value={settingsForm.OTP_CODE} 
                                onChange={(e) => setSettingsForm({...settingsForm, OTP_CODE: e.target.value})}
                                className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-zig-green focus:border-zig-green font-mono tracking-widest"
                                maxLength={6}
                             />
                         </div>

                         <div className="flex justify-end pt-4 gap-3">
                             <button type="button" onClick={() => setShowSettings(false)} className="px-4 py-2 text-gray-600 bg-gray-100 rounded hover:bg-gray-200">Annuler</button>
                             <button type="submit" className="px-4 py-2 text-white bg-zig-green rounded hover:bg-green-800 shadow">Enregistrer</button>
                         </div>
                    </form>
                </div>
            </div>
        )}

        {/* Action Confirmation Modal */}
        {modalState.isOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm animate-fade-in">
                <div className="bg-white rounded-lg shadow-xl max-w-md w-full animate-fade-in-up overflow-hidden">
                    <div className={`px-6 py-4 flex justify-between items-center ${modalState.actionType === 'approved' ? 'bg-green-600' : 'bg-red-600'} text-white`}>
                        <h3 className="text-lg font-bold flex items-center">
                            <i className={`fas ${modalState.actionType === 'approved' ? 'fa-check-circle' : 'fa-times-circle'} mr-2`}></i>
                            {modalState.actionType === 'approved' ? "Valider le dossier" : "Refuser le dossier"}
                        </h3>
                        <button onClick={closeActionModal} className="text-white hover:text-gray-200 transition-colors">
                            <i className="fas fa-times"></i>
                        </button>
                    </div>
                    
                    <form onSubmit={handleConfirmAction} className="p-6">
                        <p className="text-gray-600 mb-4 text-sm">
                            {modalState.actionType === 'approved' 
                                ? "Vous êtes sur le point de valider ce dossier. Un message de confirmation sera envoyé au citoyen." 
                                : "Vous êtes sur le point de rejeter ce dossier. Veuillez indiquer le motif du refus."}
                        </p>

                        <div className="mb-4">
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                {modalState.actionType === 'approved' ? "Commentaire (Optionnel)" : "Motif du refus (Requis)"}
                            </label>
                            <textarea
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                required={modalState.actionType === 'rejected'}
                                className="w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-2 focus:ring-zig-green focus:border-transparent outline-none transition-all"
                                rows={3}
                                placeholder={modalState.actionType === 'approved' ? "Ex: Dossier complet, prêt pour signature." : "Ex: Pièce d'identité illisible..."}
                                autoFocus
                            ></textarea>
                        </div>

                        <div className="flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={closeActionModal}
                                disabled={isProcessing}
                                className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md font-medium transition-colors"
                            >
                                Annuler
                            </button>
                            <button
                                type="submit"
                                disabled={isProcessing || (modalState.actionType === 'rejected' && !comment.trim())}
                                className={`px-4 py-2 text-white rounded-md font-bold shadow-md transition-all flex items-center ${
                                    modalState.actionType === 'approved' 
                                    ? 'bg-green-600 hover:bg-green-700' 
                                    : 'bg-red-600 hover:bg-red-700'
                                } disabled:opacity-50 disabled:cursor-not-allowed`}
                            >
                                {isProcessing ? (
                                    <><i className="fas fa-circle-notch fa-spin mr-2"></i> Traitement...</>
                                ) : (
                                    "Confirmer"
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        )}

        {/* File Preview Modal (Lightbox) */}
        {previewFile && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black bg-opacity-90 backdrop-blur-md animate-fade-in" onClick={() => setPreviewFile(null)}>
                <div className="relative w-full max-w-5xl flex flex-col items-center h-[90vh]" onClick={e => e.stopPropagation()}>
                    {/* Header */}
                    <div className="w-full flex justify-between items-center mb-4 text-white">
                        <h3 className="text-lg font-bold truncate pr-4">{previewFile.name}</h3>
                        <div className="flex items-center gap-4">
                            <button 
                                onClick={() => downloadFile(previewFile.url, previewFile.name)}
                                className="flex items-center bg-white/20 hover:bg-white/30 px-4 py-2 rounded text-sm transition-colors"
                            >
                                <i className="fas fa-download mr-2"></i> Télécharger
                            </button>
                            <button onClick={() => setPreviewFile(null)} className="text-white hover:text-gray-300 text-3xl">
                                <i className="fas fa-times"></i>
                            </button>
                        </div>
                    </div>

                    {/* Content Container */}
                    <div className="bg-white rounded-lg shadow-2xl w-full flex-1 overflow-hidden flex items-center justify-center relative">
                        {previewFile.type.includes('image') ? (
                            <img 
                                src={previewFile.url} 
                                alt={previewFile.name} 
                                className="max-h-full max-w-full object-contain"
                            />
                        ) : (
                            <embed 
                                src={previewFile.url} 
                                type={previewFile.type} 
                                width="100%" 
                                height="100%"
                                className="w-full h-full"
                            />
                        )}
                    </div>
                </div>
            </div>
        )}

      </div>
    </div>
  );
};

export default DashboardAgent;