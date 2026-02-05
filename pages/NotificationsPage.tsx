
import React, { useState } from 'react';
import { Bell, Check, Trash2, CheckCircle, Clock, AlertCircle, Filter, MailOpen } from 'lucide-react';

interface Notification {
  id: number;
  title: string;
  desc: string;
  time: string;
  type: string;
  read: boolean;
}

interface NotificationsPageProps {
  notifications: Notification[];
  onMarkAsRead: (id: number) => void;
  onMarkAllAsRead: () => void;
  onDelete: (id: number) => void;
}

const NotificationsPage: React.FC<NotificationsPageProps> = ({ 
  notifications, 
  onMarkAsRead, 
  onMarkAllAsRead, 
  onDelete 
}) => {
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="h-full flex flex-col space-y-6 overflow-hidden relative pb-20">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h2 className="text-2xl font-bold text-vitta-sidebar flex items-center gap-2">
             <Bell className="text-vitta-primary" /> Central de Notificações
           </h2>
           <p className="text-sm text-gray-500">Acompanhe alertas, lembretes e atualizações do sistema.</p>
        </div>
        
        <div className="flex gap-2">
           {unreadCount > 0 && (
             <button 
               onClick={onMarkAllAsRead}
               className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-vitta-sidebar rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors shadow-sm"
             >
               <CheckCircle size={16} className="text-vitta-green" /> Marcar todas como lidas
             </button>
           )}
        </div>
      </div>

      {/* Filters & Content */}
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
        
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-100 bg-gray-50 flex gap-4">
           <button 
             onClick={() => setFilter('all')}
             className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === 'all' ? 'bg-white text-vitta-primary shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
           >
             Todas
           </button>
           <button 
             onClick={() => setFilter('unread')}
             className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${filter === 'unread' ? 'bg-white text-vitta-primary shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
           >
             Não Lidas
             {unreadCount > 0 && <span className="bg-vitta-red text-white text-[10px] px-1.5 py-0.5 rounded-full">{unreadCount}</span>}
           </button>
        </div>

        {/* List */}
        <div className="overflow-y-auto custom-scroll flex-1 p-2">
           {filteredNotifications.length > 0 ? (
             <div className="space-y-2">
               {filteredNotifications.map(notif => (
                 <div 
                   key={notif.id} 
                   className={`p-4 rounded-xl border transition-all flex gap-4 group ${
                     notif.read 
                       ? 'bg-white border-gray-100 hover:border-gray-200' 
                       : 'bg-blue-50/40 border-blue-100 hover:border-blue-200'
                   }`}
                 >
                    {/* Icon Column */}
                    <div className="mt-1 shrink-0">
                       <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          notif.type === 'info' ? 'bg-blue-100 text-blue-600' :
                          notif.type === 'warning' ? 'bg-orange-100 text-orange-600' :
                          'bg-green-100 text-green-600'
                       }`}>
                          {notif.type === 'info' && <Clock size={18} />}
                          {notif.type === 'warning' && <AlertCircle size={18} />}
                          {notif.type === 'success' && <CheckCircle size={18} />}
                       </div>
                    </div>

                    {/* Content Column */}
                    <div className="flex-1">
                       <div className="flex justify-between items-start">
                          <h4 className={`text-sm font-bold ${notif.read ? 'text-gray-700' : 'text-gray-900'}`}>
                            {notif.title}
                            {!notif.read && <span className="ml-2 inline-block w-2 h-2 bg-vitta-secondary rounded-full"></span>}
                          </h4>
                          <span className="text-xs text-gray-400">{notif.time}</span>
                       </div>
                       <p className="text-sm text-gray-600 mt-1">{notif.desc}</p>
                    </div>

                    {/* Actions Column */}
                    <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity justify-center">
                       {!notif.read && (
                         <button 
                           onClick={() => onMarkAsRead(notif.id)}
                           className="p-2 text-gray-400 hover:text-vitta-green hover:bg-green-50 rounded-lg transition-colors"
                           title="Marcar como lida"
                         >
                           <MailOpen size={16} />
                         </button>
                       )}
                       <button 
                         onClick={() => onDelete(notif.id)}
                         className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                         title="Excluir notificação"
                       >
                         <Trash2 size={16} />
                       </button>
                    </div>
                 </div>
               ))}
             </div>
           ) : (
             <div className="h-full flex flex-col items-center justify-center text-gray-400">
                <Bell size={48} className="mb-4 opacity-20" />
                <p>Nenhuma notificação encontrada.</p>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;
