import React, { useState } from 'react';

// Simulated Server-Side Validation Function
const mockSubmitToBackend = async (data: { fullName: string; email: string; subject: string; message: string }) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  const errors: { fullName?: string; email?: string; message?: string; subject?: string } = {};

  // Server-side validation (Double check)
  if (!data.fullName || data.fullName.trim() === '') {
    errors.fullName = "Le nom complet est obligatoire (Rejeté par le serveur).";
  }

  // Stricter Email Validation on server
  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!data.email || !emailRegex.test(data.email)) {
    errors.email = "Adresse email invalide (Rejeté par le serveur).";
  }

  // Subject Validation
  const ALLOWED_SUBJECTS = ['Renseignement général', 'État Civil', 'Urbanisme', 'Signalement voirie', 'Autre'];
  if (!ALLOWED_SUBJECTS.includes(data.subject)) {
      errors.subject = "Le sujet sélectionné est invalide.";
  }

  // Content validation
  if (!data.message || data.message.trim().length < 10) {
      errors.message = "Le message doit contenir au moins 10 caractères.";
  }
  
  if (data.message.length > 5000) {
      errors.message = "Le message est trop long (Max 5000 caractères).";
  }

  // Security Check (Anti-XSS simulation)
  const suspiciousPattern = /<script|javascript:|onload=|alert\(|on\w+=/i;
  if (suspiciousPattern.test(data.message) || suspiciousPattern.test(data.fullName) || suspiciousPattern.test(data.subject)) {
     throw new Error("Sécurité : Contenu suspect détecté. La requête a été bloquée.");
  }

  if (Object.keys(errors).length > 0) {
    throw { validationErrors: errors };
  }

  return { success: true };
};

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: 'Renseignement général',
    message: ''
  });

  const [errors, setErrors] = useState<{ fullName?: string; email?: string; message?: string; subject?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing again
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const validate = () => {
    const newErrors: { fullName?: string; email?: string; message?: string } = {};
    let isValid = true;

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Le nom complet est requis.";
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "L'adresse email est requise.";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Veuillez entrer une adresse email valide.";
      isValid = false;
    }

    if (!formData.message.trim()) {
        newErrors.message = "Le message est requis.";
        isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setSuccessMessage(null);
    
    // Frontend validation
    if (!validate()) {
        return;
    }

    setIsSubmitting(true);

    try {
      await mockSubmitToBackend(formData);
      
      setSuccessMessage(`Merci ${formData.fullName}, votre message a bien été envoyé au service concerné.`);
      
      // Reset form
      setFormData({
        fullName: '',
        email: '',
        subject: 'Renseignement général',
        message: ''
      });
      setErrors({});
    } catch (error: any) {
      if (error.validationErrors) {
        setErrors(error.validationErrors);
      } else {
        setServerError(error.message || "Une erreur technique est survenue. Veuillez réessayer.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-3xl font-extrabold text-gray-900 font-heading sm:text-4xl animate-fade-in-up">Contactez la Mairie</h1>
          <p className="mt-4 text-xl text-gray-500 animate-fade-in-up delay-100">Une question ? Une suggestion ? Nous sommes à votre écoute.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Contact Info */}
            <div className="bg-gray-50 p-8 rounded-xl h-full flex flex-col justify-between hover:shadow-lg transition-shadow duration-300">
                <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Nos Coordonnées</h3>
                    <div className="space-y-6">
                        <div className="flex items-start group">
                            <div className="flex-shrink-0">
                                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-zig-green text-white group-hover:scale-110 transition-transform duration-300">
                                    <i className="fas fa-map-marker-alt text-xl"></i>
                                </div>
                            </div>
                            <div className="ml-4">
                                <h4 className="text-lg font-medium text-gray-900">Adresse</h4>
                                <p className="mt-2 text-base text-gray-600">
                                    Hôtel de Ville de Ziguinchor<br />
                                    Avenue du Capitaine Javelier<br />
                                    BP 123, Ziguinchor, Sénégal
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start group">
                            <div className="flex-shrink-0">
                                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-zig-green text-white group-hover:scale-110 transition-transform duration-300">
                                    <i className="fas fa-phone-alt text-xl"></i>
                                </div>
                            </div>
                            <div className="ml-4">
                                <h4 className="text-lg font-medium text-gray-900">Téléphone</h4>
                                <a href="tel:+221339911234" className="mt-2 text-base text-gray-600 hover:text-zig-green block">+221 33 991 12 34</a>
                                <p className="text-sm text-gray-500">Lundi - Vendredi, 8h - 16h</p>
                            </div>
                        </div>

                        <div className="flex items-start group">
                            <div className="flex-shrink-0">
                                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-zig-green text-white group-hover:scale-110 transition-transform duration-300">
                                    <i className="fas fa-envelope text-xl"></i>
                                </div>
                            </div>
                            <div className="ml-4">
                                <h4 className="text-lg font-medium text-gray-900">Email</h4>
                                <a href="mailto:contact@mairieziguinchor.sn" className="mt-2 text-base text-gray-600 hover:text-zig-green block">contact@mairieziguinchor.sn</a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-200">
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Suivez-nous</h4>
                    <div className="flex space-x-6">
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-600 transition-colors duration-300 transform hover:scale-125"><i className="fab fa-facebook text-3xl"></i></a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 transform hover:scale-125"><i className="fab fa-twitter text-3xl"></i></a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-600 transition-colors duration-300 transform hover:scale-125"><i className="fab fa-instagram text-3xl"></i></a>
                    </div>
                </div>
            </div>

            {/* Form */}
            <div className="bg-white p-2">
                {serverError && (
                    <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded animate-fade-in">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <i className="fas fa-exclamation-circle text-red-500"></i>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm text-red-700 font-bold">Erreur Serveur</p>
                                <p className="text-sm text-red-600">{serverError}</p>
                            </div>
                        </div>
                    </div>
                )}
                
                {successMessage && (
                    <div className="mb-6 bg-green-50 border-l-4 border-green-500 p-4 rounded animate-fade-in">
                        <div className="flex">
                             <div className="flex-shrink-0">
                                <i className="fas fa-check-circle text-green-500"></i>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm text-green-700 font-bold">Succès</p>
                                <p className="text-sm text-green-600">{successMessage}</p>
                            </div>
                        </div>
                    </div>
                )}

                <form className="grid grid-cols-1 gap-y-6" onSubmit={handleSubmit} noValidate>
                    <div>
                        <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Nom complet <span className="text-red-500">*</span></label>
                        <input 
                            type="text" 
                            name="fullName" 
                            id="fullName" 
                            value={formData.fullName}
                            onChange={handleChange}
                            disabled={isSubmitting}
                            className={`mt-1 block w-full py-3 px-4 border ${errors.fullName ? 'border-red-500' : 'border-gray-300'} bg-white rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-zig-green focus:border-transparent transition-all duration-200 focus:shadow-md disabled:bg-gray-100 disabled:cursor-not-allowed`} 
                            placeholder="Votre nom" 
                        />
                        {errors.fullName && <p className="mt-1 text-sm text-red-600 animate-fade-in"><i className="fas fa-exclamation-circle mr-1"></i>{errors.fullName}</p>}
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email <span className="text-red-500">*</span></label>
                        <input 
                            type="email" 
                            name="email" 
                            id="email" 
                            value={formData.email}
                            onChange={handleChange}
                            disabled={isSubmitting}
                            className={`mt-1 block w-full py-3 px-4 border ${errors.email ? 'border-red-500' : 'border-gray-300'} bg-white rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-zig-green focus:border-transparent transition-all duration-200 focus:shadow-md disabled:bg-gray-100 disabled:cursor-not-allowed`} 
                            placeholder="votre@email.com" 
                        />
                        {errors.email && <p className="mt-1 text-sm text-red-600 animate-fade-in"><i className="fas fa-exclamation-circle mr-1"></i>{errors.email}</p>}
                    </div>
                    <div>
                        <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Sujet</label>
                        <select 
                            id="subject" 
                            name="subject" 
                            value={formData.subject}
                            onChange={handleChange}
                            disabled={isSubmitting}
                            className={`mt-1 block w-full py-3 px-4 border ${errors.subject ? 'border-red-500' : 'border-gray-300'} bg-white rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-zig-green focus:border-transparent transition-all duration-200 focus:shadow-md cursor-pointer disabled:bg-gray-100 disabled:cursor-not-allowed`}
                        >
                            <option>Renseignement général</option>
                            <option>État Civil</option>
                            <option>Urbanisme</option>
                            <option>Signalement voirie</option>
                            <option>Autre</option>
                        </select>
                        {errors.subject && <p className="mt-1 text-sm text-red-600 animate-fade-in"><i className="fas fa-exclamation-circle mr-1"></i>{errors.subject}</p>}
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message <span className="text-red-500">*</span></label>
                        <textarea 
                            id="message" 
                            name="message" 
                            rows={4} 
                            value={formData.message}
                            onChange={handleChange}
                            disabled={isSubmitting}
                            className={`mt-1 block w-full py-3 px-4 border ${errors.message ? 'border-red-500' : 'border-gray-300'} bg-white rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-zig-green focus:border-transparent transition-all duration-200 focus:shadow-md disabled:bg-gray-100 disabled:cursor-not-allowed`}
                            placeholder="Votre message..."
                        ></textarea>
                         {errors.message && <p className="mt-1 text-sm text-red-600 animate-fade-in"><i className="fas fa-exclamation-circle mr-1"></i>{errors.message}</p>}
                    </div>
                    <div>
                        <button 
                            type="submit" 
                            disabled={isSubmitting}
                            className="w-full inline-flex justify-center py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-zig-green hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zig-green transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                        >
                            {isSubmitting ? (
                                <span><i className="fas fa-circle-notch fa-spin mr-2"></i>Envoi en cours...</span>
                            ) : (
                                "Envoyer le message"
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;