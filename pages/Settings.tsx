
import React, { useState } from 'react';
import { Save, User, MapPin, Clock, Bell, Lock, Building, Upload, Check } from 'lucide-react';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'general' | 'hours' | 'notifications' | 'security'>('general');
  const [isSaved, setIsSaved] = useState(false);

  // --- Estados do Formulário ---
  const [generalInfo, setGeneralInfo] = useState({
    name: 'Vitta Esthetic',
    cnpj: '12.345.678/0001-90',
    email: 'contato@vittaesthetic.com.br',
    phone: '(11) 98888-7777',
    address: 'Av. Paulista, 1000 - Bela Vista',
    city: 'São Paulo',
    state: 'SP'
  });

  const [businessHours, setBusinessHours] = useState([
    { day: 'Segunda-feira', open: '09:00', close: '18:00', isOpen: true },
    { day: 'Terça-feira', open: '09:00', close: '18:00', isOpen: true },
    { day: 'Quarta-feira', open: '09:00', close: '18:00', isOpen: true },
    { day: 'Quinta-feira', open: '09:00', close: '18:00', isOpen: true },
    { day: 'Sexta-feira', open: '09:00', close: '19:00', isOpen: true },
    { day: 'Sábado', open: '09:00', close: '14:00', isOpen: true },
    { day: 'Domingo', open: '00:00', close: '00:00', isOpen: false },
  ]);

  const [notifications, setNotifications] = useState({
    emailReminders: true,
    whatsappReminders: true,
    marketingEmails: false,
    newApptAlert: true
  });

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const toggleDay = (index: number) => {
    const newHours = [...businessHours];
    newHours[index].isOpen = !newHours[index].isOpen;
    setBusinessHours(newHours);
  };

  const updateHour = (index: number, field: 'open' | 'close', value: string) => {
    const newHours = [...businessHours];
    newHours[index] = { ...newHours[index], [field]: value };
    setBusinessHours(newHours);
  };

  return (
    <div className="h-full flex flex-col overflow-hidden relative pb-20">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-vitta-sidebar">Configurações</h2>
        <button 
          onClick={handleSave}
          className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-medium transition-all shadow-sm ${isSaved ? 'bg-vitta-green text-white' : 'bg-vitta-primary text-white hover:bg-vitta-sidebar'}`}
        >
          {isSaved ? <Check size={18} /> : <Save size={18} />}
          {isSaved ? 'Salvo!' : 'Salvar Alterações'}
        </button>
      </div>

      <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 flex overflow-hidden">
        
        {/* Sidebar de Navegação */}
        <div className="w-64 bg-gray-50 border-r border-gray-100 p-4 flex flex-col gap-2">
           <button 
             onClick={() => setActiveTab('general')}
             className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left ${activeTab === 'general' ? 'bg-white text-vitta-primary shadow-sm ring-1 ring-gray-200' : 'text-gray-500 hover:bg-gray-100'}`}
           >
             <Building size={18} /> Dados da Clínica
           </button>
           <button 
             onClick={() => setActiveTab('hours')}
             className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left ${activeTab === 'hours' ? 'bg-white text-vitta-primary shadow-sm ring-1 ring-gray-200' : 'text-gray-500 hover:bg-gray-100'}`}
           >
             <Clock size={18} /> Horários
           </button>
           <button 
             onClick={() => setActiveTab('notifications')}
             className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left ${activeTab === 'notifications' ? 'bg-white text-vitta-primary shadow-sm ring-1 ring-gray-200' : 'text-gray-500 hover:bg-gray-100'}`}
           >
             <Bell size={18} /> Notificações
           </button>
           <button 
             onClick={() => setActiveTab('security')}
             className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left ${activeTab === 'security' ? 'bg-white text-vitta-primary shadow-sm ring-1 ring-gray-200' : 'text-gray-500 hover:bg-gray-100'}`}
           >
             <Lock size={18} /> Segurança
           </button>
        </div>

        {/* Área de Conteúdo */}
        <div className="flex-1 p-8 overflow-y-auto custom-scroll">
           
           {/* --- ABA GERAL --- */}
           {activeTab === 'general' && (
             <div className="max-w-2xl space-y-6 animate-[fadeIn_0.2s]">
                <div className="flex items-center gap-6 pb-6 border-b border-gray-100">
                   <div className="w-24 h-24 bg-vitta-bg rounded-full border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:border-vitta-secondary hover:text-vitta-secondary transition-colors">
                      <Upload size={24} />
                      <span className="text-[10px] mt-1 font-medium">Alterar Logo</span>
                   </div>
                   <div>
                      <h3 className="font-bold text-lg text-gray-800">Identidade Visual</h3>
                      <p className="text-sm text-gray-500">Essa logo aparecerá em relatórios e no sistema.</p>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Estabelecimento</label>
                      <input 
                        value={generalInfo.name}
                        onChange={e => setGeneralInfo({...generalInfo, name: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none"
                      />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">CNPJ / CPF</label>
                      <input 
                        value={generalInfo.cnpj}
                        onChange={e => setGeneralInfo({...generalInfo, cnpj: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none"
                      />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Telefone / WhatsApp</label>
                      <input 
                        value={generalInfo.phone}
                        onChange={e => setGeneralInfo({...generalInfo, phone: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none"
                      />
                   </div>
                   <div className="col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email de Contato</label>
                      <input 
                        value={generalInfo.email}
                        onChange={e => setGeneralInfo({...generalInfo, email: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none"
                      />
                   </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                   <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><MapPin size={18} /> Endereço</h4>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2">
                         <label className="block text-sm font-medium text-gray-700 mb-1">Logradouro</label>
                         <input 
                           value={generalInfo.address}
                           onChange={e => setGeneralInfo({...generalInfo, address: e.target.value})}
                           className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none"
                         />
                      </div>
                      <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">Cidade</label>
                         <input 
                           value={generalInfo.city}
                           onChange={e => setGeneralInfo({...generalInfo, city: e.target.value})}
                           className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none"
                         />
                      </div>
                      <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                         <input 
                           value={generalInfo.state}
                           onChange={e => setGeneralInfo({...generalInfo, state: e.target.value})}
                           className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none"
                         />
                      </div>
                   </div>
                </div>
             </div>
           )}

           {/* --- ABA HORÁRIOS --- */}
           {activeTab === 'hours' && (
             <div className="max-w-2xl animate-[fadeIn_0.2s]">
                <h3 className="font-bold text-lg text-gray-800 mb-2">Horário de Funcionamento</h3>
                <p className="text-sm text-gray-500 mb-6">Defina os horários em que os clientes podem agendar serviços online.</p>

                <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                   {businessHours.map((item, index) => (
                      <div key={item.day} className="flex items-center justify-between py-2 border-b border-gray-200 last:border-0">
                         <div className="flex items-center gap-3 w-40">
                            <input 
                              type="checkbox" 
                              checked={item.isOpen}
                              onChange={() => toggleDay(index)}
                              className="w-4 h-4 text-vitta-primary rounded focus:ring-vitta-primary border-gray-300 cursor-pointer"
                            />
                            <span className={`text-sm font-medium ${item.isOpen ? 'text-gray-700' : 'text-gray-400'}`}>{item.day}</span>
                         </div>
                         
                         {item.isOpen ? (
                            <div className="flex items-center gap-2">
                               <input 
                                 type="time" 
                                 value={item.open}
                                 onChange={(e) => updateHour(index, 'open', e.target.value)}
                                 className="p-1.5 border border-gray-300 rounded text-sm text-gray-600 focus:border-vitta-secondary outline-none"
                               />
                               <span className="text-gray-400 text-xs">até</span>
                               <input 
                                 type="time" 
                                 value={item.close}
                                 onChange={(e) => updateHour(index, 'close', e.target.value)}
                                 className="p-1.5 border border-gray-300 rounded text-sm text-gray-600 focus:border-vitta-secondary outline-none"
                               />
                            </div>
                         ) : (
                            <span className="text-xs font-bold text-gray-400 bg-gray-200 px-3 py-1 rounded-full uppercase">Fechado</span>
                         )}
                      </div>
                   ))}
                </div>
             </div>
           )}

           {/* --- ABA NOTIFICAÇÕES --- */}
           {activeTab === 'notifications' && (
             <div className="max-w-2xl animate-[fadeIn_0.2s] space-y-6">
                <div>
                   <h3 className="font-bold text-lg text-gray-800 mb-2">Preferências de Contato</h3>
                   <p className="text-sm text-gray-500 mb-6">Escolha como o sistema deve interagir automaticamente com seus clientes.</p>
                </div>

                <div className="space-y-4">
                   <div className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-vitta-secondary transition-colors">
                      <div>
                         <p className="font-medium text-gray-800">Lembretes por Email</p>
                         <p className="text-xs text-gray-500">Enviar email 24h antes do agendamento.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" checked={notifications.emailReminders} onChange={() => setNotifications({...notifications, emailReminders: !notifications.emailReminders})} className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-vitta-secondary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-vitta-green"></div>
                      </label>
                   </div>

                   <div className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-vitta-secondary transition-colors">
                      <div>
                         <p className="font-medium text-gray-800">Lembretes por WhatsApp</p>
                         <p className="text-xs text-gray-500">Integração via API (requer configuração).</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" checked={notifications.whatsappReminders} onChange={() => setNotifications({...notifications, whatsappReminders: !notifications.whatsappReminders})} className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-vitta-secondary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-vitta-green"></div>
                      </label>
                   </div>
                   
                   <div className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-vitta-secondary transition-colors">
                      <div>
                         <p className="font-medium text-gray-800">Emails de Marketing</p>
                         <p className="text-xs text-gray-500">Enviar promoções e novidades automaticamente.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" checked={notifications.marketingEmails} onChange={() => setNotifications({...notifications, marketingEmails: !notifications.marketingEmails})} className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-vitta-secondary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-vitta-green"></div>
                      </label>
                   </div>
                </div>
             </div>
           )}

           {/* --- ABA SEGURANÇA --- */}
           {activeTab === 'security' && (
             <div className="max-w-2xl animate-[fadeIn_0.2s]">
                <h3 className="font-bold text-lg text-gray-800 mb-6">Segurança da Conta</h3>
                
                <div className="p-6 bg-gray-50 rounded-xl border border-gray-100 space-y-4">
                   <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Alterar Senha</h4>
                   <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Senha Atual</label>
                      <input type="password" className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none" />
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">Nova Senha</label>
                         <input type="password" className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none" />
                      </div>
                      <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">Confirmar Nova Senha</label>
                         <input type="password" className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none" />
                      </div>
                   </div>
                </div>

                <div className="mt-6 p-4 border border-red-100 bg-red-50 rounded-xl flex items-center justify-between">
                   <div>
                      <p className="font-bold text-red-800">Zona de Perigo</p>
                      <p className="text-xs text-red-600">Essas ações são irreversíveis.</p>
                   </div>
                   <button className="px-4 py-2 bg-white border border-red-200 text-red-600 text-sm font-bold rounded-lg hover:bg-red-100 transition-colors">
                      Excluir Conta
                   </button>
                </div>
             </div>
           )}

        </div>
      </div>
    </div>
  );
};

export default Settings;
