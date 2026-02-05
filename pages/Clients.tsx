
import React, { useState, useEffect } from 'react';
import { Search, MoreVertical, MessageCircle, Calendar, FileText, Clock, Star, XCircle, Plus, Edit2, Save, X, Phone, User, Check, MapPin, Activity, Pill, Gift, AlertCircle } from 'lucide-react';
import { CLIENTS as INITIAL_CLIENTS, APPOINTMENTS, SERVICES, PROFESSIONALS } from '../mockData';
import { Client, Service, Professional } from '../types';

const Clients: React.FC = () => {
  // --- Estados Principais ---
  const [clients, setClients] = useState<Client[]>(INITIAL_CLIENTS);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // --- Estados de Edição/Modal ---
  const [isNewClientModalOpen, setIsNewClientModalOpen] = useState(false);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
  
  // Estado do Modal de Cadastro (Abas e Dados)
  const [registrationTab, setRegistrationTab] = useState<'personal' | 'address' | 'anamnesis'>('personal');
  const [newClientData, setNewClientData] = useState({
    name: '',
    email: '',
    phone: '',
    cpf: '',
    birthDate: '',
    gender: '',
    zipCode: '',
    address: '',
    number: '',
    neighborhood: '',
    city: '',
    referralSource: '',
    allergies: '',
    medications: '',
    medicalHistory: ''
  });

  // Edição do Perfil
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState<Partial<Client>>({});

  // Edição de Notas
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [notesText, setNotesText] = useState('');

  // Formulário de Agendamento Rápido
  const [apptForm, setApptForm] = useState({
    serviceId: '',
    professionalId: '',
    date: new Date().toISOString().split('T')[0],
    time: '09:00'
  });

  // --- Lógica de Filtro ---
  const filteredClients = clients.filter(client => 
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.phone.includes(searchTerm) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --- Handlers Auxiliares ---

  const getStatusBadge = (status: Client['status']) => {
    switch(status) {
      case 'active': return <span className="px-2 py-1 text-[10px] uppercase font-bold text-vitta-green bg-vitta-green/10 rounded-full">Ativo</span>;
      case 'risk': return <span className="px-2 py-1 text-[10px] uppercase font-bold text-vitta-orange bg-vitta-orange/10 rounded-full">Risco</span>;
      case 'churn': return <span className="px-2 py-1 text-[10px] uppercase font-bold text-vitta-red bg-vitta-red/10 rounded-full">Inativo</span>;
      default: return null;
    }
  };

  const getClientHistory = (clientId: string) => {
    return APPOINTMENTS.filter(a => a.clientId === clientId).sort((a, b) => {
      return new Date(b.date + 'T' + b.time).getTime() - new Date(a.date + 'T' + a.time).getTime();
    });
  };

  // --- Máscaras e Formatação ---
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === 'phone') {
      formattedValue = value.replace(/\D/g, '').replace(/^(\d{2})(\d)/g, '($1) $2').replace(/(\d)(\d{4})$/, '$1-$2').slice(0, 15);
    }
    if (name === 'cpf') {
      formattedValue = value.replace(/\D/g, '').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2').slice(0, 14);
    }
    if (name === 'zipCode') {
      formattedValue = value.replace(/\D/g, '').replace(/^(\d{5})(\d)/, '$1-$2').slice(0, 9);
    }

    setNewClientData(prev => ({ ...prev, [name]: formattedValue }));
  };

  // --- Ações ---

  const handleOpenWhatsApp = (phone: string) => {
    const cleanPhone = phone.replace(/\D/g, '');
    window.open(`https://wa.me/55${cleanPhone}`, '_blank');
  };

  const handleSaveNewClient = () => {
    // Validação básica
    if (!newClientData.name || !newClientData.phone) {
      alert("Nome e Telefone são obrigatórios.");
      return;
    }

    // Compila as informações extras nas notas para persistência (mock)
    const compiledNotes = `
      CPF: ${newClientData.cpf}
      Nascimento: ${newClientData.birthDate}
      Endereço: ${newClientData.address}, ${newClientData.number} - ${newClientData.city}
      Alergias: ${newClientData.allergies}
      Medicamentos: ${newClientData.medications}
    `.trim();

    const newClient: Client = {
      id: Math.random().toString(36).substr(2, 9),
      name: newClientData.name,
      email: newClientData.email,
      phone: newClientData.phone,
      lastVisit: new Date().toISOString().split('T')[0],
      visits: 0,
      status: 'active',
      notes: compiledNotes
    };

    setClients([newClient, ...clients]);
    
    // Reset Form
    setNewClientData({
        name: '', email: '', phone: '', cpf: '', birthDate: '', gender: '',
        zipCode: '', address: '', number: '', neighborhood: '', city: '',
        referralSource: '', allergies: '', medications: '', medicalHistory: ''
    });
    setRegistrationTab('personal');
    setIsNewClientModalOpen(false);
    setSelectedClient(newClient);
  };

  const startEditingProfile = () => {
    if (selectedClient) {
      setProfileForm({ ...selectedClient });
      setIsEditingProfile(true);
    }
  };

  const saveProfile = () => {
    if (selectedClient && profileForm.id) {
      const updatedClient = { ...selectedClient, ...profileForm } as Client;
      
      setClients(prev => prev.map(c => c.id === updatedClient.id ? updatedClient : c));
      setSelectedClient(updatedClient);
      setIsEditingProfile(false);
    }
  };

  const startEditingNotes = () => {
    if (selectedClient) {
      setNotesText(selectedClient.notes || '');
      setIsEditingNotes(true);
    }
  };

  const saveNotes = () => {
    if (selectedClient) {
      const updatedClient = { ...selectedClient, notes: notesText };
      setClients(prev => prev.map(c => c.id === updatedClient.id ? updatedClient : c));
      setSelectedClient(updatedClient);
      setIsEditingNotes(false);
    }
  };

  const handleQuickSchedule = () => {
    alert(`Agendamento criado com sucesso para ${selectedClient?.name}!\nServiço ID: ${apptForm.serviceId}\nData: ${apptForm.date} às ${apptForm.time}`);
    setIsAppointmentModalOpen(false);
  };

  useEffect(() => {
    setIsEditingProfile(false);
    setIsEditingNotes(false);
  }, [selectedClient?.id]);

  return (
    <div className="flex h-full gap-6 overflow-hidden relative">
      
      {/* List Panel */}
      <div className={`flex-1 bg-vitta-card rounded-xl shadow-sm border border-vitta-text/20 flex flex-col ${selectedClient ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-4 border-b border-gray-100 flex justify-between items-center gap-4">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar cliente por nome, telefone..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-vitta-secondary bg-white text-sm transition-all"
            />
          </div>
          <button 
            onClick={() => setIsNewClientModalOpen(true)}
            className="bg-vitta-primary text-white text-sm px-4 py-2 rounded-lg hover:bg-vitta-sidebar transition flex items-center gap-2 whitespace-nowrap shadow-sm"
          >
            <Plus size={16} /> Novo
          </button>
        </div>
        <div className="flex-1 overflow-y-auto custom-scroll">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-xs text-gray-500 uppercase sticky top-0 z-10">
              <tr>
                <th className="px-6 py-3">Nome</th>
                <th className="px-6 py-3">Contato</th>
                <th className="px-6 py-3 hidden lg:table-cell">Última Visita</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {filteredClients.map(client => (
                <tr 
                  key={client.id} 
                  onClick={() => setSelectedClient(client)}
                  className={`cursor-pointer hover:bg-vitta-bg/50 transition-colors ${selectedClient?.id === client.id ? 'bg-vitta-bg border-l-4 border-l-vitta-secondary' : 'border-l-4 border-l-transparent'}`}
                >
                  <td className="px-6 py-4 font-medium text-gray-800">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-vitta-secondary text-white flex items-center justify-center text-xs font-bold">
                        {client.name.substring(0,2).toUpperCase()}
                      </div>
                      {client.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    <div className="flex flex-col">
                      <span>{client.phone}</span>
                      <span className="text-xs text-gray-400 truncate max-w-[150px]">{client.email}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-500 hidden lg:table-cell">{new Date(client.lastVisit).toLocaleDateString('pt-BR')}</td>
                  <td className="px-6 py-4">{getStatusBadge(client.status)}</td>
                  <td className="px-6 py-4 text-right text-gray-400"><MoreVertical size={16} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Panel */}
      {selectedClient && (
        <div className="w-full md:w-[400px] bg-white border-l border-gray-200 shadow-xl flex flex-col h-full z-20 absolute right-0 top-0 bottom-0 md:relative md:border md:rounded-xl md:shadow-sm animate-[slideInRight_0.2s_ease-out]">
           
           {/* Header do Painel */}
           <div className="p-6 bg-vitta-bg border-b border-gray-100 relative group">
             <button onClick={() => setSelectedClient(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 md:hidden">
               <XCircle size={24} />
             </button>
             
             {!isEditingProfile && (
                <button 
                  onClick={startEditingProfile}
                  className="absolute top-4 right-4 md:right-4 p-2 bg-white rounded-full shadow-sm text-gray-500 hover:text-vitta-primary opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Editar Perfil"
                >
                   <Edit2 size={16} />
                </button>
             )}

             <div className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-vitta-secondary text-white text-2xl flex items-center justify-center mb-3 shadow-md border-4 border-white">
                  {selectedClient.name.substring(0,2).toUpperCase()}
                </div>
                
                {isEditingProfile ? (
                   <div className="w-full space-y-2 animate-[fadeIn_0.2s]">
                      <input 
                        value={profileForm.name} 
                        onChange={e => setProfileForm({...profileForm, name: e.target.value})}
                        className="w-full text-center font-bold text-lg bg-white border border-vitta-secondary rounded p-1 focus:outline-none"
                      />
                      <input 
                        value={profileForm.email} 
                        onChange={e => setProfileForm({...profileForm, email: e.target.value})}
                        className="w-full text-center text-sm text-gray-500 bg-white border border-gray-200 rounded p-1 focus:outline-none"
                      />
                   </div>
                ) : (
                   <>
                      <h3 className="text-lg font-bold text-vitta-sidebar text-center">{selectedClient.name}</h3>
                      <p className="text-sm text-gray-500">{selectedClient.email}</p>
                   </>
                )}
                
                <div className="flex gap-2 mt-4 w-full">
                  <button 
                    onClick={() => handleOpenWhatsApp(selectedClient.phone)}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-vitta-green text-white text-xs font-semibold rounded-lg hover:bg-green-600 transition shadow-sm"
                  >
                    <MessageCircle size={16} /> WhatsApp
                  </button>
                  <button 
                    onClick={() => setIsAppointmentModalOpen(true)}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-vitta-primary text-white text-xs font-semibold rounded-lg hover:bg-vitta-sidebar transition shadow-sm"
                  >
                    <Calendar size={16} /> Agendar
                  </button>
                </div>
             </div>
           </div>
           
           <div className="p-6 overflow-y-auto flex-1 space-y-8 custom-scroll">
             <div>
               <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex justify-between items-center">
                 Dados Pessoais
                 {isEditingProfile && (
                    <div className="flex gap-2">
                       <button onClick={() => setIsEditingProfile(false)} className="text-red-500 hover:bg-red-50 p-1 rounded"><X size={14} /></button>
                       <button onClick={saveProfile} className="text-green-600 hover:bg-green-50 p-1 rounded"><Check size={14} /></button>
                    </div>
                 )}
               </h4>
               
               <div className="space-y-3 text-sm bg-gray-50 p-4 rounded-xl border border-gray-100">
                 <div className="flex justify-between border-b border-gray-200 pb-2 items-center">
                    <span className="text-gray-500">Telefone:</span>
                    {isEditingProfile ? (
                       <input 
                         value={profileForm.phone} 
                         onChange={e => setProfileForm({...profileForm, phone: e.target.value})}
                         className="text-right bg-white border border-gray-300 rounded px-1 w-32 focus:border-vitta-secondary outline-none"
                       />
                    ) : (
                       <span className="text-gray-800 font-medium">{selectedClient.phone}</span>
                    )}
                 </div>
                 <div className="flex justify-between border-b border-gray-200 pb-2 items-center">
                    <span className="text-gray-500">Nascimento:</span>
                    {isEditingProfile ? (
                        <input type="date" className="bg-white border border-gray-300 rounded px-1 text-xs" />
                    ) : (
                        <span className="text-gray-800 font-medium">12/05/1990</span>
                    )}
                 </div>
                 <div className="flex justify-between items-center">
                    <span className="text-gray-500">CPF:</span>
                    {isEditingProfile ? (
                        <input placeholder="000.000.000-00" className="text-right bg-white border border-gray-300 rounded px-1 w-32 text-xs" />
                    ) : (
                        <span className="text-gray-800 font-medium">***.***.***-**</span>
                    )}
                 </div>
               </div>
             </div>

             <div>
               <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                    <Clock size={14} /> Histórico
                  </h4>
                  <span className="text-[10px] text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                    {getClientHistory(selectedClient.id).length}
                  </span>
               </div>

               {getClientHistory(selectedClient.id).length > 0 ? (
                 <div className="border-l-2 border-gray-200 pl-4 space-y-6">
                   {getClientHistory(selectedClient.id).map(app => {
                      const service = SERVICES.find(s => s.id === app.serviceId);
                      const professional = PROFESSIONALS.find(p => p.id === app.professionalId);
                      return (
                        <div key={app.id} className="relative group">
                          <div className={`absolute -left-[21px] top-1.5 w-3 h-3 rounded-full border-2 border-white transition-colors ${
                              app.status === 'Confirmado' ? 'bg-vitta-green' : 
                              app.status === 'Pendente' ? 'bg-vitta-yellow' : 'bg-gray-300'
                          }`}></div>
                          
                          <div className="flex flex-col gap-1">
                             <div className="flex justify-between items-start">
                               <p className="text-sm font-bold text-vitta-sidebar leading-tight">{service?.name}</p>
                               <span className="text-[10px] px-1.5 py-0.5 bg-gray-100 rounded text-gray-500">{app.status}</span>
                             </div>
                             <p className="text-xs text-gray-500">
                               {new Date(app.date).toLocaleDateString('pt-BR')} às {app.time}
                             </p>
                             <div className="flex items-center justify-between mt-1">
                                <div className="flex items-center gap-1.5 bg-gray-50 w-fit px-2 py-1 rounded-full">
                                    <div className="w-4 h-4 rounded-full bg-vitta-secondary text-white text-[8px] flex items-center justify-center">
                                        {professional?.avatar}
                                    </div>
                                    <span className="text-[10px] text-gray-600 font-medium">{professional?.name}</span>
                                </div>
                             </div>
                          </div>
                        </div>
                      );
                   })}
                 </div>
               ) : (
                 <div className="text-center py-6 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                    <p className="text-xs text-gray-400">Nenhum serviço registrado.</p>
                 </div>
               )}
             </div>

             <div>
               <div className="flex items-center justify-between mb-2">
                 <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                    <FileText size={14} /> Notas Internas
                 </h4>
                 {!isEditingNotes ? (
                    <button onClick={startEditingNotes} className="text-[10px] text-vitta-primary hover:underline font-medium flex items-center gap-1">
                       <Edit2 size={10} /> Editar
                    </button>
                 ) : (
                    <div className="flex gap-2">
                       <button onClick={() => setIsEditingNotes(false)} className="text-xs text-gray-400 hover:text-gray-600">Cancelar</button>
                       <button onClick={saveNotes} className="text-xs text-vitta-green font-bold hover:underline">Salvar</button>
                    </div>
                 )}
               </div>
               
               {isEditingNotes ? (
                  <textarea 
                     value={notesText}
                     onChange={(e) => setNotesText(e.target.value)}
                     className="w-full h-32 p-3 text-sm border border-vitta-secondary rounded-xl focus:outline-none focus:ring-1 focus:ring-vitta-secondary bg-yellow-50/50"
                     placeholder="Adicione observações sobre o cliente..."
                     autoFocus
                  />
               ) : (
                  <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100 shadow-sm relative group min-h-[80px]">
                    <div className="absolute top-0 right-0 w-6 h-6 bg-yellow-100/50 rounded-bl-xl"></div>
                    <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed font-serif">
                      {selectedClient.notes 
                        ? selectedClient.notes 
                        : <span className="text-gray-400 italic">Nenhuma observação registrada.</span>}
                    </p>
                  </div>
               )}
             </div>
           </div>
        </div>
      )}

      {/* --- Modal: Novo Cliente (COMPLETO) --- */}
      {isNewClientModalOpen && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
           <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden animate-[fadeIn_0.2s_ease-out] flex flex-col max-h-[90vh]">
              {/* Header */}
              <div className="bg-vitta-primary p-4 flex justify-between items-center text-white shrink-0">
                 <h3 className="font-bold text-lg flex items-center gap-2">
                    <User size={20} /> Cadastro Completo de Cliente
                 </h3>
                 <button onClick={() => setIsNewClientModalOpen(false)} className="hover:bg-white/20 p-1 rounded-full"><X size={20} /></button>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-gray-200 shrink-0 bg-gray-50 px-6 pt-2">
                 <button 
                   onClick={() => setRegistrationTab('personal')}
                   className={`pb-3 px-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${registrationTab === 'personal' ? 'border-vitta-primary text-vitta-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                 >
                   <User size={16} /> Dados Pessoais
                 </button>
                 <button 
                   onClick={() => setRegistrationTab('address')}
                   className={`pb-3 px-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${registrationTab === 'address' ? 'border-vitta-primary text-vitta-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                 >
                   <MapPin size={16} /> Endereço
                 </button>
                 <button 
                   onClick={() => setRegistrationTab('anamnesis')}
                   className={`pb-3 px-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${registrationTab === 'anamnesis' ? 'border-vitta-primary text-vitta-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                 >
                   <Activity size={16} /> Anamnese Express
                 </button>
              </div>

              {/* Form Body - Scrollable */}
              <div className="p-6 overflow-y-auto custom-scroll flex-1">
                 
                 {/* ABA 1: DADOS PESSOAIS */}
                 {registrationTab === 'personal' && (
                    <div className="space-y-4 animate-[fadeIn_0.2s]">
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="md:col-span-2">
                             <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo *</label>
                             <input 
                               name="name" 
                               value={newClientData.name} 
                               onChange={handleInputChange}
                               className="w-full p-2.5 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none" 
                               placeholder="Ex: Maria Silva" 
                             />
                          </div>
                          <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">CPF</label>
                             <input 
                               name="cpf" 
                               value={newClientData.cpf}
                               onChange={handleInputChange} 
                               maxLength={14}
                               className="w-full p-2.5 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none" 
                               placeholder="000.000.000-00" 
                             />
                          </div>
                          <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">Data de Nascimento</label>
                             <input 
                               name="birthDate" 
                               type="date"
                               value={newClientData.birthDate}
                               onChange={handleInputChange} 
                               className="w-full p-2.5 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none text-gray-600" 
                             />
                          </div>
                          <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">Celular / WhatsApp *</label>
                             <input 
                               name="phone" 
                               value={newClientData.phone}
                               onChange={handleInputChange} 
                               className="w-full p-2.5 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none" 
                               placeholder="(11) 99999-9999" 
                             />
                          </div>
                          <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                             <input 
                               name="email" 
                               type="email"
                               value={newClientData.email}
                               onChange={handleInputChange} 
                               className="w-full p-2.5 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none" 
                               placeholder="cliente@email.com" 
                             />
                          </div>
                          <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">Gênero</label>
                             <select 
                               name="gender"
                               value={newClientData.gender}
                               onChange={handleInputChange} 
                               className="w-full p-2.5 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none bg-white"
                             >
                                <option value="">Selecione...</option>
                                <option value="Feminino">Feminino</option>
                                <option value="Masculino">Masculino</option>
                                <option value="Outro">Outro</option>
                             </select>
                          </div>
                          <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">Origem (Como conheceu?)</label>
                             <select 
                               name="referralSource"
                               value={newClientData.referralSource}
                               onChange={handleInputChange} 
                               className="w-full p-2.5 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none bg-white"
                             >
                                <option value="">Selecione...</option>
                                <option value="Instagram">Instagram</option>
                                <option value="Google">Google</option>
                                <option value="Indicação">Indicação de Amigo</option>
                                <option value="Passante">Passou na frente</option>
                             </select>
                          </div>
                       </div>
                    </div>
                 )}

                 {/* ABA 2: ENDEREÇO */}
                 {registrationTab === 'address' && (
                    <div className="space-y-4 animate-[fadeIn_0.2s]">
                       <div className="grid grid-cols-4 gap-4">
                          <div className="col-span-1">
                             <label className="block text-sm font-medium text-gray-700 mb-1">CEP</label>
                             <input 
                               name="zipCode" 
                               value={newClientData.zipCode}
                               onChange={handleInputChange} 
                               placeholder="00000-000"
                               className="w-full p-2.5 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none" 
                             />
                          </div>
                          <div className="col-span-3">
                             <label className="block text-sm font-medium text-gray-700 mb-1">Endereço</label>
                             <input 
                               name="address" 
                               value={newClientData.address}
                               onChange={handleInputChange} 
                               placeholder="Rua, Avenida..."
                               className="w-full p-2.5 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none" 
                             />
                          </div>
                       </div>
                       <div className="grid grid-cols-4 gap-4">
                          <div className="col-span-1">
                             <label className="block text-sm font-medium text-gray-700 mb-1">Número</label>
                             <input 
                               name="number" 
                               value={newClientData.number}
                               onChange={handleInputChange} 
                               className="w-full p-2.5 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none" 
                             />
                          </div>
                          <div className="col-span-2">
                             <label className="block text-sm font-medium text-gray-700 mb-1">Bairro</label>
                             <input 
                               name="neighborhood" 
                               value={newClientData.neighborhood}
                               onChange={handleInputChange} 
                               className="w-full p-2.5 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none" 
                             />
                          </div>
                          <div className="col-span-1">
                             <label className="block text-sm font-medium text-gray-700 mb-1">Cidade</label>
                             <input 
                               name="city" 
                               value={newClientData.city}
                               onChange={handleInputChange} 
                               className="w-full p-2.5 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none" 
                             />
                          </div>
                       </div>
                    </div>
                 )}

                 {/* ABA 3: ANAMNESE */}
                 {registrationTab === 'anamnesis' && (
                    <div className="space-y-4 animate-[fadeIn_0.2s]">
                       <div className="p-4 bg-yellow-50 border border-yellow-100 rounded-lg mb-4">
                          <p className="text-xs text-yellow-800 flex items-center gap-2">
                             <AlertCircle size={16} />
                             Atenção: Estas informações são cruciais para a segurança dos procedimentos.
                          </p>
                       </div>
                       
                       <div>
                          <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                             <AlertCircle size={16} className="text-vitta-red" /> Alergias Conhecidas
                          </label>
                          <textarea 
                             name="allergies"
                             value={newClientData.allergies}
                             onChange={handleInputChange} 
                             rows={2}
                             placeholder="Ex: Iodo, Ácido Salicílico, Frutos do Mar..."
                             className="w-full p-2.5 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none resize-none"
                          />
                       </div>

                       <div>
                          <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                             <Pill size={16} className="text-vitta-primary" /> Uso de Medicamentos Contínuos
                          </label>
                          <textarea 
                             name="medications"
                             value={newClientData.medications}
                             onChange={handleInputChange} 
                             rows={2}
                             placeholder="Ex: Roacutan, Anticoncepcional..."
                             className="w-full p-2.5 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none resize-none"
                          />
                       </div>

                       <div>
                          <label className="text-sm font-medium text-gray-700 mb-1">Observações Gerais</label>
                          <textarea 
                             name="medicalHistory"
                             value={newClientData.medicalHistory}
                             onChange={handleInputChange} 
                             rows={3}
                             placeholder="Histórico de cirurgias, gestante, etc..."
                             className="w-full p-2.5 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none resize-none"
                          />
                       </div>
                    </div>
                 )}
              </div>
                 
              {/* Footer */}
              <div className="p-4 bg-gray-50 border-t border-gray-200 shrink-0 flex justify-between items-center">
                 <div className="text-xs text-gray-400">
                    * Campos obrigatórios
                 </div>
                 <div className="flex gap-3">
                    <button 
                       onClick={() => setIsNewClientModalOpen(false)} 
                       className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                       Cancelar
                    </button>
                    {registrationTab !== 'anamnesis' ? (
                       <button 
                          onClick={() => {
                             if (registrationTab === 'personal') setRegistrationTab('address');
                             else if (registrationTab === 'address') setRegistrationTab('anamnesis');
                          }}
                          className="px-6 py-2 bg-vitta-secondary text-white rounded-lg text-sm font-medium hover:bg-vitta-primary shadow-sm"
                       >
                          Próximo
                       </button>
                    ) : (
                       <button 
                          onClick={handleSaveNewClient} 
                          className="px-6 py-2 bg-vitta-primary text-white rounded-lg text-sm font-medium hover:bg-vitta-sidebar shadow-sm flex items-center gap-2"
                       >
                          <Check size={16} /> Finalizar Cadastro
                       </button>
                    )}
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* --- Modal: Agendamento Rápido --- */}
      {isAppointmentModalOpen && selectedClient && (
         <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
            <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden animate-[fadeIn_0.2s_ease-out]">
               <div className="bg-vitta-secondary p-4 flex justify-between items-center text-white">
                 <h3 className="font-bold flex items-center gap-2">
                    <Calendar size={18} /> Novo Agendamento
                 </h3>
                 <button onClick={() => setIsAppointmentModalOpen(false)} className="hover:bg-white/20 p-1 rounded-full"><X size={18} /></button>
              </div>
              
              <div className="p-5 space-y-4">
                 <div className="bg-gray-50 p-3 rounded-lg border border-gray-100 mb-2">
                    <p className="text-xs text-gray-500 uppercase font-bold">Cliente</p>
                    <p className="font-bold text-gray-800">{selectedClient.name}</p>
                 </div>

                 <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Serviço</label>
                    <select 
                       className="w-full p-2 border border-gray-300 rounded-lg text-sm bg-white"
                       value={apptForm.serviceId}
                       onChange={e => setApptForm({...apptForm, serviceId: e.target.value})}
                    >
                       <option value="">Selecione...</option>
                       {SERVICES.map(s => <option key={s.id} value={s.id}>{s.name} - R$ {s.price}</option>)}
                    </select>
                 </div>

                 <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Profissional</label>
                    <select 
                       className="w-full p-2 border border-gray-300 rounded-lg text-sm bg-white"
                       value={apptForm.professionalId}
                       onChange={e => setApptForm({...apptForm, professionalId: e.target.value})}
                    >
                       <option value="">Selecione...</option>
                       {PROFESSIONALS.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                 </div>

                 <div className="grid grid-cols-2 gap-3">
                    <div>
                       <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Data</label>
                       <input 
                          type="date" 
                          className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                          value={apptForm.date}
                          onChange={e => setApptForm({...apptForm, date: e.target.value})}
                       />
                    </div>
                    <div>
                       <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Horário</label>
                       <input 
                          type="time" 
                          className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                          value={apptForm.time}
                          onChange={e => setApptForm({...apptForm, time: e.target.value})}
                       />
                    </div>
                 </div>

                 <button 
                    onClick={handleQuickSchedule}
                    disabled={!apptForm.serviceId || !apptForm.professionalId}
                    className="w-full py-3 bg-vitta-primary text-white rounded-lg font-bold hover:bg-vitta-sidebar transition shadow-md mt-2 disabled:opacity-50"
                 >
                    Confirmar Agendamento
                 </button>
              </div>
            </div>
         </div>
      )}

      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default Clients;
