import { NavItem, NewsItem, EventItem, ServiceItem, DocumentItem, TeamMember, Procedure } from './types';

export const NAVIGATION: NavItem[] = [
  { label: 'Accueil', path: '/' },
  { label: 'La Commune', path: '/commune' },
  { label: 'Services', path: '/services' },
  { label: 'Démarches', path: '/demarches' },
  { label: 'Actualités', path: '/actualites' },
  { label: 'Documents', path: '/documents' },
  { label: 'Contact', path: '/contact' },
];

export const LATEST_NEWS: NewsItem[] = [
  {
    id: 1,
    title: "Lancement du projet de pavage des rues de Boucotte",
    date: "14 Octobre 2023",
    category: "Urbanisme",
    excerpt: "La mairie engage de grands travaux pour améliorer la mobilité urbaine dans le quartier historique de Boucotte.",
    // Image travaux / route
    imageUrl: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Distribution de fournitures scolaires",
    date: "02 Octobre 2023",
    category: "Éducation",
    excerpt: "Le Maire a procédé à la remise symbolique de kits scolaires aux écoles élémentaires de la commune pour la rentrée.",
    // Image école / éducation
    imageUrl: "https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Campagne de nettoyage : Ziguinchor Ville Verte",
    date: "28 Septembre 2023",
    category: "Environnement",
    excerpt: "Mobilisation générale ce week-end pour l'opération de nettoiement des grandes artères de la ville.",
    // Image nature / nettoyage
    imageUrl: "https://images.unsplash.com/photo-1530221382-7e0e7a256956?q=80&w=800&auto=format&fit=crop"
  }
];

export const UPCOMING_EVENTS: EventItem[] = [
  {
    id: 1,
    title: "Conseil Municipal - Session Ordinaire",
    date: "15 Novembre 2023",
    location: "Hôtel de Ville",
    description: "Vote du budget participatif et délibérations sur les projets d'urbanisme."
  },
  {
    id: 2,
    title: "Festival Culturel de Casamance",
    date: "10-12 Décembre 2023",
    location: "Place de Gao",
    description: "Célébration des richesses culturelles, danses et artisanat local."
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'etat-civil',
    title: 'État Civil',
    icon: 'fa-id-card',
    description: 'Gestion des actes de naissance, mariage et décès.',
    features: ['Déclaration de naissance', 'Célébration de mariage', 'Déclaration de décès', 'Légalisation de documents']
  },
  {
    id: 'urbanisme',
    title: 'Urbanisme & Habitat',
    icon: 'fa-city',
    description: 'Autorisations de construire et gestion domaniale.',
    features: ['Permis de construire', 'Occupation du domaine public', 'Cadastre', 'Lotissements']
  },
  {
    id: 'sante',
    title: 'Santé & Hygiène',
    icon: 'fa-heart-pulse',
    description: 'Promotion de la santé publique et salubrité.',
    features: ['Postes de santé', 'Campagnes de vaccination', 'Désinsectisation', 'Contrôle sanitaire']
  },
  {
    id: 'education',
    title: 'Éducation',
    icon: 'fa-graduation-cap',
    description: 'Soutien aux écoles et infrastructures scolaires.',
    features: ['Inscriptions scolaires', 'Bourses communales', 'Réhabilitation de classes']
  },
  {
    id: 'action-sociale',
    title: 'Action Sociale',
    icon: 'fa-hands-holding-circle',
    description: 'Aide aux indigents et groupes vulnérables.',
    features: ['Aide alimentaire', 'Soutien aux associations féminines', 'Prise en charge médicale']
  },
  {
    id: 'jeunesse',
    title: 'Jeunesse & Sport',
    icon: 'fa-futbol',
    description: 'Encadrement des activités sportives et culturelles.',
    features: ['Subventions ASC', 'Terrains de proximité', 'Centres culturels']
  }
];

export const PROCEDURES: Procedure[] = [
  {
    title: "Extrait de naissance",
    description: "Document prouvant la filiation et l'état civil.",
    requirements: ["Numéro de registre", "Année de naissance", "Timbre fiscal de 200 FCFA"],
    cost: "200 FCFA",
    delay: "Immédiat"
  },
  {
    title: "Extrait de Décès",
    description: "Document officiel certifiant le décès d'une personne survenu dans la commune.",
    requirements: ["Certificat de genre de mort (délivré par médecin)", "CNI du défunt", "CNI du déclarant"],
    cost: "200 FCFA",
    delay: "Immédiat"
  },
  {
    title: "Certificat de Résidence",
    description: "Atteste que le citoyen réside dans la commune.",
    requirements: ["Carte d'identité nationale", "Quittance d'eau ou d'électricité", "Timbre fiscal"],
    cost: "500 FCFA",
    delay: "24 Heures"
  },
  {
    title: "Autorisation de construire",
    description: "Obligatoire avant tous travaux de construction.",
    requirements: ["Titre de propriété", "Plan de masse", "Plan de situation", "Devis descriptif"],
    cost: "Variable selon la surface",
    delay: "15 à 30 jours"
  },
  {
    title: "Légalisation de signature",
    description: "Certification de l'authenticité d'une signature.",
    requirements: ["Document original", "Présence physique du signataire", "Pièce d'identité"],
    cost: "200 FCFA / document",
    delay: "Immédiat"
  }
];

export const DOCUMENTS: DocumentItem[] = [
  { id: 1, title: "Procès Verbal Conseil Municipal - Oct 2023", type: "PDF", size: "2.4 MB", date: "20/10/2023" },
  { id: 2, title: "Budget Prévisionnel 2024", type: "PDF", size: "4.1 MB", date: "15/09/2023" },
  { id: 3, title: "Plan de Développement Communal (PDC)", type: "PDF", size: "12 MB", date: "10/01/2023" },
  { id: 4, title: "Formulaire demande de permis de construire", type: "PDF", size: "0.5 MB", date: "05/06/2023" },
];

export const TEAM: TeamMember[] = [
  { name: "M. le Maire", role: "Maire de Ziguinchor" },
  { name: "Aïssatou Diop", role: "1ère Adjointe" },
  { name: "Moussa Cissé", role: "Secrétaire Municipal" },
  { name: "Jean Gomis", role: "Chef Service Technique" },
];
