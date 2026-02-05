
import { Professional, Client, Service, Appointment, Transaction, IntegrationLog, Supplier, Feedback, Task } from './types';

export const PROFESSIONALS: Professional[] = [
  { id: '1', name: 'Ana Silva', avatar: 'AS', role: 'Esteticista', commission: 40 },
  { id: '2', name: 'Beatriz Costa', avatar: 'BC', role: 'Massoterapeuta', commission: 45 },
  { id: '3', name: 'Carla Dias', avatar: 'CD', role: 'Manicure', commission: 50 },
  { id: '4', name: 'Daniela Lima', avatar: 'DL', role: 'Biomédica', commission: 30 },
  { id: '5', name: 'Elena Souza', avatar: 'ES', role: 'Recepcionista', commission: 0 },
];

export const CLIENTS: Client[] = [
  { id: '1', name: 'Fernanda Oliveira', email: 'fer.oli@email.com', phone: '11999999999', lastVisit: '2023-10-20', visits: 12, status: 'active' },
  { id: '2', name: 'Gabriela Santos', email: 'gabi.santos@email.com', phone: '11988888888', lastVisit: '2023-09-15', visits: 5, status: 'risk' },
  { id: '3', name: 'Helena Martins', email: 'helena.m@email.com', phone: '11977777777', lastVisit: '2023-08-01', visits: 20, status: 'churn' },
  { id: '4', name: 'Isabela Ferreira', email: 'isa.fer@email.com', phone: '11966666666', lastVisit: '2023-10-24', visits: 3, status: 'active' },
  { id: '5', name: 'Julia Pereira', email: 'ju.pereira@email.com', phone: '11955555555', lastVisit: '2023-10-10', visits: 8, status: 'active' },
];

export const SERVICES: Service[] = [
  { id: '1', name: 'Limpeza de Pele Profunda', category: 'Rosto', duration: 60, price: 150, active: true, description: 'Remoção de impurezas e renovação celular.' },
  { id: '2', name: 'Drenagem Linfática', category: 'Corpo', duration: 60, price: 120, active: true, description: 'Massagem para redução de retenção de líquidos.' },
  { id: '3', name: 'Manicure Completa', category: 'Unhas', duration: 45, price: 60, active: true, description: 'Cutilagem e esmaltação.' },
  { id: '4', name: 'Botox (região)', category: 'Rosto', duration: 30, price: 800, active: true, description: 'Aplicação de toxina botulínica.' },
  { id: '5', name: 'Massagem Relaxante', category: 'Corpo', duration: 60, price: 140, active: true, description: 'Alívio de tensão muscular e stress.' },
  { id: '6', name: 'Hidratação Facial', category: 'Rosto', duration: 30, price: 100, active: true, description: 'Reposição hídrica profunda.' },
  { id: '7', name: 'Pedicure Spa', category: 'Unhas', duration: 60, price: 80, active: true, description: 'Tratamento completo para os pés.' },
];

export const APPOINTMENTS: Appointment[] = [
  { id: '1', professionalId: '1', clientId: '1', serviceId: '1', date: new Date().toISOString().split('T')[0], time: '09:00', status: 'Confirmado' },
  { id: '2', professionalId: '2', clientId: '2', serviceId: '2', date: new Date().toISOString().split('T')[0], time: '10:30', status: 'Pendente' },
  { id: '3', professionalId: '1', clientId: '4', serviceId: '4', date: new Date().toISOString().split('T')[0], time: '14:00', status: 'Livre' }, 
  { id: '4', professionalId: '3', clientId: '5', serviceId: '3', date: new Date().toISOString().split('T')[0], time: '16:00', status: 'Confirmado' },
];

export const TRANSACTIONS: Transaction[] = [
  { id: '1', date: '2023-10-20', description: 'Limpeza de Pele - Fernanda', category: 'Serviços', value: 150, type: 'income', method: 'Pix', status: 'paid' },
  { id: '2', date: '2023-10-20', description: 'Compra Dermocosméticos', category: 'Insumos', value: 450, type: 'expense', status: 'paid' },
  { id: '3', date: '2023-10-19', description: 'Manicure - Julia', category: 'Serviços', value: 60, type: 'income', method: 'Dinheiro', status: 'paid' },
  { id: '4', date: '2023-10-18', description: 'Conta de Energia', category: 'Contas', value: 380, type: 'expense', status: 'pending' },
  { id: '5', date: '2023-10-18', description: 'Drenagem - Gabriela', category: 'Serviços', value: 120, type: 'income', method: 'Cartão', status: 'paid' },
  { id: '6', date: '2023-10-17', description: 'Pacote 10 Sessões', category: 'Serviços', value: 1200, type: 'income', method: 'Cartão', status: 'paid' },
];

export const INTEGRATION_LOGS: IntegrationLog[] = [
  { id: '1', service: 'N8N', type: 'WEBHOOK_OUT', status: 'success', payload: '{"event": "new_appointment", "id": "1"}', timestamp: '10:05:23' },
  { id: '2', service: 'Chatwoot', type: 'API_CALL', status: 'success', payload: '{"message": "Olá Fernanda, confirmamos..."}', timestamp: '10:05:25' },
  { id: '3', service: 'Supabase', type: 'WEBHOOK_IN', status: 'success', payload: '{"table": "clients", "action": "update"}', timestamp: '09:30:00' },
  { id: '4', service: 'N8N', type: 'WEBHOOK_OUT', status: 'error', payload: '{"event": "reminder", "error": "timeout"}', timestamp: '08:00:00' },
  { id: '5', service: 'Chatwoot', type: 'WEBHOOK_IN', status: 'success', payload: '{"event": "message_created", "content": "Ok"}', timestamp: '09:45:12' },
];

export const SUPPLIERS: Supplier[] = [
  { id: '1', name: 'DermoBeauty Pro', category: 'Cosméticos', contactName: 'Ricardo', phone: '11 98888-7777', email: 'pedidos@dermobeauty.com', lastOrder: '2023-10-15', status: 'active' },
  { id: '2', name: 'Descartáveis Clean', category: 'Descartáveis', contactName: 'Sônia', phone: '11 97777-6666', email: 'vendas@clean.com', lastOrder: '2023-10-01', status: 'active' },
  { id: '3', name: 'TechLaser Equipamentos', category: 'Equipamentos', contactName: 'Eng. Carlos', phone: '11 96666-5555', email: 'suporte@techlaser.com', lastOrder: '2023-06-20', status: 'active' },
];

export const FEEDBACKS: Feedback[] = [
  { id: '1', clientId: '1', rating: 5, comment: 'Amei o atendimento da Ana! Minha pele ficou ótima.', date: '2023-10-21', sentiment: 'positive', tags: ['Atendimento', 'Resultado'] },
  { id: '2', clientId: '4', rating: 4, comment: 'Ótimo serviço, mas atrasou 10 minutinhos.', date: '2023-10-24', sentiment: 'neutral', tags: ['Pontualidade'] },
  { id: '3', clientId: '5', rating: 5, comment: 'O ambiente é maravilhoso, super relaxante.', date: '2023-10-11', sentiment: 'positive', tags: ['Ambiente'] },
];

export const TASKS: Task[] = [
  { id: '1', title: 'Comprar pó de café', description: 'Acabou o estoque da copa', date: new Date().toISOString().split('T')[0], time: '14:00', status: 'pending', priority: 'medium' },
  { id: '2', title: 'Ligar para manutenção do Ar', description: 'Sala 2 está com barulho', date: new Date().toISOString().split('T')[0], time: '10:00', status: 'completed', priority: 'high' },
];
