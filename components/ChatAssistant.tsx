import React, { useState, useRef, useEffect } from 'react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const SUGGESTIONS = [
  { label: "🕒 Horaires d'ouverture", value: "Quels sont les horaires ?" },
  { label: "📍 Localisation Mairie", value: "Où se trouve la mairie ?" },
  { label: "📜 Acte de naissance", value: "Comment avoir un acte de naissance ?" },
  { label: "📞 Nous contacter", value: "Donnez-moi les contacts" },
];

const ChatAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: 1, 
      text: "Bonjour ! 👋 Je suis l'assistant virtuel de la Mairie de Ziguinchor. Comment puis-je vous aider aujourd'hui ?", 
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen, isTyping]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const getBotResponse = (text: string): string => {
    const lowerText = text.toLowerCase();

    if (lowerText.match(/bonjour|salut|coucou|hello/)) {
      return "Bonjour citoyen ! 👋 Heureux de vous voir sur notre plateforme numérique.";
    }
    if (lowerText.match(/horaire|heure|ouverture|fermeture|quand/)) {
      return "Nos services sont ouverts :\n• Lundi au Jeudi : 08h00 - 16h00\n• Vendredi : 08h00 - 13h30\nFermé le week-end.";
    }
    if (lowerText.match(/maire|qui est le maire/)) {
      return "Le Maire dirige le conseil municipal. Vous pouvez consulter sa présentation détaillée dans la rubrique 'La Commune' du site.";
    }
    if (lowerText.match(/acte|naissance|mariage|décès|état civil|papier/)) {
      return "Pour les actes d'état civil, rendez-vous dans la section 'Démarches' de ce site pour voir les pièces à fournir, ou présentez-vous au guichet de l'État Civil.";
    }
    if (lowerText.match(/adresse|localisation|où|situer/)) {
      return "L'Hôtel de Ville est situé Avenue du Capitaine Javelier, BP 123, Ziguinchor, Sénégal. 📍";
    }
    if (lowerText.match(/contact|téléphone|email|mail|appeler/)) {
      return "📞 Tél : +221 33 991 12 34\n📧 Email : contact@mairieziguinchor.sn";
    }
    if (lowerText.match(/merci/)) {
      return "Je vous en prie ! N'hésitez pas si vous avez d'autres questions. Excellente journée à Ziguinchor ! ☀️";
    }

    return "Je ne suis pas sûr de comprendre. 🤔 Je suis un assistant en apprentissage. Essayez les boutons de suggestion ci-dessous ou utilisez le formulaire de contact.";
  };

  const processMessage = (text: string) => {
    const userMsg: Message = { id: Date.now(), text: text, sender: 'user', timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    // Simulate network latency/thinking
    setTimeout(() => {
      const botResponse = getBotResponse(text);
      const botMsg: Message = { id: Date.now() + 1, text: botResponse, sender: 'bot', timestamp: new Date() };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    processMessage(inputValue);
    setInputValue("");
  };

  const handleSuggestionClick = (value: string) => {
    processMessage(value);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end pointer-events-none font-sans">
      
      {/* Chat Window */}
      <div 
        className={`
          pointer-events-auto bg-white w-[90vw] sm:w-[380px] rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 ease-in-out transform origin-bottom-right mb-4 border border-gray-100 flex flex-col
          ${isOpen ? 'scale-100 opacity-100 translate-y-0 h-[550px] max-h-[80vh]' : 'scale-75 opacity-0 translate-y-10 h-0 pointer-events-none'}
        `}
      >
        {/* Header with Gradient */}
        <div className="bg-gradient-to-r from-zig-green to-emerald-800 p-4 flex justify-between items-center text-white shadow-md shrink-0">
          <div className="flex items-center gap-3">
             <div className="relative">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white border border-white/30 shadow-inner">
                    <i className="fas fa-robot text-lg"></i>
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 border-2 border-green-800 rounded-full animate-pulse"></span>
             </div>
             <div>
                <h3 className="font-bold font-heading text-sm tracking-wide">Mairie de Ziguinchor</h3>
                <p className="text-[10px] text-green-100 font-medium bg-green-700/50 px-2 py-0.5 rounded-full inline-block">Assistant Virtuel</p>
             </div>
          </div>
          <button 
            onClick={toggleChat} 
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}>
              {msg.sender === 'bot' && (
                 <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 mr-2 self-end mb-1 shadow-sm">
                    <i className="fas fa-robot text-xs"></i>
                 </div>
              )}
              
              <div className="flex flex-col max-w-[75%]">
                  <div 
                    className={`
                      p-3 rounded-2xl text-sm shadow-sm whitespace-pre-wrap
                      ${msg.sender === 'user' 
                        ? 'bg-zig-green text-white rounded-br-none' 
                        : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none'}
                    `}
                  >
                    {msg.text}
                  </div>
                  <span className={`text-[10px] text-gray-400 mt-1 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                      {formatTime(msg.timestamp)}
                  </span>
              </div>
            </div>
          ))}
          
          {isTyping && (
             <div className="flex justify-start animate-fade-in">
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 mr-2 self-end mb-1">
                    <i className="fas fa-robot text-xs"></i>
                 </div>
                <div className="bg-white border border-gray-100 p-3 rounded-2xl rounded-bl-none flex space-x-1 items-center shadow-sm h-10 w-16 justify-center">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions & Input Area */}
        <div className="bg-white border-t border-gray-100 shrink-0">
            {/* Quick Suggestions (Visible only if not typing and last msg is bot) */}
            {!isTyping && messages[messages.length - 1]?.sender === 'bot' && (
                <div className="px-4 py-2 flex gap-2 overflow-x-auto scrollbar-hide bg-gray-50/50">
                    {SUGGESTIONS.map((sug, idx) => (
                        <button
                            key={idx}
                            onClick={() => handleSuggestionClick(sug.value)}
                            className="whitespace-nowrap px-3 py-1.5 bg-white border border-zig-green/30 text-zig-green text-xs font-semibold rounded-full hover:bg-zig-green hover:text-white transition-all shadow-sm active:scale-95 flex-shrink-0"
                        >
                            {sug.label}
                        </button>
                    ))}
                </div>
            )}

            <form onSubmit={handleSendMessage} className="p-3 flex gap-2 items-end">
                <div className="relative flex-1">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Posez votre question..."
                        className="w-full bg-gray-100 border-0 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-zig-green/50 focus:bg-white transition-all pr-10"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">
                        <i className="fas fa-keyboard"></i>
                    </div>
                </div>
                <button 
                    type="submit" 
                    disabled={!inputValue.trim()}
                    className={`
                        w-11 h-11 rounded-full flex items-center justify-center text-white shadow-md transition-all duration-300 transform
                        ${inputValue.trim() ? 'bg-zig-green hover:bg-green-700 hover:scale-110 rotate-0' : 'bg-gray-300 cursor-not-allowed rotate-45'}
                    `}
                >
                    <i className="fas fa-paper-plane text-sm"></i>
                </button>
            </form>
        </div>
      </div>

      {/* Floating Launcher Button */}
      <button
        onClick={toggleChat}
        className={`
          pointer-events-auto w-16 h-16 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex items-center justify-center text-white text-2xl transition-all duration-500 transform hover:scale-105 active:scale-95 group relative border-4 border-white
          ${isOpen ? 'bg-gray-700 rotate-180' : 'bg-zig-gold hover:bg-yellow-400 rotate-0'}
        `}
        aria-label="Ouvrir l'assistant"
      >
        <i className={`fas ${isOpen ? 'fa-times' : 'fa-comment-dots'} transition-all duration-300 text-gray-900`}></i>
        
        {/* Pulsing rings when closed */}
        {!isOpen && (
            <>
                <span className="absolute inline-flex h-full w-full rounded-full bg-zig-gold opacity-75 animate-ping"></span>
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 border-2 border-white rounded-full flex items-center justify-center">
                    <span className="text-[10px] font-bold text-white">1</span>
                </span>
            </>
        )}
      </button>
      
      {/* Tooltip CTA (only when closed) */}
      {!isOpen && (
          <div className="absolute bottom-20 right-2 bg-white px-4 py-2 rounded-xl shadow-xl text-sm font-bold text-gray-800 whitespace-nowrap animate-bounce origin-bottom-right mb-2 hidden md:block border border-gray-100 z-50">
             Besoin d'un renseignement ? 👋
             <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white transform rotate-45 border-b border-r border-gray-100"></div>
          </div>
      )}
    </div>
  );
};

export default ChatAssistant;