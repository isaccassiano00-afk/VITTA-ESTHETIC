
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Calendar, DollarSign, Activity, MessageSquare, Star, ArrowRight, CheckSquare, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { APPOINTMENTS, TRANSACTIONS, CLIENTS, PROFESSIONALS, SERVICES, FEEDBACKS, TASKS } from '../mockData';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  // Mock calculations
  const dailyRevenue = TRANSACTIONS.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.value, 0);
  const chartData = [
    { name: 'Seg', income: 400 },
    { name: 'Ter', income: 300 },
    { name: 'Qua', income: 550 },
    { name: 'Qui', income: 450 },
    { name: 'Sex', income: 800 },
    { name: 'Sáb', income: 950 },
    { name: 'Dom', income: 100 },
  ];

  const upcomingAppointments = APPOINTMENTS
    .filter(a => a.status === 'Confirmado' || a.status === 'Pendente')
    .slice(0, 3);

  const pendingTasks = TASKS
    .filter(t => t.status === 'pending')
    .slice(0, 3);

  // Cálculo rápido de média de feedback
  const averageRating = (FEEDBACKS.reduce((acc, curr) => acc + curr.rating, 0) / FEEDBACKS.length).toFixed(1);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full overflow-y-auto pb-20">
      
      {/* Coluna Esquerda */}
      <div className="space-y-6">
        {/* Widget Receita */}
        <div 
          onClick={() => navigate('/financial')}
          className="bg-vitta-card p-6 rounded-xl shadow-sm border border-vitta-text/20 cursor-pointer hover:shadow-md hover:border-vitta-secondary transition-all group"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-vitta-secondary text-sm font-medium uppercase tracking-wider flex items-center gap-1">
                Receita do Dia <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </p>
              <h3 className="text-3xl font-bold text-vitta-sidebar mt-1">
                R$ {dailyRevenue.toFixed(2)}
              </h3>
            </div>
            <div className="p-3 bg-vitta-secondary/20 rounded-lg">
              <DollarSign className="w-6 h-6 text-vitta-primary" />
            </div>
          </div>
          <p className="text-xs text-vitta-green font-medium flex items-center">
            <span className="bg-vitta-green/10 px-2 py-0.5 rounded-full">+12% vs ontem</span>
          </p>
        </div>

        {/* Widget Tarefas (NOVO) */}
        <div 
          onClick={() => navigate('/tasks')}
          className="bg-vitta-card p-6 rounded-xl shadow-sm border border-vitta-text/20 cursor-pointer hover:shadow-md hover:border-vitta-secondary transition-all group"
        >
           <div className="flex justify-between items-center mb-4">
             <h4 className="text-vitta-primary font-semibold flex items-center gap-2">
                <CheckSquare size={18} /> Tarefas Pendentes
             </h4>
             <ArrowRight size={14} className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
           </div>
           
           <div className="space-y-3">
             {pendingTasks.length > 0 ? (
               pendingTasks.map(task => (
                 <div key={task.id} className="bg-white p-3 rounded-lg border border-gray-100 shadow-sm flex items-start gap-3">
                    <div className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                      task.priority === 'high' ? 'bg-red-500' : 
                      task.priority === 'medium' ? 'bg-orange-500' : 'bg-green-500'
                    }`} />
                    <div className="flex-1 overflow-hidden">
                       <p className="text-sm font-bold text-gray-700 truncate">{task.title}</p>
                       <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                         <Clock size={10} /> {task.time}
                       </p>
                    </div>
                 </div>
               ))
             ) : (
               <div className="text-center py-4 text-gray-400 text-xs italic">
                  Tudo em dia! Nenhuma tarefa pendente.
               </div>
             )}
             
             {pendingTasks.length > 0 && (
               <div className="text-center pt-2">
                 <span className="text-xs text-vitta-secondary font-medium group-hover:underline">Ver todas</span>
               </div>
             )}
           </div>
        </div>

        {/* Widget Próximos Atendimentos */}
        <div 
          onClick={() => navigate('/agenda')}
          className="bg-vitta-card p-6 rounded-xl shadow-sm border border-vitta-text/20 cursor-pointer hover:shadow-md hover:border-vitta-secondary transition-all group"
        >
          <h4 className="text-vitta-primary font-semibold mb-4 flex items-center gap-2">
            <Calendar className="w-4 h-4" /> Próximos Atendimentos
            <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </h4>
          <div className="space-y-4">
            {upcomingAppointments.map(app => {
              const client = CLIENTS.find(c => c.id === app.clientId);
              const service = SERVICES.find(s => s.id === app.serviceId);
              return (
                <div key={app.id} className="flex items-center gap-3 p-3 bg-vitta-bg rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-vitta-secondary flex items-center justify-center text-white font-bold text-xs">
                    {client?.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-vitta-sidebar">{client?.name}</p>
                    <p className="text-xs text-gray-500">{app.time} - {service?.name}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Coluna Centro - Agenda Hoje Resumida */}
      <div 
        onClick={() => navigate('/agenda')}
        className="bg-vitta-card p-6 rounded-xl shadow-sm border border-vitta-text/20 flex flex-col cursor-pointer hover:shadow-md hover:border-vitta-secondary transition-all"
      >
        <div className="flex justify-between items-center mb-6">
          <h4 className="text-vitta-primary font-semibold flex items-center gap-2">
            Agenda de Hoje
          </h4>
          <button 
             onClick={(e) => {
               e.stopPropagation();
               navigate('/agenda');
             }}
             className="bg-vitta-primary hover:bg-vitta-sidebar text-white text-xs px-3 py-1.5 rounded-lg transition-colors z-10"
          >
            + Novo Agendamento
          </button>
        </div>
        
        <div className="overflow-y-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-xs text-gray-400 border-b border-gray-200">
                <th className="py-2 font-medium">Horário</th>
                <th className="py-2 font-medium">Profissional</th>
                <th className="py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {APPOINTMENTS.map(app => {
                 const prof = PROFESSIONALS.find(p => p.id === app.professionalId);
                 const statusColors = {
                   'Confirmado': 'bg-vitta-primary text-white',
                   'Pendente': 'bg-vitta-yellow text-white',
                   'Livre': 'bg-vitta-green text-white',
                   'Cancelado': 'bg-vitta-red text-white',
                   'Ocupado': 'bg-vitta-orange text-white'
                 };

                 return (
                   <tr key={app.id} className="border-b border-gray-100 last:border-0 hover:bg-vitta-bg/50">
                     <td className="py-3 font-semibold text-gray-700">{app.time}</td>
                     <td className="py-3 flex items-center gap-2">
                       <span className="w-6 h-6 rounded-full bg-gray-200 text-[10px] flex items-center justify-center text-gray-600">
                         {prof?.avatar}
                       </span>
                       <span className="truncate max-w-[80px]">{prof?.name.split(' ')[0]}</span>
                     </td>
                     <td className="py-3">
                       <span className={`text-[10px] px-2 py-0.5 rounded-full ${statusColors[app.status] || 'bg-gray-400'}`}>
                         {app.status}
                       </span>
                     </td>
                   </tr>
                 )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Coluna Direita - Stats */}
      <div className="space-y-6">
        <div className="bg-vitta-card p-6 rounded-xl shadow-sm border border-vitta-text/20">
           <h4 className="text-vitta-primary font-semibold mb-4">Receita da Semana</h4>
           <div className="h-40">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={chartData}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5e5" />
                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#666'}} />
                 <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    cursor={{fill: '#F5F0EB'}}
                 />
                 <Bar dataKey="income" fill="#BFA78D" radius={[4, 4, 0, 0]} barSize={20} />
               </BarChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* Feedback Preview Widget */}
        <div 
          onClick={() => navigate('/feedback')}
          className="bg-vitta-card p-6 rounded-xl shadow-sm border border-vitta-text/20 cursor-pointer hover:shadow-md hover:border-vitta-secondary transition-all"
        >
          <div className="flex justify-between items-center mb-4">
             <h4 className="text-vitta-primary font-semibold text-sm flex items-center gap-2">
                <MessageSquare size={16} /> Feedback
             </h4>
             <span className="text-xs bg-vitta-yellow/10 text-vitta-yellow px-2 py-0.5 rounded-full font-bold border border-vitta-yellow/20 flex items-center gap-1">
                <Star size={10} fill="currentColor" /> {averageRating}
             </span>
          </div>
          
          <div className="space-y-3">
             {FEEDBACKS.slice(0, 2).map(fb => {
                const client = CLIENTS.find(c => c.id === fb.clientId);
                return (
                   <div key={fb.id} className="bg-white p-2 rounded-lg border border-gray-100 shadow-sm text-xs">
                      <div className="flex justify-between mb-1">
                         <span className="font-bold text-gray-700">{client?.name.split(' ')[0]}</span>
                         <span className="text-gray-400">{new Date(fb.date).toLocaleDateString('pt-BR', {day: '2-digit', month: '2-digit'})}</span>
                      </div>
                      <p className="text-gray-500 line-clamp-2 italic">"{fb.comment}"</p>
                   </div>
                )
             })}
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
