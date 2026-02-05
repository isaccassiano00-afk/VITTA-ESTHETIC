
import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Filter, X, Save, Clock, User, Scissors, Check, BellRing, CalendarDays, Calendar as CalendarIcon, LayoutList, CheckSquare, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PROFESSIONALS, APPOINTMENTS as INITIAL_APPOINTMENTS, CLIENTS, SERVICES, TASKS } from '../mockData';
import { Appointment, Status, Task } from '../types';

const HOURS = Array.from({ length: 21 }, (_, i) => {
  const h = Math.floor(i / 2) + 8;
  const m = i % 2 === 0 ? '00' : '30';
  return `${h.toString().padStart(2, '0')}:${m}`;
}).filter(t => parseInt(t.split(':')[0]) < 19); // 08:00 to 18:00

// Mapping roles to service categories for intelligent suggestions
const ROLE_CATEGORY_MAP: Record<string, string[]> = {
  'Esteticista': ['Rosto'],
  'Massoterapeuta': ['Corpo'],
  'Manicure': ['Unhas'],
  'Biomédica': ['Rosto', 'Corpo'],
  'Recepcionista': []
};

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info';
}

const Agenda: React.FC = () => {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [tasks, setTasks] = useState<Task[]>(TASKS); // Integração de Tarefas
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAppointmentId, setEditingAppointmentId] = useState<string | null>(null);
  
  // View State
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('day');
  const [currentDate, setCurrentDate] = useState(new Date());

  // Slot Selection
  const [selectedSlot, setSelectedSlot] = useState<{time: string, profId?: string, dateStr?: string} | null>(null);
  
  // Form State
  const [formData, setFormData] = useState<{
    clientId: string;
    serviceId: string;
    status: Status;
  }>({ clientId: '', serviceId: '', status: 'Confirmado' });
  
  // Filter State
  const [visibleProfIds, setVisibleProfIds] = useState<string[]>(PROFESSIONALS.map(p => p.id));
  const [isFilterMenuOpen, setIsFilterMenuOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  // Notification System State
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Close filter when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setIsFilterMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // --- Date Navigation Logic ---
  const handlePrev = () => {
    const newDate = new Date(currentDate);
    if (viewMode === 'day') newDate.setDate(newDate.getDate() - 1);
    if (viewMode === 'week') newDate.setDate(newDate.getDate() - 7);
    if (viewMode === 'month') newDate.setMonth(newDate.getMonth() - 1);
    setCurrentDate(newDate);
  };

  const handleNext = () => {
    const newDate = new Date(currentDate);
    if (viewMode === 'day') newDate.setDate(newDate.getDate() + 1);
    if (viewMode === 'week') newDate.setDate(newDate.getDate() + 7);
    if (viewMode === 'month') newDate.setMonth(newDate.getMonth() + 1);
    setCurrentDate(newDate);
  };

  const handleToday = () => setCurrentDate(new Date());

  const formatDateTitle = () => {
    const options: Intl.DateTimeFormatOptions = { month: 'long', year: 'numeric' };
    if (viewMode === 'day') options.day = 'numeric';
    return currentDate.toLocaleDateString('pt-BR', options);
  };

  // --- Helpers for Week/Month Views ---
  const getWeekDays = (date: Date) => {
    const start = new Date(date);
    const day = start.getDay();
    const diff = start.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday
    start.setDate(diff);
    
    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      days.push(d);
    }
    return days;
  };

  const getMonthDays = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    // Fill previous month days to start grid on Monday
    const startPadding = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;
    const days = [];
    
    for (let i = startPadding; i > 0; i--) {
        const d = new Date(year, month, 1 - i);
        days.push({ date: d, isCurrentMonth: false });
    }
    
    for (let i = 1; i <= lastDay.getDate(); i++) {
        const d = new Date(year, month, i);
        days.push({ date: d, isCurrentMonth: true });
    }

    // Fill remaining to complete 42 cells (6 rows) or 35 (5 rows)
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
        const d = new Date(year, month + 1, i);
        days.push({ date: d, isCurrentMonth: false });
    }
    
    return days;
  };

  // --- Core Functionality ---

  const addToast = (message: string, type: 'success' | 'info' = 'info') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const handleSendReminders = () => {
    addToast("Lembretes enviados com sucesso!", "success");
  };

  const filteredProfessionals = PROFESSIONALS.filter(p => visibleProfIds.includes(p.id));

  const toggleProfessionalFilter = (id: string) => {
    setVisibleProfIds(prev => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev;
        return prev.filter(pId => pId !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const toggleAllFilters = () => {
    if (visibleProfIds.length === PROFESSIONALS.length) {
      setVisibleProfIds([PROFESSIONALS[0].id]);
    } else {
      setVisibleProfIds(PROFESSIONALS.map(p => p.id));
    }
  };

  // Generic Appointment Getter (Filters by date AND visible professionals)
  const getAppointmentsForSlot = (dateStr: string, time?: string, profId?: string) => {
    return appointments.filter(a => {
      const matchDate = a.date === dateStr;
      const matchTime = time ? a.time === time : true;
      const matchProf = profId ? a.professionalId === profId : visibleProfIds.includes(a.professionalId);
      return matchDate && matchTime && matchProf;
    });
  };

  // Helper para buscar tarefas do dia com ordenação por hora
  const getTasksForDate = (dateStr: string) => {
    return tasks
        .filter(t => t.date === dateStr)
        .sort((a, b) => a.time.localeCompare(b.time));
  };

  const toggleTaskStatus = (id: string) => {
      setTasks(prev => prev.map(t => t.id === id ? { ...t, status: t.status === 'pending' ? 'completed' : 'pending' } : t));
  };

  // --- Handlers ---

  const handleSlotClick = (dateStr: string, time: string, profId?: string) => {
    // Determine professional: passed explicitly OR suggest first available filtered prof
    const targetProfId = profId || visibleProfIds[0];
    const prof = PROFESSIONALS.find(p => p.id === targetProfId);
    
    let initialServiceId = '';
    if (prof) {
        const allowedCategories = ROLE_CATEGORY_MAP[prof.role] || [];
        const recommended = SERVICES.filter(s => allowedCategories.includes(s.category));
        if (recommended.length > 0) initialServiceId = recommended[0].id;
    }

    setEditingAppointmentId(null);
    setSelectedSlot({ time, profId: targetProfId, dateStr });
    setFormData({ clientId: '', serviceId: initialServiceId, status: 'Confirmado' }); 
    setIsModalOpen(true);
  };

  const handleAppointmentClick = (e: React.MouseEvent, appt: Appointment) => {
    e.stopPropagation();
    setEditingAppointmentId(appt.id);
    setSelectedSlot({ time: appt.time, profId: appt.professionalId, dateStr: appt.date });
    setFormData({
      clientId: appt.clientId,
      serviceId: appt.serviceId,
      status: appt.status
    });
    setIsModalOpen(true);
  };

  const handleSaveAppointment = () => {
    if (!selectedSlot || !formData.clientId || !formData.serviceId) return;

    if (editingAppointmentId) {
      setAppointments(prev => prev.map(appt => {
        if (appt.id === editingAppointmentId) {
          return {
            ...appt,
            clientId: formData.clientId,
            serviceId: formData.serviceId,
            status: formData.status
          };
        }
        return appt;
      }));
      addToast("Agendamento atualizado!", "success");
    } else {
      const newAppointment: Appointment = {
        id: Math.random().toString(36).substr(2, 9),
        professionalId: selectedSlot.profId || visibleProfIds[0],
        clientId: formData.clientId,
        serviceId: formData.serviceId,
        date: selectedSlot.dateStr || currentDate.toISOString().split('T')[0],
        time: selectedSlot.time,
        status: formData.status
      };
      setAppointments([...appointments, newAppointment]);
      addToast("Agendamento criado!", "success");
    }
    setIsModalOpen(false);
  };

  const getProfessionalName = (id?: string) => PROFESSIONALS.find(p => p.id === id)?.name || 'Profissional';
  const getProfessionalRole = (id?: string) => PROFESSIONALS.find(p => p.id === id)?.role || '';

  // Options for Modal
  const getModalServiceOptions = () => {
    if (!selectedSlot?.profId) return { recommended: [], others: SERVICES };
    const prof = PROFESSIONALS.find(p => p.id === selectedSlot.profId);
    if (!prof) return { recommended: [], others: SERVICES };
    const allowedCategories = ROLE_CATEGORY_MAP[prof.role] || [];
    const recommended = SERVICES.filter(s => allowedCategories.includes(s.category));
    const others = SERVICES.filter(s => !allowedCategories.includes(s.category));
    return { recommended, others, profRole: prof.role };
  };

  const { recommended, others, profRole } = getModalServiceOptions();

  // --- Render Helpers ---

  const renderStatusBadge = (status: Status) => {
    const colors = {
      'Confirmado': 'bg-vitta-primary',
      'Pendente': 'bg-vitta-yellow',
      'Livre': 'bg-vitta-green', 
      'Cancelado': 'bg-vitta-red',
      'Ocupado': 'bg-vitta-orange'
    };
    return <div className={`w-2 h-2 rounded-full ${colors[status] || 'bg-gray-400'}`}></div>;
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-vitta-card rounded-xl shadow-sm border border-vitta-text/20 relative">
      {/* Header Agenda */}
      <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 bg-white rounded-t-xl z-20 relative">
        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-2 bg-vitta-bg px-2 py-1 rounded-lg border border-gray-200">
            <button onClick={handlePrev} className="p-1 hover:bg-gray-200 rounded text-vitta-primary"><ChevronLeft size={18} /></button>
            <button onClick={handleToday} className="text-sm font-semibold text-vitta-sidebar min-w-[100px] text-center px-2 hover:bg-gray-100 rounded transition-colors">Hoje</button>
            <button onClick={handleNext} className="p-1 hover:bg-gray-200 rounded text-vitta-primary"><ChevronRight size={18} /></button>
          </div>
          <h2 className="text-lg font-bold text-vitta-primary capitalize hidden md:block">{formatDateTitle()}</h2>
        </div>

        {/* View Switcher */}
        <div className="flex bg-gray-100 p-1 rounded-lg border border-gray-200">
          <button 
            onClick={() => setViewMode('day')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-2 transition-all ${viewMode === 'day' ? 'bg-white shadow-sm text-vitta-sidebar' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <LayoutList size={14} /> Dia
          </button>
          <button 
             onClick={() => setViewMode('week')}
             className={`px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-2 transition-all ${viewMode === 'week' ? 'bg-white shadow-sm text-vitta-sidebar' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <CalendarDays size={14} /> Semana
          </button>
          <button 
             onClick={() => setViewMode('month')}
             className={`px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-2 transition-all ${viewMode === 'month' ? 'bg-white shadow-sm text-vitta-sidebar' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <CalendarIcon size={14} /> Mês
          </button>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={handleSendReminders}
            className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg text-vitta-secondary hover:text-vitta-primary hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all"
            title="Enviar lembretes"
          >
            <BellRing size={16} />
          </button>

          <div className="relative" ref={filterRef}>
            <button 
              onClick={() => setIsFilterMenuOpen(!isFilterMenuOpen)}
              className={`flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg transition-colors ${isFilterMenuOpen ? 'bg-vitta-bg text-vitta-primary font-medium' : 'text-gray-500 hover:text-vitta-primary hover:bg-gray-50'}`}
            >
              <Filter size={16} /> 
              {visibleProfIds.length < PROFESSIONALS.length && (
                <span className="bg-vitta-primary text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {visibleProfIds.length}
                </span>
              )}
            </button>

            {isFilterMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 p-2 z-30 animate-[fadeIn_0.1s_ease-out]">
                <div 
                  onClick={toggleAllFilters}
                  className="flex items-center justify-between px-3 py-2 hover:bg-gray-50 rounded-lg cursor-pointer text-sm font-medium text-vitta-primary border-b border-gray-50 mb-1"
                >
                  <span>Selecionar Todos</span>
                  {visibleProfIds.length === PROFESSIONALS.length && <Check size={14} />}
                </div>
                {PROFESSIONALS.map(prof => (
                  <div 
                    key={prof.id} 
                    onClick={() => toggleProfessionalFilter(prof.id)}
                    className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg cursor-pointer group"
                  >
                    <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${visibleProfIds.includes(prof.id) ? 'bg-vitta-secondary border-vitta-secondary' : 'border-gray-300 bg-white'}`}>
                      {visibleProfIds.includes(prof.id) && <Check size={10} className="text-white" />}
                    </div>
                    <div className="w-6 h-6 rounded-full bg-vitta-bg text-vitta-sidebar text-[10px] flex items-center justify-center font-bold">
                      {prof.avatar}
                    </div>
                    <span className={`text-sm ${visibleProfIds.includes(prof.id) ? 'text-gray-800' : 'text-gray-400'}`}>
                      {prof.name}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-auto custom-scroll relative bg-white">
        
        {/* === DAY VIEW === */}
        {viewMode === 'day' && (
          <div className="flex h-full">
             <div className="flex-1 min-w-[600px] overflow-auto">
                {/* Header Cols */}
                <div 
                  className="grid sticky top-0 z-10 bg-white border-b border-gray-200" 
                  style={{ gridTemplateColumns: `60px repeat(${filteredProfessionals.length}, 1fr)` }}
                >
                  <div className="p-3 bg-gray-50 border-r border-gray-100"></div>
                  {filteredProfessionals.map(prof => (
                    <div key={prof.id} className="p-3 text-center border-r border-gray-100 bg-white">
                      <div className="w-8 h-8 rounded-full bg-vitta-secondary text-white text-xs flex items-center justify-center mx-auto mb-1">
                        {prof.avatar}
                      </div>
                      <p className="text-xs font-semibold text-gray-700 truncate">{prof.name.split(' ')[0]}</p>
                    </div>
                  ))}
                </div>
                {/* Body Rows */}
                {HOURS.map((time) => (
                  <div 
                    key={time} 
                    className="grid border-b border-gray-100" 
                    style={{ gridTemplateColumns: `60px repeat(${filteredProfessionals.length}, 1fr)` }}
                  >
                    <div className="p-2 text-xs text-gray-400 text-center border-r border-gray-100 flex items-center justify-center bg-gray-50 font-mono">{time}</div>
                    {filteredProfessionals.map(prof => {
                      const currentDateStr = currentDate.toISOString().split('T')[0];
                      const appts = getAppointmentsForSlot(currentDateStr, time, prof.id);
                      const appt = appts.length > 0 ? appts[0] : null;

                      if (appt) {
                        const client = CLIENTS.find(c => c.id === appt.clientId);
                        const service = SERVICES.find(s => s.id === appt.serviceId);
                        const statusColors = {
                            'Confirmado': 'bg-vitta-primary border-l-4 border-vitta-sidebar text-white',
                            'Pendente': 'bg-vitta-yellow/20 border-l-4 border-vitta-yellow text-vitta-sidebar',
                            'Livre': 'bg-vitta-green', 
                            'Cancelado': 'bg-gray-100 text-gray-400 border-l-4 border-gray-300',
                            'Ocupado': 'bg-vitta-orange text-white'
                        };

                        return (
                          <div key={prof.id} className="p-1 border-r border-gray-100 h-16">
                            <div 
                              onClick={(e) => handleAppointmentClick(e, appt)}
                              className={`w-full h-full rounded p-2 text-xs flex flex-col justify-center cursor-pointer hover:opacity-90 transition-all shadow-sm ${statusColors[appt.status]}`}
                            >
                              <span className="font-bold truncate">{client?.name.split(' ')[0]}</span>
                              <div className="flex justify-between items-center">
                                  <span className="truncate opacity-90 text-[10px]">{service?.name}</span>
                                  {appt.status === 'Confirmado' && <Check size={10} className="ml-1" />}
                              </div>
                            </div>
                          </div>
                        );
                      }
                      return (
                        <div key={prof.id} className="p-1 border-r border-gray-100 h-16 group">
                          <button 
                            onClick={() => handleSlotClick(currentDateStr, time, prof.id)}
                            className="w-full h-full rounded border border-dashed border-gray-200 flex items-center justify-center group-hover:bg-vitta-green/10 group-hover:border-vitta-green transition-all"
                          >
                            <span className="text-[10px] text-vitta-green font-medium opacity-0 group-hover:opacity-100">+</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ))}
             </div>
             
             {/* Sidebar de Tarefas do Dia (Visível em tela grande) */}
             <div className="w-72 border-l border-gray-200 bg-gray-50 flex flex-col hidden xl:flex shrink-0">
                <div className="p-4 border-b border-gray-200 bg-white flex justify-between items-center">
                   <div>
                      <h3 className="font-bold text-gray-800 flex items-center gap-2">
                          <CheckSquare size={16} /> Tarefas do Dia
                      </h3>
                      <p className="text-xs text-gray-400 mt-1">{currentDate.toLocaleDateString()}</p>
                   </div>
                   <button 
                      onClick={() => navigate('/tasks')} 
                      className="p-1.5 hover:bg-gray-100 rounded text-vitta-primary transition-colors"
                      title="Ir para o módulo de tarefas"
                   >
                      <Plus size={16} />
                   </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                   {getTasksForDate(currentDate.toISOString().split('T')[0]).map(task => (
                      <div 
                        key={task.id} 
                        onClick={() => toggleTaskStatus(task.id)}
                        className={`p-3 bg-white border rounded-lg shadow-sm cursor-pointer hover:shadow-md transition-all group ${task.status === 'completed' ? 'border-gray-200 opacity-60 bg-gray-50' : 'border-gray-200 hover:border-vitta-secondary/50'}`}
                      >
                         <div className="flex items-start gap-3">
                            <div className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${task.status === 'completed' ? 'bg-vitta-green border-vitta-green' : 'border-gray-300 group-hover:border-vitta-primary'}`}>
                               {task.status === 'completed' && <Check size={12} className="text-white" />}
                            </div>
                            <div className="flex-1 min-w-0">
                               <p className={`text-sm font-medium truncate ${task.status === 'completed' ? 'line-through text-gray-400' : 'text-gray-800'}`}>{task.title}</p>
                               <div className="flex items-center gap-2 mt-1.5">
                                 <span className="text-xs text-gray-400 flex items-center gap-1">
                                    <Clock size={10} /> {task.time}
                                 </span>
                                 <span className={`text-[9px] px-1.5 py-0.5 rounded font-medium uppercase ${
                                    task.priority === 'high' ? 'bg-red-50 text-red-600' : 
                                    task.priority === 'medium' ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-green-600'
                                 }`}>
                                    {task.priority === 'high' ? 'Alta' : task.priority === 'medium' ? 'Média' : 'Baixa'}
                                 </span>
                               </div>
                            </div>
                         </div>
                      </div>
                   ))}
                   {getTasksForDate(currentDate.toISOString().split('T')[0]).length === 0 && (
                      <div className="text-center py-8 text-gray-400 text-sm flex flex-col items-center gap-2">
                         <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                            <CheckSquare size={20} className="opacity-50" />
                         </div>
                         <p>Nenhuma tarefa para hoje.</p>
                         <button 
                            onClick={() => navigate('/tasks')}
                            className="text-vitta-primary hover:underline text-xs"
                         >
                            Criar nova tarefa
                         </button>
                      </div>
                   )}
                </div>
             </div>
          </div>
        )}

        {/* === WEEK VIEW === */}
        {viewMode === 'week' && (
           <div className="min-w-[800px]">
             {/* Week Header */}
             <div className="grid grid-cols-8 sticky top-0 z-10 bg-white border-b border-gray-200">
                <div className="p-3 bg-gray-50 border-r border-gray-100"></div>
                {getWeekDays(currentDate).map((day, idx) => (
                  <div key={idx} className={`p-3 text-center border-r border-gray-100 ${day.toDateString() === new Date().toDateString() ? 'bg-vitta-bg' : 'bg-white'}`}>
                    <p className="text-xs text-gray-400 uppercase font-bold">{day.toLocaleDateString('pt-BR', { weekday: 'short' })}</p>
                    <p className={`text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center mx-auto mt-1 ${day.toDateString() === new Date().toDateString() ? 'bg-vitta-sidebar text-white' : 'text-gray-700'}`}>
                      {day.getDate()}
                    </p>
                  </div>
                ))}
             </div>
             
             {/* Week Body */}
             {HOURS.map((time) => (
               <div key={time} className="grid grid-cols-8 border-b border-gray-100 min-h-[64px]">
                 <div className="p-2 text-xs text-gray-400 text-center border-r border-gray-100 flex items-center justify-center bg-gray-50 font-mono">{time}</div>
                 {getWeekDays(currentDate).map((day, idx) => {
                    const dateStr = day.toISOString().split('T')[0];
                    const appts = getAppointmentsForSlot(dateStr, time); // Gets all visible profs
                    
                    return (
                       <div key={idx} className="p-1 border-r border-gray-100 relative group">
                          {appts.length > 0 ? (
                            <div className="flex gap-1 overflow-x-auto h-full">
                               {appts.map(a => {
                                 const prof = PROFESSIONALS.find(p => p.id === a.professionalId);
                                 const client = CLIENTS.find(c => c.id === a.clientId);
                                 return (
                                   <div 
                                      key={a.id}
                                      onClick={(e) => handleAppointmentClick(e, a)}
                                      className="flex-1 min-w-[30px] h-full rounded bg-vitta-primary/10 border-l-2 border-vitta-primary p-1 cursor-pointer hover:bg-vitta-primary/20 transition-colors flex flex-col justify-center items-center"
                                      title={`${client?.name} com ${prof?.name}`}
                                   >
                                      <span className="text-[8px] font-bold text-vitta-sidebar truncate w-full text-center">{client?.name.split(' ')[0]}</span>
                                      <div className="w-4 h-4 rounded-full bg-white text-[8px] flex items-center justify-center text-vitta-primary mt-1 border border-vitta-primary/20">{prof?.avatar}</div>
                                   </div>
                                 )
                               })}
                            </div>
                          ) : (
                             <button 
                                onClick={() => handleSlotClick(dateStr, time)}
                                className="w-full h-full rounded border border-transparent hover:border-dashed hover:border-gray-200 hover:bg-gray-50 transition-all flex items-center justify-center"
                             >
                                <span className="text-gray-300 opacity-0 group-hover:opacity-100 text-lg">+</span>
                             </button>
                          )}
                       </div>
                    );
                 })}
               </div>
             ))}
           </div>
        )}

        {/* === MONTH VIEW === */}
        {viewMode === 'month' && (
           <div className="grid grid-cols-7 grid-rows-[auto_repeat(6,1fr)] h-full min-h-[600px] border-l border-gray-200">
              {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map(d => (
                 <div key={d} className="p-2 text-center bg-gray-50 border-b border-r border-gray-200 text-xs font-bold text-gray-500 uppercase flex items-center justify-center">{d}</div>
              ))}
              
              {getMonthDays(currentDate).map((dayObj, idx) => {
                 const dateStr = dayObj.date.toISOString().split('T')[0];
                 const appts = getAppointmentsForSlot(dateStr);
                 const dayTasks = getTasksForDate(dateStr);
                 const isToday = dayObj.date.toDateString() === new Date().toDateString();

                 return (
                    <div 
                       key={idx} 
                       onClick={() => {
                          setCurrentDate(dayObj.date);
                          setViewMode('day');
                       }}
                       className={`border-b border-r border-gray-200 p-2 flex flex-col gap-1 overflow-hidden hover:bg-gray-50 cursor-pointer transition-colors ${!dayObj.isCurrentMonth ? 'bg-gray-50/50' : ''}`}
                    >
                       <span className={`text-xs font-medium block shrink-0 ${!dayObj.isCurrentMonth ? 'text-gray-300' : isToday ? 'text-vitta-primary bg-vitta-bg w-6 h-6 rounded-full flex items-center justify-center' : 'text-gray-700'}`}>
                          {dayObj.date.getDate()}
                       </span>
                       
                       <div className="flex-1 overflow-y-auto custom-scroll space-y-1 min-h-0">
                          {/* Appointments */}
                          {appts.map(a => {
                             const prof = PROFESSIONALS.find(p => p.id === a.professionalId);
                             return (
                                <div key={a.id} className="flex items-center gap-1 text-[10px] bg-vitta-bg px-1 py-0.5 rounded text-gray-600 truncate border border-gray-100">
                                   <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${a.status === 'Confirmado' ? 'bg-vitta-green' : 'bg-vitta-yellow'}`}></div>
                                   <span className="font-bold text-vitta-primary">{a.time}</span>
                                   <span className="truncate">{prof?.avatar}</span>
                                </div>
                             )
                          })}
                          
                          {/* Tasks Integrated */}
                          {dayTasks.map(t => (
                             <div key={t.id} className={`flex items-center gap-1 text-[10px] px-1 py-0.5 rounded truncate border ${t.status === 'completed' ? 'bg-gray-100 text-gray-400 border-gray-200' : 'bg-purple-50 text-purple-700 border-purple-100'}`}>
                                <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${t.status === 'completed' ? 'bg-gray-400' : 'bg-purple-500'}`}></div>
                                <span className={`truncate ${t.status === 'completed' ? 'line-through' : ''}`}>{t.title}</span>
                             </div>
                          ))}
                       </div>
                    </div>
                 )
              })}
           </div>
        )}
      </div>

      {/* Modal de Agendamento */}
      {isModalOpen && selectedSlot && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-[fadeIn_0.2s_ease-out]">
            {/* Modal Header */}
            <div className="bg-vitta-primary p-4 flex justify-between items-center text-white">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <Clock size={20} /> {editingAppointmentId ? 'Editar Agendamento' : 'Novo Agendamento'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="hover:bg-white/20 p-1 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5">
              
              <div className="flex gap-4 p-3 bg-vitta-bg rounded-lg border border-vitta-text/20">
                <div className="flex-1">
                  <span className="text-[10px] uppercase text-gray-500 font-bold tracking-wider">Profissional</span>
                  <div className="flex items-center gap-2">
                     <p className="font-semibold text-vitta-sidebar">{getProfessionalName(selectedSlot.profId)}</p>
                     <span className="text-[10px] bg-vitta-secondary/20 text-vitta-sidebar px-1.5 py-0.5 rounded-full">{getProfessionalRole(selectedSlot.profId)}</span>
                  </div>
                </div>
                <div className="w-px bg-gray-300"></div>
                <div className="flex-1">
                  <span className="text-[10px] uppercase text-gray-500 font-bold tracking-wider">Data/Hora</span>
                  <p className="font-semibold text-vitta-sidebar">
                     {selectedSlot.dateStr ? new Date(selectedSlot.dateStr).toLocaleDateString('pt-BR', {day: '2-digit', month: '2-digit'}) : ''} às {selectedSlot.time}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <User size={16} className="text-vitta-secondary" /> Cliente
                  </label>
                  <select 
                    className="w-full p-2.5 rounded-lg border border-gray-300 bg-white focus:outline-none focus:border-vitta-secondary focus:ring-1 focus:ring-vitta-secondary transition-all"
                    value={formData.clientId}
                    onChange={(e) => setFormData({...formData, clientId: e.target.value})}
                  >
                    <option value="">Selecione um cliente...</option>
                    {CLIENTS.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Scissors size={16} className="text-vitta-secondary" /> Serviço
                  </label>
                  <select 
                    className="w-full p-2.5 rounded-lg border border-gray-300 bg-white focus:outline-none focus:border-vitta-secondary focus:ring-1 focus:ring-vitta-secondary transition-all"
                    value={formData.serviceId}
                    onChange={(e) => setFormData({...formData, serviceId: e.target.value})}
                  >
                    <option value="">Selecione um serviço...</option>
                    
                    {recommended.length > 0 && (
                      <optgroup label={`Recomendados (${profRole})`}>
                        {recommended.map(s => (
                          <option key={s.id} value={s.id}>{s.name} - R$ {s.price}</option>
                        ))}
                      </optgroup>
                    )}
                    
                    {others.length > 0 && (
                      <optgroup label="Outros Serviços">
                        {others.map(s => (
                          <option key={s.id} value={s.id}>{s.name} - R$ {s.price}</option>
                        ))}
                      </optgroup>
                    )}
                    
                    {recommended.length === 0 && others.length === 0 && (
                        SERVICES.map(s => (
                           <option key={s.id} value={s.id}>{s.name} - R$ {s.price}</option>
                        ))
                    )}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    {renderStatusBadge(formData.status)} Status
                  </label>
                  <select 
                    className="w-full p-2.5 rounded-lg border border-gray-300 bg-white focus:outline-none focus:border-vitta-secondary focus:ring-1 focus:ring-vitta-secondary transition-all"
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value as Status})}
                  >
                    <option value="Confirmado">Confirmado</option>
                    <option value="Pendente">Pendente</option>
                    <option value="Ocupado">Ocupado (Bloqueio)</option>
                    <option value="Cancelado">Cancelado</option>
                  </select>
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 font-medium transition-colors"
              >
                Cancelar
              </button>
              <button 
                onClick={handleSaveAppointment}
                disabled={!formData.clientId || !formData.serviceId}
                className="px-6 py-2 bg-vitta-primary text-white rounded-lg text-sm font-medium hover:bg-vitta-sidebar disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-all shadow-md hover:shadow-lg"
              >
                <Save size={16} /> {editingAppointmentId ? 'Atualizar' : 'Confirmar'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification Container */}
      <div className="absolute bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map(toast => (
          <div 
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-3 p-4 rounded-lg shadow-lg border animate-[slideIn_0.3s_ease-out] ${
              toast.type === 'success' ? 'bg-white border-vitta-green text-gray-800' : 'bg-white border-vitta-secondary text-gray-800'
            }`}
          >
            <div className={`p-1 rounded-full ${toast.type === 'success' ? 'bg-vitta-green/10 text-vitta-green' : 'bg-vitta-secondary/10 text-vitta-secondary'}`}>
              {toast.type === 'success' ? <Check size={16} /> : <BellRing size={16} />}
            </div>
            <div>
               <p className="text-sm font-medium">{toast.type === 'success' ? 'Sucesso' : 'Lembrete'}</p>
               <p className="text-xs text-gray-500">{toast.message}</p>
            </div>
            <button 
              onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
              className="ml-2 text-gray-400 hover:text-gray-600"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default Agenda;
