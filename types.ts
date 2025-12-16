
export interface NavItem {
  label: string;
  path: string;
  subItems?: NavItem[];
}

export interface NewsItem {
  id: number;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  imageUrl: string;
}

export interface EventItem {
  id: number;
  title: string;
  date: string;
  location: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  description: string;
  features: string[];
}

export interface DocumentItem {
  id: number;
  title: string;
  type: string;
  size: string;
  date: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image?: string;
}

export interface Procedure {
  title: string;
  description: string;
  requirements: string[];
  cost: string;
  delay: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'alert' | 'success';
  timestamp: number;
}

// --- Nouveaux types pour la digitalisation ---

export type UserRole = 'citizen' | 'agent';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
}

export type RequestStatus = 'pending' | 'approved' | 'rejected';

export type RequestType = 
  | 'naissance' 
  | 'residence' 
  | 'domicile' 
  | 'mariage' 
  | 'deces' // Nouveau type ajouté
  | 'construction';

export interface Attachment {
  name: string;
  size: number;
  type: string;
  url: string; // Base64 Data URL pour la démo
}

export interface AdminRequest {
  id: string;
  userId: string;
  userName: string; // Denormalized for simpler mock display
  type: RequestType;
  status: RequestStatus;
  date: string; // Date simple pour affichage rapide
  createdAt: string; // ISO String pour date et heure précise de création
  processedAt?: string; // ISO String pour date et heure précise de traitement
  data: Record<string, string>; // Flexible field for form data
  attachments: Attachment[];
  adminComment?: string;
}
