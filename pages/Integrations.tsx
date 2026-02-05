
import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Clock, Smartphone, RefreshCw, QrCode, Loader2, MessageCircle, AlertCircle, LogOut, ShieldCheck, Wifi, Activity } from 'lucide-react';
import { INTEGRATION_LOGS } from '../mockData';

const Integrations: React.FC = () => {
  // Estados da Máquina de Conexão: 'disconnected' | 'generating' | 'qrcode' | 'connecting' | 'connected'
  const [connectionStatus, setConnectionStatus] = useState<'disconnected' | 'generating' | 'qrcode' | 'connecting' | 'connected'>('disconnected');
  const [logs, setLogs] = useState(INTEGRATION_LOGS);

  // Simulação do Fluxo de Conexão
  const handleStartConnection = () => {
    setConnectionStatus('generating');
    // Simula tempo de buscar sessão no backend
    setTimeout(() => {
      setConnectionStatus('qrcode');
    }, 2000);
  };

  // Simulação automática de "Leitura do QR Code" para demonstração
  // Em produção, isso seria via WebSocket ouvindo o evento 'authenticated'
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    if (connectionStatus === 'qrcode') {
        // Simula o usuário demorando 5 segundos para ler o QR Code
        timeout = setTimeout(() => {
            setConnectionStatus('connecting');
            // Simula tempo de handshake final
            setTimeout(() => {
                setConnectionStatus('connected');
            }, 2000);
        }, 5000);
    }
    return () => clearTimeout(timeout);
  }, [connectionStatus]);

  const handleDisconnect = () => {
    if (confirm('Tem certeza? Isso irá parar o envio automático de lembretes.')) {
        setConnectionStatus('disconnected');
    }
  };

  return (
    <div className="h-full flex flex-col space-y-6 pb-20 overflow-y-auto custom-scroll">
      
      <div className="flex flex-col md:flex-row gap-6">
        
        {/* Painel Principal de Conexão WhatsApp */}
        <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 p-8 flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[400px]">
            
            {/* Background Decorativo */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-vitta-green to-emerald-600"></div>
            <div className="absolute -right-10 -top-10 opacity-5 pointer-events-none">
                <MessageCircle size={200} />
            </div>

            {/* --- ESTADO: DESCONECTADO --- */}
            {connectionStatus === 'disconnected' && (
                <div className="max-w-md space-y-6 animate-[fadeIn_0.3s]">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-gray-400 mb-4">
                        <Smartphone size={40} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800">Conectar WhatsApp</h2>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        Escaneie o QR Code para vincular seu WhatsApp Business. 
                        Isso permitirá que o sistema envie <strong>lembretes de agendamento</strong> e <strong>confirmações</strong> automaticamente para seus clientes.
                    </p>
                    
                    <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg flex items-start gap-3 text-left">
                         <ShieldCheck className="text-blue-600 shrink-0 mt-0.5" size={18} />
                         <p className="text-xs text-blue-700">
                            Nós criamos automaticamente uma instância segura para gerenciar suas mensagens. Nenhuma configuração técnica é necessária.
                         </p>
                    </div>

                    <button 
                        onClick={handleStartConnection}
                        className="w-full py-3 bg-vitta-green hover:bg-emerald-600 text-white font-bold rounded-lg shadow-lg shadow-green-100 transition-all flex items-center justify-center gap-2"
                    >
                        <QrCode size={20} /> Gerar QR Code
                    </button>
                </div>
            )}

            {/* --- ESTADO: GERANDO QR --- */}
            {connectionStatus === 'generating' && (
                <div className="space-y-4 animate-[fadeIn_0.3s]">
                    <div className="relative">
                        <div className="w-16 h-16 border-4 border-gray-200 border-t-vitta-green rounded-full animate-spin mx-auto"></div>
                    </div>
                    <p className="text-gray-500 font-medium">Iniciando sessão segura...</p>
                </div>
            )}

            {/* --- ESTADO: EXIBINDO QR CODE --- */}
            {connectionStatus === 'qrcode' && (
                <div className="space-y-6 animate-[fadeIn_0.3s]">
                    <h3 className="font-bold text-lg text-gray-800">Escaneie com seu WhatsApp</h3>
                    
                    <div className="p-4 bg-white border-2 border-gray-200 rounded-xl inline-block shadow-inner relative">
                        {/* QR Code Placeholder (Visual Mock) */}
                        <div className="w-48 h-48 bg-gray-900 flex items-center justify-center relative overflow-hidden">
                            {/* Padrão estilo QR */}
                            <div className="absolute inset-0 bg-white p-2 flex flex-wrap content-start">
                                {Array.from({ length: 100 }).map((_, i) => (
                                    <div key={i} className={`w-4 h-4 ${Math.random() > 0.5 ? 'bg-black' : 'bg-white'}`}></div>
                                ))}
                            </div>
                            {/* Logo WhatsApp no meio */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="bg-white p-1 rounded-full">
                                    <div className="bg-vitta-green p-2 rounded-full text-white">
                                        <Smartphone size={24} />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="absolute -bottom-6 left-0 right-0 text-center">
                            <span className="text-xs font-bold text-gray-400 bg-white px-2">Aguardando leitura...</span>
                        </div>
                    </div>

                    <ol className="text-left text-sm text-gray-600 space-y-2 bg-gray-50 p-4 rounded-lg border border-gray-100 inline-block mx-auto max-w-xs">
                        <li>1. Abra o WhatsApp no seu celular</li>
                        <li>2. Toque em <strong>Mais opções</strong> ou <strong>Configurações</strong></li>
                        <li>3. Toque em <strong>Aparelhos conectados</strong></li>
                        <li>4. Aponte a câmera para esta tela</li>
                    </ol>
                </div>
            )}

            {/* --- ESTADO: CONECTANDO --- */}
            {connectionStatus === 'connecting' && (
                <div className="space-y-4 animate-[fadeIn_0.3s]">
                     <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto text-vitta-green mb-2 animate-pulse">
                        <Wifi size={40} />
                    </div>
                    <h3 className="font-bold text-lg text-gray-800">Sincronizando...</h3>
                    <p className="text-gray-500 text-sm">Baixando contatos e configurando automações.</p>
                </div>
            )}

            {/* --- ESTADO: CONECTADO --- */}
            {connectionStatus === 'connected' && (
                <div className="max-w-md w-full space-y-6 animate-[fadeIn_0.3s]">
                    <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto text-vitta-green mb-2 relative">
                        <CheckCircle size={48} />
                        <div className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full flex items-center justify-center border border-gray-100 shadow-sm">
                            <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
                        </div>
                    </div>
                    
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">WhatsApp Conectado!</h2>
                        <p className="text-green-600 font-medium mt-1">Sessão Ativa • Bateria 85%</p>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex items-center gap-4 text-left">
                        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-bold">
                            VE
                        </div>
                        <div className="flex-1">
                            <p className="text-xs text-gray-500 uppercase font-bold">Número Vinculado</p>
                            <p className="text-lg font-bold text-gray-800">(11) 98888-7777</p>
                        </div>
                        <div className="text-right">
                             <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded font-bold">Online</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-sm">
                         <div className="p-3 bg-gray-50 rounded-lg text-left">
                            <p className="text-gray-500 text-xs">Mensagens Hoje</p>
                            <p className="font-bold text-lg text-vitta-primary">142</p>
                         </div>
                         <div className="p-3 bg-gray-50 rounded-lg text-left">
                            <p className="text-gray-500 text-xs">Fila de Envio</p>
                            <p className="font-bold text-lg text-green-600">0</p>
                         </div>
                    </div>

                    <button 
                        onClick={handleDisconnect}
                        className="text-red-500 hover:text-red-700 text-sm font-medium flex items-center justify-center gap-2 w-full py-2 hover:bg-red-50 rounded-lg transition-colors"
                    >
                        <LogOut size={16} /> Desconectar Sessão
                    </button>
                </div>
            )}
        </div>

        {/* Painel Lateral - Status do Sistema (Abstraído) */}
        <div className="w-full md:w-80 flex flex-col gap-6">
            <div className="bg-vitta-sidebar text-white p-6 rounded-xl shadow-lg">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <Activity className="text-vitta-secondary" /> Status do Serviço
                </h3>
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <span className="text-sm opacity-80">Gateway de Mensagem</span>
                        <span className="text-xs font-bold bg-green-500/20 text-green-400 px-2 py-0.5 rounded flex items-center gap-1">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div> Operacional
                        </span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-sm opacity-80">Fila de Disparos</span>
                        <span className="text-xs font-bold bg-green-500/20 text-green-400 px-2 py-0.5 rounded flex items-center gap-1">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div> Vazia
                        </span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-sm opacity-80">Webhook de Retorno</span>
                        <span className="text-xs font-bold bg-green-500/20 text-green-400 px-2 py-0.5 rounded flex items-center gap-1">
                             Ativo
                        </span>
                    </div>
                </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-100 p-4 rounded-xl">
                 <h4 className="font-bold text-yellow-800 text-sm flex items-center gap-2 mb-2">
                    <AlertCircle size={16} /> Importante
                 </h4>
                 <p className="text-xs text-yellow-700 leading-relaxed">
                    Mantenha seu celular conectado à internet para garantir o envio das mensagens. O sistema sincroniza a cada 5 minutos.
                 </p>
            </div>
        </div>
      </div>

      {/* Logs Section - Simplificado para parecer histórico de mensagens */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex-1">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <h3 className="font-bold text-vitta-sidebar flex items-center gap-2">
            <Clock size={16} /> Histórico de Disparos Recentes
          </h3>
          <button className="p-1 hover:bg-gray-200 rounded text-gray-500"><RefreshCw size={16} /></button>
        </div>
        <div className="overflow-auto">
            <table className="w-full text-left text-sm">
            <thead className="text-xs text-gray-500 uppercase bg-white border-b border-gray-100">
                <tr>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Evento</th>
                <th className="px-6 py-3">Horário</th>
                <th className="px-6 py-3">Detalhes</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
                {/* Filtrando e Transformando os logs mockados para parecerem mensagens */}
                {logs.map(log => (
                <tr key={log.id} className="hover:bg-vitta-bg/30 text-xs">
                    <td className="px-6 py-3">
                    {log.status === 'success' && <span className="text-vitta-green font-bold flex items-center gap-1"><CheckCircle size={14} /> Enviado</span>}
                    {log.status === 'error' && <span className="text-vitta-red font-bold flex items-center gap-1"><XCircle size={14} /> Falha</span>}
                    {log.status === 'pending' && <span className="text-gray-400 font-bold flex items-center gap-1"><Clock size={14} /> Na Fila</span>}
                    </td>
                    <td className="px-6 py-3 font-medium text-gray-700">
                        {log.type === 'WEBHOOK_OUT' ? 'Lembrete de Agendamento' : 
                         log.type === 'WEBHOOK_IN' ? 'Resposta do Cliente' : 'Confirmação Automática'}
                    </td>
                    <td className="px-6 py-3 text-gray-400">{log.timestamp}</td>
                    <td className="px-6 py-3 text-gray-500 font-mono truncate max-w-[250px] opacity-70">
                        {/* Simplificando o payload visualmente */}
                        {log.payload.includes('message') ? 'Mensagem de texto enviada via Template' : 'Evento de atualização de status'}
                    </td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default Integrations;
