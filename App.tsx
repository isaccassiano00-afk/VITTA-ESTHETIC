
import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Scissors, 
  Users, 
  Briefcase, 
  Truck, 
  DollarSign, 
  BarChart, 
  Smile, 
  Settings as SettingsIcon, 
  Link2,
  Menu,
  Bell,
  Search,
  LogOut,
  CheckSquare,
  ChevronRight,
  Clock,
  AlertCircle,
  CheckCircle,
  X
} from 'lucide-react';
import { HashRouter as Router, Routes, Route, NavLink, useLocation, Navigate, useNavigate } from 'react-router-dom';

import Dashboard from './pages/Dashboard';
import Agenda from './pages/Agenda';
import Clients from './pages/Clients';
import Integrations from './pages/Integrations';
import Login from './pages/Login';
import Register from './pages/Register';
import Services from './pages/Services';
import Financial from './pages/Financial';
import Employees from './pages/Employees';
import Suppliers from './pages/Suppliers';
import Reports from './pages/Reports';
import Feedback from './pages/Feedback';
import Settings from './pages/Settings';
import Tasks from './pages/Tasks';
import NotificationsPage from './pages/NotificationsPage';

// --- Configuration Data for Search ---
const SEARCHABLE_MODULES = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Notificações', path: '/notifications', icon: Bell },
  { name: 'Agenda', path: '/agenda', icon: Calendar },
  { name: 'Tarefas', path: '/tasks', icon: CheckSquare },
  { name: 'Serviços', path: '/services', icon: Scissors },
  { name: 'Clientes', path: '/clients', icon: Users },
  { name: 'Funcionários', path: '/employees', icon: Briefcase },
  { name: 'Fornecedores', path: '/suppliers', icon: Truck },
  { name: 'Financeiro', path: '/financial', icon: DollarSign },
  { name: 'Relatórios', path: '/reports', icon: BarChart },
  { name: 'Pós-Venda', path: '/feedback', icon: Smile },
  { name: 'Conexões', path: '/integrations', icon: Link2 },
  { name: 'Configurações', path: '/settings', icon: SettingsIcon },
];

const INITIAL_NOTIFICATIONS = [
  { id: 1, title: 'Novo Agendamento', desc: 'Fernanda agendou Limpeza de Pele', time: '5 min atrás', type: 'info', read: false },
  { id: 2, title: 'Estoque Baixo', desc: 'Creme Hidratante facial abaixo do mínimo', time: '1 hora atrás', type: 'warning', read: false },
  { id: 3, title: 'Meta Batida!', desc: 'Você atingiu a meta de vendas diária', time: '4 horas atrás', type: 'success', read: true },
  { id: 4, title: 'Lembrete de Pagamento', desc: 'Conta de luz vence amanhã', time: '1 dia atrás', type: 'warning', read: true },
];

const SidebarItem = ({ to, icon: Icon, label, onClick, badge }: { to: string, icon: any, label: string, onClick?: () => void, badge?: number }) => (
  <NavLink 
    to={to} 
    onClick={onClick}
    className={({ isActive }) => 
      `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
        isActive 
          ? 'bg-vitta-primary text-white shadow-lg' 
          : 'text-vitta-text hover:bg-white/5 hover:text-white'
      }`
    }
  >
    <Icon size={20} strokeWidth={1.5} className="shrink-0" />
    <span className="font-medium text-sm flex-1">{label}</span>
    {badge !== undefined && badge > 0 && (
       <span className="bg-vitta-red text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0 shadow-sm animate-pulse">
         {badge}
       </span>
    )}
  </NavLink>
);

const Sidebar = ({ isOpen, toggle, onLogout, onItemClick, unreadCount }: { isOpen: boolean, toggle: () => void, onLogout: () => void, onItemClick: () => void, unreadCount: number }) => (
  <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-vitta-sidebar text-vitta-text transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 flex flex-col`}>
    {/* Logo */}
    <div className="p-8 pb-4">
      <h1 className="text-2xl font-bold tracking-widest text-center text-white font-serif">
        VITTA <br/>
        <span className="text-sm font-light text-vitta-secondary tracking-[0.3em]">ESTHETIC</span>
      </h1>
    </div>

    {/* Nav */}
    <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scroll py-4">
      <SidebarItem to="/" icon={LayoutDashboard} label="Dashboard" onClick={onItemClick} />
      <SidebarItem to="/notifications" icon={Bell} label="Notificações" onClick={onItemClick} badge={unreadCount} />
      <SidebarItem to="/agenda" icon={Calendar} label="Agenda" onClick={onItemClick} />
      <SidebarItem to="/tasks" icon={CheckSquare} label="Tarefas" onClick={onItemClick} />
      <SidebarItem to="/services" icon={Scissors} label="Serviços" onClick={onItemClick} />
      <SidebarItem to="/clients" icon={Users} label="Clientes" onClick={onItemClick} />
      <SidebarItem to="/employees" icon={Briefcase} label="Funcionários" onClick={onItemClick} />
      <SidebarItem to="/suppliers" icon={Truck} label="Fornecedores" onClick={onItemClick} />
      <SidebarItem to="/financial" icon={DollarSign} label="Financeiro" onClick={onItemClick} />
      <SidebarItem to="/reports" icon={BarChart} label="Relatórios" onClick={onItemClick} />
      <SidebarItem to="/feedback" icon={Smile} label="Pós-Venda" onClick={onItemClick} />
      <div className="pt-4 mt-4 border-t border-white/10">
        <SidebarItem to="/integrations" icon={Link2} label="Conexões" onClick={onItemClick} />
      </div>
    </nav>

    {/* Footer Profile */}
    <div className="p-4 mt-auto">
        <div className="bg-black/20 rounded-xl flex items-center p-2 gap-2 hover:bg-black/30 transition-colors border border-white/5">
            <NavLink 
                to="/settings" 
                onClick={onItemClick}
                className="flex items-center gap-3 flex-1 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group"
                title="Ir para Configurações"
            >
                <div className="w-10 h-10 rounded-full bg-vitta-secondary flex items-center justify-center text-white font-bold shrink-0">
                AD
                </div>
                <div className="overflow-hidden">
                    <p className="text-sm font-bold text-white truncate">Admin</p>
                    <p className="text-xs text-gray-400 truncate group-hover:text-vitta-secondary transition-colors">Gerente</p>
                </div>
            </NavLink>

            <div className="h-8 w-px bg-white/10"></div>

            <button 
                onClick={onLogout}
                className="p-2 text-gray-400 hover:text-red-400 hover:bg-white/5 rounded-lg transition-colors"
                title="Sair do Sistema"
            >
                <LogOut size={18} />
            </button>
        </div>
    </div>
  </aside>
);

interface TopbarProps {
  toggleSidebar: () => void;
  title: string;
  notifications: any[];
  onMarkAsRead: (id: number) => void;
  onMarkAllAsRead: () => void;
}

const Topbar = ({ toggleSidebar, title, notifications, onMarkAsRead, onMarkAllAsRead }: TopbarProps) => {
  const navigate = useNavigate();
  
  // Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Notification State
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  // Shortcut for Search (Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setShowSearchResults(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredModules = SEARCHABLE_MODULES.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleModuleClick = (path: string) => {
    navigate(path);
    setSearchQuery('');
    setShowSearchResults(false);
  };

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 px-6 py-4 flex items-center justify-between border-b border-gray-100 shadow-sm">
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar} className="lg:hidden text-vitta-primary hover:text-vitta-sidebar">
          <Menu size={24} />
        </button>
        <h2 className="text-xl font-bold text-vitta-sidebar">{title}</h2>
      </div>

      <div className="flex items-center gap-4">
        {/* --- Search Bar --- */}
        <div className="relative hidden md:block" ref={searchContainerRef}>
          <div className="flex items-center bg-vitta-bg rounded-full px-4 py-2 border border-transparent focus-within:border-vitta-secondary focus-within:bg-white transition-all w-64 group">
            <Search size={16} className="text-gray-400 mr-2 group-focus-within:text-vitta-primary" />
            <input 
              ref={searchInputRef}
              type="text" 
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSearchResults(true);
              }}
              onFocus={() => setShowSearchResults(true)}
              placeholder="Buscar módulos..." 
              className="bg-transparent text-sm focus:outline-none w-full text-gray-600 placeholder-gray-400"
            />
            <div className="text-[10px] bg-white px-1.5 py-0.5 rounded border border-gray-200 text-gray-400 ml-2 whitespace-nowrap shadow-sm">⌘K</div>
          </div>

          {/* Search Results Dropdown */}
          {showSearchResults && searchQuery && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden py-2 animate-[fadeIn_0.1s_ease-out]">
              {filteredModules.length > 0 ? (
                <>
                  <p className="px-4 py-2 text-[10px] uppercase font-bold text-gray-400 tracking-wider">Módulos</p>
                  {filteredModules.map((mod) => (
                    <button
                      key={mod.path}
                      onClick={() => handleModuleClick(mod.path)}
                      className="w-full text-left px-4 py-3 hover:bg-vitta-bg flex items-center gap-3 text-sm text-gray-700 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-lg bg-vitta-secondary/10 text-vitta-secondary flex items-center justify-center">
                        <mod.icon size={16} />
                      </div>
                      <span className="font-medium">{mod.name}</span>
                      <ChevronRight size={14} className="ml-auto text-gray-300" />
                    </button>
                  ))}
                </>
              ) : (
                <div className="px-4 py-6 text-center text-gray-400 text-sm">
                  Nenhum módulo encontrado.
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* --- Notification Bell --- */}
        <div className="relative" ref={notificationRef}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className={`relative p-2 rounded-full transition-colors ${showNotifications ? 'bg-vitta-secondary/10 text-vitta-primary' : 'text-gray-400 hover:text-vitta-primary hover:bg-gray-50'}`}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-vitta-red rounded-full ring-2 ring-white animate-pulse"></span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 top-full mt-3 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden animate-[fadeIn_0.2s_ease-out] z-50">
              <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                 <h4 className="font-bold text-gray-800 text-sm">Notificações</h4>
                 {unreadCount > 0 && (
                   <button 
                      onClick={onMarkAllAsRead} 
                      className="text-[10px] text-vitta-primary font-bold hover:underline"
                   >
                      Marcar lidas
                   </button>
                 )}
              </div>
              <div className="max-h-[300px] overflow-y-auto custom-scroll">
                 {notifications.length > 0 ? notifications.slice(0, 5).map(notif => (
                   <div 
                      key={notif.id} 
                      onClick={() => onMarkAsRead(notif.id)}
                      className={`p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer relative ${!notif.read ? 'bg-blue-50/30' : ''}`}
                    >
                      {!notif.read && <div className="absolute left-2 top-1/2 -translate-y-1/2 w-1 h-10 bg-vitta-secondary rounded-full"></div>}
                      <div className="flex gap-3 pl-2">
                        <div className={`mt-1 shrink-0`}>
                           {notif.type === 'info' && <Clock size={16} className="text-blue-500" />}
                           {notif.type === 'warning' && <AlertCircle size={16} className="text-orange-500" />}
                           {notif.type === 'success' && <CheckCircle size={16} className="text-green-500" />}
                        </div>
                        <div>
                           <p className={`text-sm ${!notif.read ? 'font-bold text-gray-800' : 'text-gray-600'}`}>{notif.title}</p>
                           <p className="text-xs text-gray-500 mt-0.5">{notif.desc}</p>
                           <p className="text-[10px] text-gray-400 mt-2">{notif.time}</p>
                        </div>
                      </div>
                   </div>
                 )) : (
                   <div className="p-6 text-center text-gray-400 text-sm">Nenhuma notificação.</div>
                 )}
              </div>
              <button 
                 onClick={() => {
                   setShowNotifications(false);
                   navigate('/notifications');
                 }}
                 className="w-full py-3 text-center text-xs font-bold text-gray-500 hover:bg-gray-50 hover:text-vitta-primary transition-colors border-t border-gray-100"
              >
                 Ver todas as notificações
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

const PrivateLayout = ({ onLogout }: { onLogout: () => void }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // Notification State Lifted Up
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const markAsRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getPageTitle = (path: string) => {
    switch(path) {
      case '/': return 'Visão Geral';
      case '/agenda': return 'Agenda';
      case '/tasks': return 'Minhas Tarefas';
      case '/clients': return 'Gestão de Clientes';
      case '/integrations': return 'Central de Conexões';
      case '/services': return 'Catálogo de Serviços';
      case '/financial': return 'Controle Financeiro';
      case '/employees': return 'Equipe';
      case '/suppliers': return 'Fornecedores';
      case '/reports': return 'Relatórios';
      case '/feedback': return 'Satisfação do Cliente';
      case '/settings': return 'Configurações do Sistema';
      case '/notifications': return 'Notificações';
      default: return path.replace('/', '').charAt(0).toUpperCase() + path.slice(2);
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="flex h-screen bg-vitta-bg overflow-hidden font-sans">
      <Sidebar 
        isOpen={sidebarOpen} 
        toggle={() => setSidebarOpen(!sidebarOpen)} 
        onLogout={onLogout} 
        onItemClick={() => setSidebarOpen(false)}
        unreadCount={unreadCount}
      />
      
      <div className="flex-1 flex flex-col h-full lg:ml-64 relative transition-all duration-300">
        <Topbar 
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
          title={getPageTitle(location.pathname)} 
          notifications={notifications}
          onMarkAsRead={markAsRead}
          onMarkAllAsRead={markAllAsRead}
        />
        
        <main className="flex-1 overflow-hidden p-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/agenda" element={<Agenda />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/integrations" element={<Integrations />} />
            <Route path="/services" element={<Services />} />
            <Route path="/financial" element={<Financial />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/suppliers" element={<Suppliers />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/notifications" element={
              <NotificationsPage 
                notifications={notifications} 
                onMarkAsRead={markAsRead} 
                onMarkAllAsRead={markAllAsRead} 
                onDelete={deleteNotification}
              />
            } />
          </Routes>
        </main>
      </div>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        {!isAuthenticated && (
          <>
            <Route path="/login" element={<Login onLogin={() => setIsAuthenticated(true)} />} />
            <Route path="/register" element={<Register onLogin={() => setIsAuthenticated(true)} />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        )}

        {/* Private Routes */}
        {isAuthenticated && (
          <>
             <Route path="/*" element={<PrivateLayout onLogout={() => setIsAuthenticated(false)} />} />
          </>
        )}
      </Routes>
    </Router>
  );
};

export default App;
