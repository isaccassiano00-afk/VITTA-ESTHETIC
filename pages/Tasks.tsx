
import React, { useState } from 'react';
import { CheckSquare, Plus, Clock, Calendar, MoreVertical, Trash2, Edit2, CheckCircle, Circle, AlertCircle, X, Save } from 'lucide-react';
import { TASKS as INITIAL_TASKS } from '../mockData';
import { Task } from '../types';

const Tasks: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  const [formData, setFormData] = useState<Partial<Task>>({
    title: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    time: '12:00',
    priority: 'medium',
    status: 'pending'
  });

  const filteredTasks = tasks.filter(t => {
     if (filter === 'all') return true;
     return t.status === filter;
  }).sort((a, b) => new Date(a.date + 'T' + a.time).getTime() - new Date(b.date + 'T' + b.time).getTime());

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({
      title: '',
      description: '',
      date: new Date().toISOString().split('T')[0],
      time: '12:00',
      priority: 'medium',
      status: 'pending'
    });
    setIsModalOpen(true);
  };

  const handleEdit = (task: Task) => {
    setEditingId(task.id);
    setFormData({ ...task });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
     if(confirm("Excluir tarefa?")) {
        setTasks(prev => prev.filter(t => t.id !== id));
     }
  };

  const handleToggleStatus = (id: string) => {
     setTasks(prev => prev.map(t => 
        t.id === id ? { ...t, status: t.status === 'pending' ? 'completed' : 'pending' } : t
     ));
  };

  const handleSave = () => {
     if(!formData.title) return;

     if (editingId) {
        setTasks(prev => prev.map(t => t.id === editingId ? { ...t, ...formData } as Task : t));
     } else {
        const newTask: Task = {
           id: Math.random().toString(36).substr(2, 9),
           ...(formData as Omit<Task, 'id'>)
        };
        setTasks([...tasks, newTask]);
     }
     setIsModalOpen(false);
  };

  const getPriorityColor = (p: string) => {
     switch(p) {
        case 'high': return 'text-red-600 bg-red-50 border-red-100';
        case 'medium': return 'text-orange-600 bg-orange-50 border-orange-100';
        case 'low': return 'text-green-600 bg-green-50 border-green-100';
        default: return 'text-gray-600';
     }
  };

  return (
    <div className="h-full flex flex-col space-y-6 overflow-hidden relative">
      <div className="flex justify-between items-center">
        <div>
           <h2 className="text-2xl font-bold text-vitta-sidebar">Minhas Tarefas</h2>
           <p className="text-sm text-gray-500">Organize suas atividades diárias fora dos agendamentos.</p>
        </div>
        <button 
          onClick={handleOpenAdd}
          className="flex items-center gap-2 bg-vitta-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-vitta-sidebar transition-colors shadow-sm"
        >
          <Plus size={16} /> Nova Tarefa
        </button>
      </div>

      <div className="flex gap-2">
         <button onClick={() => setFilter('all')} className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${filter === 'all' ? 'bg-vitta-sidebar text-white' : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'}`}>Todas</button>
         <button onClick={() => setFilter('pending')} className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${filter === 'pending' ? 'bg-vitta-sidebar text-white' : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'}`}>Pendentes</button>
         <button onClick={() => setFilter('completed')} className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${filter === 'completed' ? 'bg-vitta-sidebar text-white' : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'}`}>Concluídas</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 overflow-y-auto custom-scroll pb-20 p-1">
         {filteredTasks.map(task => (
            <div key={task.id} className={`bg-white rounded-xl p-5 border shadow-sm transition-all hover:shadow-md flex flex-col ${task.status === 'completed' ? 'border-gray-100 opacity-70' : 'border-gray-200'}`}>
               <div className="flex justify-between items-start mb-3">
                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${getPriorityColor(task.priority)}`}>
                     {task.priority === 'high' ? 'Alta' : task.priority === 'medium' ? 'Média' : 'Baixa'}
                  </span>
                  <div className="flex gap-1">
                     <button onClick={() => handleEdit(task)} className="p-1 text-gray-400 hover:text-vitta-primary rounded hover:bg-gray-100"><Edit2 size={14} /></button>
                     <button onClick={() => handleDelete(task.id)} className="p-1 text-gray-400 hover:text-red-500 rounded hover:bg-gray-100"><Trash2 size={14} /></button>
                  </div>
               </div>

               <h3 className={`font-bold text-gray-800 mb-1 ${task.status === 'completed' ? 'line-through text-gray-400' : ''}`}>{task.title}</h3>
               <p className="text-xs text-gray-500 mb-4 line-clamp-2 flex-1">{task.description || 'Sem descrição.'}</p>

               <div className="flex items-center gap-2 text-xs text-gray-400 mb-4">
                  <Calendar size={12} /> {new Date(task.date).toLocaleDateString('pt-BR')}
                  <Clock size={12} className="ml-2" /> {task.time}
               </div>

               <button 
                  onClick={() => handleToggleStatus(task.id)}
                  className={`w-full py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-colors ${task.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600 hover:bg-vitta-primary hover:text-white'}`}
               >
                  {task.status === 'completed' ? <CheckCircle size={14} /> : <Circle size={14} />}
                  {task.status === 'completed' ? 'Concluída' : 'Marcar como Feita'}
               </button>
            </div>
         ))}
         {filteredTasks.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-12 text-gray-400 opacity-50">
               <CheckSquare size={48} className="mb-2" />
               <p>Nenhuma tarefa encontrada.</p>
            </div>
         )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
           <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-[fadeIn_0.2s_ease-out]">
              <div className="bg-vitta-primary p-4 flex justify-between items-center text-white">
                 <h3 className="font-bold text-lg flex items-center gap-2">
                    <CheckSquare size={20} /> {editingId ? 'Editar Tarefa' : 'Nova Tarefa'}
                 </h3>
                 <button onClick={() => setIsModalOpen(false)} className="hover:bg-white/20 p-1 rounded-full"><X size={20} /></button>
              </div>
              
              <div className="p-6 space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
                    <input 
                       value={formData.title}
                       onChange={e => setFormData({...formData, title: e.target.value})}
                       className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none"
                       placeholder="Ex: Comprar café"
                       autoFocus
                    />
                 </div>
                 
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
                    <textarea 
                       value={formData.description}
                       onChange={e => setFormData({...formData, description: e.target.value})}
                       className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none resize-none"
                       rows={3}
                    />
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-sm font-medium text-gray-700 mb-1">Data</label>
                       <input 
                          type="date"
                          value={formData.date}
                          onChange={e => setFormData({...formData, date: e.target.value})}
                          className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none"
                       />
                    </div>
                    <div>
                       <label className="block text-sm font-medium text-gray-700 mb-1">Hora</label>
                       <input 
                          type="time"
                          value={formData.time}
                          onChange={e => setFormData({...formData, time: e.target.value})}
                          className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none"
                       />
                    </div>
                 </div>

                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Prioridade</label>
                    <div className="flex gap-2">
                       {['low', 'medium', 'high'].map((p) => (
                          <button
                             key={p}
                             onClick={() => setFormData({...formData, priority: p as any})}
                             className={`flex-1 py-2 rounded-lg text-xs font-bold capitalize border ${formData.priority === p ? 'bg-vitta-sidebar text-white border-vitta-sidebar' : 'bg-white text-gray-500 border-gray-200'}`}
                          >
                             {p === 'low' ? 'Baixa' : p === 'medium' ? 'Média' : 'Alta'}
                          </button>
                       ))}
                    </div>
                 </div>
              </div>

              <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
                 <button onClick={() => setIsModalOpen(false)} className="text-gray-600 hover:text-gray-800 text-sm font-medium px-4 py-2">Cancelar</button>
                 <button onClick={handleSave} className="bg-vitta-primary text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-vitta-sidebar flex items-center gap-2">
                    <Save size={16} /> Salvar
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;
