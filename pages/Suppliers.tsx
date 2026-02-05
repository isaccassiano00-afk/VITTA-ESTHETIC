
import React, { useState } from 'react';
import { Phone, Mail, Box, Search, Plus, ExternalLink, AlertCircle, Trash2, Edit2, Save, X, MessageCircle, CheckCircle, XCircle } from 'lucide-react';
import { SUPPLIERS as INITIAL_SUPPLIERS } from '../mockData';
import { Supplier } from '../types';

const Suppliers: React.FC = () => {
  // --- Estados ---
  const [suppliers, setSuppliers] = useState<Supplier[]>(INITIAL_SUPPLIERS);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Todas Categorias');

  // Estados do Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Supplier>>({
    name: '',
    category: 'Cosméticos',
    contactName: '',
    phone: '',
    email: '',
    status: 'active'
  });

  // --- Lógica de Filtro ---
  const filteredSuppliers = suppliers.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.contactName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'Todas Categorias' || s.category === categoryFilter;
    
    return matchesSearch && matchesCategory;
  });

  // --- Ações ---

  const handleOpenWhatsApp = (phone: string) => {
    const cleanPhone = phone.replace(/\D/g, '');
    window.open(`https://wa.me/55${cleanPhone}`, '_blank');
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({
      name: '',
      category: 'Cosméticos',
      contactName: '',
      phone: '',
      email: '',
      status: 'active'
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (supplier: Supplier) => {
    setEditingId(supplier.id);
    setFormData({ ...supplier });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja remover este fornecedor?')) {
      setSuppliers(prev => prev.filter(s => s.id !== id));
      setIsModalOpen(false);
    }
  };

  const handleSave = () => {
    if (!formData.name || !formData.contactName) return;

    if (editingId) {
      setSuppliers(prev => prev.map(s => s.id === editingId ? { ...s, ...formData } as Supplier : s));
    } else {
      const newSupplier: Supplier = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name!,
        category: formData.category!,
        contactName: formData.contactName!,
        phone: formData.phone || '',
        email: formData.email || '',
        lastOrder: new Date().toISOString().split('T')[0], // Data de hoje como placeholder
        status: formData.status as 'active' | 'inactive' || 'active'
      };
      setSuppliers([...suppliers, newSupplier]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="h-full flex flex-col space-y-6 relative">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-vitta-sidebar">Fornecedores</h2>
        <button 
          onClick={handleOpenAdd}
          className="flex items-center gap-2 bg-vitta-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-vitta-sidebar transition-colors shadow-sm"
        >
          <Plus size={16} /> Novo Fornecedor
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex-1 overflow-hidden flex flex-col">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row gap-4 bg-gray-50">
           <div className="relative flex-1 max-w-md">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
             <input 
               type="text" 
               placeholder="Buscar fornecedor ou contato..." 
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-vitta-secondary"
             />
           </div>
           <select 
             value={categoryFilter}
             onChange={(e) => setCategoryFilter(e.target.value)}
             className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 focus:outline-none focus:border-vitta-secondary"
           >
             <option>Todas Categorias</option>
             <option>Cosméticos</option>
             <option>Descartáveis</option>
             <option>Equipamentos</option>
             <option>Serviços</option>
           </select>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto custom-scroll">
          <table className="w-full text-left text-sm">
            <thead className="bg-white text-gray-500 font-medium border-b border-gray-100 sticky top-0 z-10 shadow-sm">
              <tr>
                <th className="px-6 py-4">Empresa</th>
                <th className="px-6 py-4">Categoria</th>
                <th className="px-6 py-4">Contato Principal</th>
                <th className="px-6 py-4">Último Pedido</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredSuppliers.map(sup => (
                <tr key={sup.id} className="hover:bg-vitta-bg/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-vitta-secondary/10 flex items-center justify-center text-vitta-secondary">
                        <Box size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-gray-800">{sup.name}</p>
                        <p className="text-xs text-gray-400">ID: #{sup.id.substring(0,4)}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-gray-100 border border-gray-200 rounded text-xs text-gray-600">{sup.category}</span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-700">{sup.contactName}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <button 
                        onClick={() => handleOpenWhatsApp(sup.phone)}
                        className="flex items-center gap-1 text-[10px] bg-green-50 text-green-700 px-2 py-0.5 rounded-full hover:bg-green-100 border border-green-200 transition-colors"
                        title="Abrir WhatsApp"
                      >
                         <MessageCircle size={10} /> {sup.phone}
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                     {sup.lastOrder ? new Date(sup.lastOrder).toLocaleDateString('pt-BR') : '-'}
                  </td>
                  <td className="px-6 py-4">
                    {sup.status === 'active' ? (
                       <span className="flex items-center gap-1.5 text-vitta-green font-medium text-xs bg-vitta-green/5 px-2 py-1 rounded-full w-fit">
                          <CheckCircle size={12} /> Ativo
                       </span>
                    ) : (
                       <span className="flex items-center gap-1.5 text-gray-400 font-medium text-xs bg-gray-100 px-2 py-1 rounded-full w-fit">
                          <XCircle size={12} /> Inativo
                       </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button 
                         onClick={() => handleOpenEdit(sup)}
                         className="p-1.5 text-gray-400 hover:text-vitta-primary hover:bg-gray-100 rounded-lg transition-colors" 
                         title="Editar"
                       >
                          <Edit2 size={16} />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredSuppliers.length === 0 && (
                 <tr>
                    <td colSpan={6} className="text-center py-12 text-gray-400">Nenhum fornecedor encontrado.</td>
                 </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Footer info */}
        <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center gap-2 text-xs text-gray-500">
           <AlertCircle size={14} />
           <span>Dica: Mantenha os contatos dos fornecedores atualizados para agilizar reposições de estoque.</span>
        </div>
      </div>

      {/* --- Modal: Novo/Editar Fornecedor --- */}
      {isModalOpen && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
           <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-[fadeIn_0.2s_ease-out]">
              <div className="bg-vitta-primary p-4 flex justify-between items-center text-white">
                 <h3 className="font-bold text-lg flex items-center gap-2">
                    <Box size={20} /> {editingId ? 'Editar Fornecedor' : 'Novo Fornecedor'}
                 </h3>
                 <button onClick={() => setIsModalOpen(false)} className="hover:bg-white/20 p-1 rounded-full"><X size={20} /></button>
              </div>
              
              <div className="p-6 space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nome da Empresa</label>
                    <input 
                       value={formData.name}
                       onChange={e => setFormData({...formData, name: e.target.value})}
                       className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none"
                       placeholder="Ex: DermoBeauty Ltda"
                    />
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
                        <select 
                           value={formData.category}
                           onChange={e => setFormData({...formData, category: e.target.value})}
                           className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none bg-white"
                        >
                           <option value="Cosméticos">Cosméticos</option>
                           <option value="Descartáveis">Descartáveis</option>
                           <option value="Equipamentos">Equipamentos</option>
                           <option value="Serviços">Serviços</option>
                           <option value="Outros">Outros</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                        <select 
                           value={formData.status}
                           onChange={e => setFormData({...formData, status: e.target.value as 'active' | 'inactive'})}
                           className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none bg-white"
                        >
                           <option value="active">Ativo</option>
                           <option value="inactive">Inativo</option>
                        </select>
                    </div>
                 </div>

                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Contato</label>
                    <input 
                       value={formData.contactName}
                       onChange={e => setFormData({...formData, contactName: e.target.value})}
                       className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none"
                       placeholder="Ex: Representante João"
                    />
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-sm font-medium text-gray-700 mb-1">Telefone / WhatsApp</label>
                       <input 
                          value={formData.phone}
                          onChange={e => setFormData({...formData, phone: e.target.value})}
                          className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none"
                          placeholder="(00) 00000-0000"
                       />
                    </div>
                    <div>
                       <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                       <input 
                          value={formData.email}
                          onChange={e => setFormData({...formData, email: e.target.value})}
                          className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none"
                          placeholder="pedidos@empresa.com"
                       />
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

export default Suppliers;
