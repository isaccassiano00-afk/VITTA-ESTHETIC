
import React, { useState } from 'react';
import { Search, Plus, Filter, MoreHorizontal, Clock, DollarSign, LayoutGrid, List as ListIcon, Tag, X, Save, Trash2, CheckCircle, Edit2 } from 'lucide-react';
import { SERVICES as INITIAL_SERVICES } from '../mockData';
import { Service } from '../types';

const Services: React.FC = () => {
  // --- Estados ---
  const [services, setServices] = useState<Service[]>(INITIAL_SERVICES);
  const [categories, setCategories] = useState<string[]>(['Rosto', 'Corpo', 'Unhas']);
  
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeCategory, setActiveCategory] = useState<string>('Todos');
  const [searchTerm, setSearchTerm] = useState('');

  // Estados dos Modais
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');

  // Estado do Formulário de Serviço
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Service>>({
    name: '',
    category: '',
    duration: 30,
    price: 0,
    active: true,
    description: ''
  });

  // --- Lógica de Filtro ---
  const filteredServices = services.filter(s => {
    const matchesCategory = activeCategory === 'Todos' || s.category === activeCategory;
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = 
      s.name.toLowerCase().includes(searchLower) || 
      (s.description && s.description.toLowerCase().includes(searchLower));
    return matchesCategory && matchesSearch;
  });

  // --- Handlers de Serviço ---

  const handleOpenNewService = () => {
    setEditingServiceId(null);
    setFormData({
      name: '',
      category: categories[0] || '',
      duration: 30,
      price: 0,
      active: true,
      description: ''
    });
    setIsServiceModalOpen(true);
  };

  const handleEditService = (service: Service) => {
    setEditingServiceId(service.id);
    setFormData({ ...service });
    setIsServiceModalOpen(true);
  };

  const handleSaveService = () => {
    if (!formData.name || !formData.category) return;

    if (editingServiceId) {
      // Editar existente
      setServices(prev => prev.map(s => 
        s.id === editingServiceId ? { ...s, ...formData } as Service : s
      ));
    } else {
      // Criar novo
      const newService: Service = {
        id: Math.random().toString(36).substr(2, 9),
        ...(formData as Omit<Service, 'id'>)
      };
      setServices([...services, newService]);
    }
    setIsServiceModalOpen(false);
  };

  const handleDeleteService = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este serviço?')) {
      setServices(prev => prev.filter(s => s.id !== id));
      if (editingServiceId === id) setIsServiceModalOpen(false);
    }
  };

  // --- Handlers de Categoria ---

  const handleAddCategory = () => {
    if (newCategoryName && !categories.includes(newCategoryName)) {
      setCategories([...categories, newCategoryName]);
      setNewCategoryName('');
      setIsCategoryModalOpen(false);
    }
  };

  return (
    <div className="h-full flex flex-col space-y-6 overflow-hidden relative">
      
      {/* --- Header Actions --- */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        {/* Filtros de Categoria */}
        <div className="flex items-center gap-2 bg-white p-1 rounded-lg border border-gray-200 shadow-sm overflow-x-auto max-w-full custom-scroll">
           <button
             onClick={() => setActiveCategory('Todos')}
             className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
               activeCategory === 'Todos' ? 'bg-vitta-sidebar text-white shadow-sm' : 'text-gray-500 hover:bg-gray-50'
             }`}
           >
             Todos
           </button>
           {categories.map(cat => (
             <button
               key={cat}
               onClick={() => setActiveCategory(cat)}
               className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                 activeCategory === cat ? 'bg-vitta-sidebar text-white shadow-sm' : 'text-gray-500 hover:bg-gray-50'
               }`}
             >
               {cat}
             </button>
           ))}
           <div className="w-px h-6 bg-gray-200 mx-1"></div>
           <button 
             onClick={() => setIsCategoryModalOpen(true)}
             className="px-2 py-1.5 text-vitta-primary hover:bg-vitta-bg rounded-md transition-colors"
             title="Adicionar Categoria"
           >
             <Plus size={16} />
           </button>
        </div>

        {/* Busca e Botões */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text"
              placeholder="Buscar serviço..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-vitta-secondary"
            />
          </div>
          <div className="flex bg-white rounded-lg border border-gray-200 p-1">
             <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-gray-100 text-vitta-sidebar' : 'text-gray-400'}`}>
                <LayoutGrid size={18} />
             </button>
             <button onClick={() => setViewMode('list')} className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-gray-100 text-vitta-sidebar' : 'text-gray-400'}`}>
                <ListIcon size={18} />
             </button>
          </div>
          <button 
            onClick={handleOpenNewService}
            className="flex items-center gap-2 bg-vitta-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-vitta-sidebar transition-colors shadow-sm whitespace-nowrap"
          >
            <Plus size={16} /> Novo Serviço
          </button>
        </div>
      </div>

      {/* --- Content Area --- */}
      <div className="flex-1 overflow-y-auto custom-scroll pb-20">
        
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredServices.map(service => (
              <div key={service.id} className="bg-vitta-card border border-vitta-text/20 rounded-xl p-5 hover:shadow-md transition-shadow group relative flex flex-col h-full">
                
                <div className="flex justify-between items-start mb-4">
                   <div className="w-10 h-10 rounded-lg bg-vitta-secondary/10 text-vitta-secondary flex items-center justify-center">
                      <Tag size={20} />
                   </div>
                   
                   <div className="flex items-center gap-2">
                       <span className={`text-[10px] px-2 py-0.5 rounded-full border ${service.active ? 'bg-vitta-green/10 text-vitta-green border-vitta-green/20' : 'bg-gray-100 text-gray-500'}`}>
                         {service.active ? 'Ativo' : 'Inativo'}
                       </span>
                       <button 
                         onClick={() => handleEditService(service)}
                         className="text-gray-400 hover:text-vitta-primary bg-white p-1.5 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-all"
                         title="Editar"
                       >
                         <Edit2 size={14} />
                       </button>
                   </div>
                </div>
                
                <h3 className="font-bold text-lg text-vitta-sidebar mb-1 line-clamp-1" title={service.name}>{service.name}</h3>
                <span className="text-[10px] uppercase font-bold text-gray-400 mb-2">{service.category}</span>
                <p className="text-xs text-gray-500 mb-4 line-clamp-2 min-h-[2.5em]">{service.description}</p>
                
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
                   <div className="flex items-center gap-1.5 text-gray-600">
                     <Clock size={14} />
                     <span className="text-xs font-medium">{service.duration} min</span>
                   </div>
                   <div className="text-vitta-primary font-bold">
                     R$ {service.price.toFixed(2)}
                   </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4">Serviço</th>
                  <th className="px-6 py-4">Categoria</th>
                  <th className="px-6 py-4">Duração</th>
                  <th className="px-6 py-4">Preço</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredServices.map(service => (
                   <tr key={service.id} className="hover:bg-vitta-bg/30 transition-colors">
                     <td className="px-6 py-4 font-medium text-gray-800">{service.name}</td>
                     <td className="px-6 py-4">
                       <span className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600">{service.category}</span>
                     </td>
                     <td className="px-6 py-4 text-gray-500">{service.duration} min</td>
                     <td className="px-6 py-4 font-medium text-vitta-primary">R$ {service.price.toFixed(2)}</td>
                     <td className="px-6 py-4">
                       <div className={`w-2 h-2 rounded-full ${service.active ? 'bg-vitta-green' : 'bg-gray-300'}`}></div>
                     </td>
                     <td className="px-6 py-4 text-right">
                       <button 
                         onClick={() => handleEditService(service)}
                         className="text-vitta-secondary hover:text-vitta-primary font-medium transition-colors"
                       >
                         Editar
                       </button>
                     </td>
                   </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* --- Modal: Novo/Editar Serviço --- */}
      {isServiceModalOpen && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-[fadeIn_0.2s_ease-out]">
            <div className="bg-vitta-primary p-4 flex justify-between items-center text-white">
              <h3 className="font-bold text-lg flex items-center gap-2">
                {editingServiceId ? <Edit2 size={20} /> : <Plus size={20} />} 
                {editingServiceId ? 'Editar Serviço' : 'Novo Serviço'}
              </h3>
              <button onClick={() => setIsServiceModalOpen(false)} className="hover:bg-white/20 p-1 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* Nome */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Serviço</label>
                <input 
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full p-2 rounded-lg border border-gray-300 focus:border-vitta-secondary focus:ring-1 focus:ring-vitta-secondary outline-none"
                  placeholder="Ex: Massagem Relaxante"
                />
              </div>

              {/* Categoria e Duração */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
                   <select 
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="w-full p-2 rounded-lg border border-gray-300 focus:border-vitta-secondary focus:ring-1 focus:ring-vitta-secondary outline-none bg-white"
                   >
                      <option value="" disabled>Selecione</option>
                      {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                   </select>
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Duração (min)</label>
                   <input 
                    type="number"
                    value={formData.duration}
                    onChange={(e) => setFormData({...formData, duration: Number(e.target.value)})}
                    className="w-full p-2 rounded-lg border border-gray-300 focus:border-vitta-secondary focus:ring-1 focus:ring-vitta-secondary outline-none"
                   />
                </div>
              </div>

              {/* Preço e Status */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Preço (R$)</label>
                   <div className="relative">
                      <span className="absolute left-3 top-2 text-gray-500 text-sm">R$</span>
                      <input 
                        type="number"
                        step="0.01"
                        value={formData.price}
                        onChange={(e) => setFormData({...formData, price: Number(e.target.value)})}
                        className="w-full pl-9 p-2 rounded-lg border border-gray-300 focus:border-vitta-secondary focus:ring-1 focus:ring-vitta-secondary outline-none"
                      />
                   </div>
                </div>
                <div className="flex items-end pb-2">
                   <label className="flex items-center gap-2 cursor-pointer select-none">
                     <input 
                       type="checkbox"
                       checked={formData.active}
                       onChange={(e) => setFormData({...formData, active: e.target.checked})}
                       className="w-4 h-4 text-vitta-primary rounded focus:ring-vitta-primary border-gray-300"
                     />
                     <span className="text-sm text-gray-700">Serviço Ativo no Catálogo</span>
                   </label>
                </div>
              </div>

              {/* Descrição */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
                <textarea 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows={3}
                  className="w-full p-2 rounded-lg border border-gray-300 focus:border-vitta-secondary focus:ring-1 focus:ring-vitta-secondary outline-none resize-none"
                  placeholder="Detalhes sobre o procedimento..."
                />
              </div>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-between">
               {editingServiceId ? (
                 <button 
                   onClick={() => handleDeleteService(editingServiceId)}
                   className="text-red-500 hover:text-red-700 text-sm font-medium flex items-center gap-1"
                 >
                   <Trash2 size={16} /> Excluir
                 </button>
               ) : <div></div>}
               
               <div className="flex gap-3">
                  <button 
                    onClick={() => setIsServiceModalOpen(false)}
                    className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800"
                  >
                    Cancelar
                  </button>
                  <button 
                    onClick={handleSaveService}
                    className="px-6 py-2 bg-vitta-primary text-white rounded-lg text-sm font-medium hover:bg-vitta-sidebar flex items-center gap-2"
                  >
                    <Save size={16} /> Salvar
                  </button>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* --- Modal: Nova Categoria --- */}
      {isCategoryModalOpen && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-sm rounded-xl shadow-xl overflow-hidden animate-[fadeIn_0.2s_ease-out]">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-gray-800">Nova Categoria</h3>
              <button onClick={() => setIsCategoryModalOpen(false)}><X size={18} className="text-gray-400" /></button>
            </div>
            <div className="p-4">
               <input 
                 type="text"
                 value={newCategoryName}
                 onChange={(e) => setNewCategoryName(e.target.value)}
                 placeholder="Nome da categoria (ex: Massagens)"
                 className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none mb-4"
                 autoFocus
               />
               <button 
                 onClick={handleAddCategory}
                 disabled={!newCategoryName}
                 className="w-full py-2 bg-vitta-primary text-white rounded-lg hover:bg-vitta-sidebar disabled:opacity-50 transition-colors"
               >
                 Adicionar
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;
