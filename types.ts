
export type Status = 'Livre' | 'Ocupado' | 'Pendente' | 'Confirmado' | 'Cancelado';

export interface Professional {
  id: string;
  name: string;
  avatar: string; // Initials or URL
  role: string;
  commission: number;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  lastVisit: string; // ISO Date
  visits: number;
  status: 'active' | 'risk' | 'churn';
  notes?: string;
}

export interface Service {
  id: string;
  name: string;
  category: string;
  duration: number; // minutes
  price: number;
  active: boolean;
  description?: string;
}

export interface Appointment {
  id: string;
  professionalId: string;
  clientId: string;
  serviceId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  status: Status;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  value: number;
  type: 'income' | 'expense';
  method?: string; // Credit, Pix, etc.
  status: 'paid' | 'pending';
}

export interface IntegrationLog {
  id: string;
  service: 'N8N' | 'Supabase' | 'Chatwoot';
  type: 'WEBHOOK_IN' | 'WEBHOOK_OUT' | 'API_CALL';
  status: 'success' | 'error' | 'pending';
  payload: string;
  timestamp: string;
}

export interface Supplier {
  id: string;
  name: string;
  category: string; // Cosméticos, Descartáveis, Equipamentos
  contactName: string;
  phone: string;
  email: string;
  lastOrder: string;
  status: 'active' | 'inactive';
}

export interface Feedback {
  id: string;
  clientId: string;
  rating: number; // 1-5
  comment: string;
  date: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  tags: string[];
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  date: string;
  time: string;
  status: 'pending' | 'completed';
  priority: 'low' | 'medium' | 'high';
}
