
import React, { useState } from 'react';
import { Mail, Phone, MoreVertical, Star, Calendar, DollarSign, Plus, X, Save, Trash2, User, Briefcase, Percent, Edit2 } from 'lucide-react';
import { PROFESSIONALS } from '../mockData';
import { Professional } from '../types';

// Interface estendida para incluir campos que não estão no tipo base mas são usados no mock
interface Employee extends Professional {
  email: string;
  phone: string;
  admissionsDate: string;
}

const Employees: React.FC = () => {
  // Inicializa estado com dados mockados, gerando emails/telefones fictícios para preencher a UI
  const [employees, setEmployees] = useState<Employee[]>(PROFESSIONALS.map(p => ({
    ...p,
    email: `${p.name.split(' ')[0].toLowerCase()}@vitta.com`,
    phone: `(11) 9${Math.floor(Math.random()*10000)}-${Math.floor(Math.random()*10000)}`,
    admissionsDate: '2023-01-15'
  })));

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<Partial<Employee>>({
    name: '',
    role: '',
    email: '',
    phone: '',
    commission: 0,
    avatar: ''
  });

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({
      name: '',
      role: '',
      email: '',
      phone: '',
      commission: 30,
      avatar: ''
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (emp: Employee) => {
    setEditingId(emp.id);
    setFormData({ ...emp });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.role) return;

    if (editingId) {
      setEmployees(prev => prev.map(e => e.id === editingId ? { ...e, ...formData } as Employee : e));
    } else {
      const newEmployee: Employee = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name!,
        role: formData.role!,
        email: formData.email || '',
        phone: formData.phone || '',
        commission: formData.commission || 0,
        avatar: formData.name!.substring(0, 2).toUpperCase(),
        admissionsDate: new Date().toISOString().split('T')[0]
      };
      setEmployees([...employees, newEmployee]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja remover este colaborador?')) {
      setEmployees(prev => prev.filter(e => e.id !== id));
      setIsModalOpen(false);
    }
  };

  return (
    <div className="h-full flex flex-col space-y-6 overflow-hidden relative">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-vitta-sidebar">Colaboradores</h2>
          <p className="text-sm text-gray-500">Gerencie sua equipe, comissões e horários.</p>
        </div>
        <button 
          onClick={handleOpenAdd}
          className="flex items-center gap-2 bg-vitta-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-vitta-sidebar transition-colors shadow-sm"
        >
          <Plus size={16} /> Adicionar Colaborador
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 overflow-y-auto custom-scroll pb-20 p-1">
        {employees.map(emp => (
          <div key={emp.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col relative group hover:shadow-md transition-all hover:border-vitta-secondary/50">
            <button 
              onClick={() => handleOpenEdit(emp)}
              className="absolute top-4 right-4 text-gray-400 hover:text-vitta-primary p-2 bg-gray-50 rounded-full opacity-0 group-hover:opacity-100 transition-all"
              title="Editar Colaborador"
            >
              <Edit2 size={16} />
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-vitta-bg border-2 border-white shadow-sm text-vitta-sidebar text-xl font-bold flex items-center justify-center shrink-0">
                {emp.avatar}
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-800 leading-tight">{emp.name}</h3>
                <span className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-vitta-primary/10 text-vitta-primary mt-1">
                  {emp.role}
                </span>
              </div>
            </div>

            <div className="space-y-3 mb-6">
               <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-2 rounded-lg">
                  <Mail size={16} className="text-gray-400" />
                  <span className="truncate">{emp.email}</span>
               </div>
               <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-2 rounded-lg">
                  <Phone size={16} className="text-gray-400" />
                  <span>{emp.phone}</span>
               </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-auto pt-4 border-t border-gray-100">
               <div>
                  <p className="text-[10px] uppercase text-gray-400 font-bold tracking-wider mb-1">Comissão</p>
                  <div className="flex items-center gap-1">
                    <Percent size={14} className="text-vitta-green" />
                    <span className="font-bold text-gray-700">{emp.commission}%</span>
                  </div>
               </div>
               <div>
                  <p className="text-[10px] uppercase text-gray-400 font-bold tracking-wider mb-1">Avaliação</p>
                  <div className="flex items-center gap-1">
                    <Star size={14} className="text-vitta-yellow fill-vitta-yellow" />
                    <span className="font-bold text-gray-700">5.0</span>
                  </div>
               </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
           <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-[fadeIn_0.2s_ease-out]">
              <div className="bg-vitta-primary p-4 flex justify-between items-center text-white">
                 <h3 className="font-bold text-lg flex items-center gap-2">
                    <Briefcase size={20} /> {editingId ? 'Editar Colaborador' : 'Novo Colaborador'}
                 </h3>
                 <button onClick={() => setIsModalOpen(false)} className="hover:bg-white/20 p-1 rounded-full"><X size={20} /></button>
              </div>
              
              <div className="p-6 space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                    <div className="relative">
                       <User size={18} className="absolute left-3 top-2.5 text-gray-400" />
                       <input 
                         value={formData.name}
                         onChange={e => setFormData({...formData, name: e.target.value})}
                         className="w-full pl-10 p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none"
                         placeholder="Ex: Ana Silva"
                       />
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Cargo / Especialidade</label>
                        <select 
                           value={formData.role}
                           onChange={e => setFormData({...formData, role: e.target.value})}
                           className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none bg-white"
                        >
                           <option value="">Selecione...</option>
                           <option value="Esteticista">Esteticista</option>
                           <option value="Massoterapeuta">Massoterapeuta</option>
                           <option value="Manicure">Manicure</option>
                           <option value="Biomédica">Biomédica</option>
                           <option value="Recepcionista">Recepcionista</option>
                           <option value="Outro">Outro</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Comissão (%)</label>
                        <div className="relative">
                           <Percent size={16} className="absolute left-3 top-2.5 text-gray-400" />
                           <input 
                              type="number"
                              value={formData.commission}
                              onChange={e => setFormData({...formData, commission: Number(e.target.value)})}
                              className="w-full pl-10 p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none"
                           />
                        </div>
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                       <div className="relative">
                          <Mail size={16} className="absolute left-3 top-2.5 text-gray-400" />
                          <input 
                             type="email"
                             value={formData.email}
                             onChange={e => setFormData({...formData, email: e.target.value})}
                             className="w-full pl-10 p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none"
                             placeholder="email@vitta.com"
                          />
                       </div>
                    </div>
                    <div>
                       <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                       <div className="relative">
                          <Phone size={16} className="absolute left-3 top-2.5 text-gray-400" />
                          <input 
                             value={formData.phone}
                             onChange={e => setFormData({...formData, phone: e.target.value})}
                             className="w-full pl-10 p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none"
                             placeholder="(00) 00000-0000"
                          />
                       </div>
                    </div>
                 </div>
              </div>

              <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                 {editingId ? (
                    <button 
                       onClick={() => handleDelete(editingId)}
                       className="text-red-500 hover:text-red-700 text-sm font-medium flex items-center gap-1"
                    >
                       <Trash2 size={16} /> Excluir
                    </button>
                 ) : <div></div>}
                 
                 <div className="flex gap-3">
                    <button onClick={() => setIsModalOpen(false)} className="text-gray-600 hover:text-gray-800 text-sm font-medium px-4 py-2">Cancelar</button>
                    <button onClick={handleSave} className="bg-vitta-primary text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-vitta-sidebar flex items-center gap-2">
                       <Save size={16} /> Salvar
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Employees;
