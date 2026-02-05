
import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, AreaChart, Area, CartesianGrid, PieChart, Pie, Cell, Legend } from 'recharts';
import { Calendar, ChevronDown } from 'lucide-react';

const Reports: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'semester'>('semester');

  // --- Dados Mockados por Período ---
  
  // 1. Crescimento (Area Chart)
  const semesterGrowth = [
    { name: 'Jan', value: 4000 }, { name: 'Fev', value: 3000 },
    { name: 'Mar', value: 5000 }, { name: 'Abr', value: 4500 },
    { name: 'Mai', value: 6000 }, { name: 'Jun', value: 5500 },
  ];

  const monthGrowth = [
    { name: 'Sem 1', value: 1200 }, { name: 'Sem 2', value: 950 },
    { name: 'Sem 3', value: 1400 }, { name: 'Sem 4', value: 1800 },
  ];

  const weekGrowth = [
    { name: 'Seg', value: 200 }, { name: 'Ter', value: 450 },
    { name: 'Qua', value: 300 }, { name: 'Qui', value: 500 },
    { name: 'Sex', value: 750 }, { name: 'Sáb', value: 900 },
    { name: 'Dom', value: 150 },
  ];

  // 2. Serviços (Pie Chart)
  const semesterServices = [
    { name: 'Rosto', value: 400 }, { name: 'Corpo', value: 300 }, { name: 'Unhas', value: 300 },
  ];
  const monthServices = [
    { name: 'Rosto', value: 120 }, { name: 'Corpo', value: 90 }, { name: 'Unhas', value: 150 },
  ];
  const weekServices = [
    { name: 'Rosto', value: 30 }, { name: 'Corpo', value: 25 }, { name: 'Unhas', value: 45 },
  ];

  // 3. Métricas (KPIs)
  const metrics = {
    semester: { ticket: 'R$ 185,00', newClients: 145, retention: '68%', occupation: '82%' },
    month: { ticket: 'R$ 170,00', newClients: 24, retention: '70%', occupation: '78%' },
    week: { ticket: 'R$ 190,00', newClients: 6, retention: '75%', occupation: '85%' },
  };

  const COLORS = ['#75604E', '#BFA78D', '#D1C4E9'];

  // --- Computed Data ---
  const currentGrowthData = useMemo(() => {
    if (timeRange === 'week') return weekGrowth;
    if (timeRange === 'month') return monthGrowth;
    return semesterGrowth;
  }, [timeRange]);

  const currentServiceData = useMemo(() => {
    if (timeRange === 'week') return weekServices;
    if (timeRange === 'month') return monthServices;
    return semesterServices;
  }, [timeRange]);

  const currentMetrics = metrics[timeRange];

  const getLabel = () => {
    switch(timeRange) {
        case 'week': return 'Esta Semana';
        case 'month': return 'Este Mês';
        default: return 'Este Semestre';
    }
  };

  return (
    <div className="h-full overflow-y-auto custom-scroll pb-20">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-vitta-sidebar">Relatórios de Desempenho</h2>
        
        {/* Dropdown de Filtro */}
        <div className="relative group">
            <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm text-sm text-gray-600 hover:border-vitta-secondary transition-colors">
                <Calendar size={16} />
                <span className="font-medium min-w-[100px] text-left">{getLabel()}</span>
                <ChevronDown size={14} className="text-gray-400" />
            </button>
            
            <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 p-1 z-20 hidden group-hover:block hover:block animate-[fadeIn_0.1s_ease-out]">
                <button onClick={() => setTimeRange('week')} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${timeRange === 'week' ? 'bg-vitta-bg text-vitta-primary font-bold' : 'text-gray-600 hover:bg-gray-50'}`}>Esta Semana</button>
                <button onClick={() => setTimeRange('month')} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${timeRange === 'month' ? 'bg-vitta-bg text-vitta-primary font-bold' : 'text-gray-600 hover:bg-gray-50'}`}>Este Mês</button>
                <button onClick={() => setTimeRange('semester')} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${timeRange === 'semester' ? 'bg-vitta-bg text-vitta-primary font-bold' : 'text-gray-600 hover:bg-gray-50'}`}>Este Semestre</button>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
         {/* Revenue Growth */}
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
           <h3 className="font-bold text-gray-700 mb-4">Crescimento de Receita ({getLabel()})</h3>
           <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={currentGrowthData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#75604E" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#75604E" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#999', fontSize: 12}} />
                  <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#75604E" 
                    strokeWidth={3} 
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                    animationDuration={1000}
                  />
                </AreaChart>
             </ResponsiveContainer>
           </div>
         </div>

         {/* Categories */}
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
           <h3 className="font-bold text-gray-700 mb-4">Distribuição por Categoria</h3>
           <div className="h-64 flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={currentServiceData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    animationDuration={1000}
                  >
                    {currentServiceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
             </ResponsiveContainer>
           </div>
         </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
         <div className="bg-vitta-card p-5 rounded-xl border border-vitta-text/20 transition-all hover:shadow-md">
            <p className="text-xs text-gray-500 uppercase tracking-wider font-bold">Ticket Médio</p>
            <p className="text-2xl font-bold text-vitta-primary mt-1">{currentMetrics.ticket}</p>
            <span className="text-xs text-vitta-green font-medium flex items-center gap-1">
               <span className="w-1.5 h-1.5 rounded-full bg-vitta-green"></span> Em alta
            </span>
         </div>
         <div className="bg-vitta-card p-5 rounded-xl border border-vitta-text/20 transition-all hover:shadow-md">
            <p className="text-xs text-gray-500 uppercase tracking-wider font-bold">Novos Clientes</p>
            <p className="text-2xl font-bold text-vitta-primary mt-1">{currentMetrics.newClients}</p>
            <span className="text-xs text-vitta-green font-medium">+2 vs anterior</span>
         </div>
         <div className="bg-vitta-card p-5 rounded-xl border border-vitta-text/20 transition-all hover:shadow-md">
            <p className="text-xs text-gray-500 uppercase tracking-wider font-bold">Taxa de Retorno</p>
            <p className="text-2xl font-bold text-vitta-primary mt-1">{currentMetrics.retention}</p>
            <span className="text-xs text-gray-400 font-medium">Estável</span>
         </div>
         <div className="bg-vitta-card p-5 rounded-xl border border-vitta-text/20 transition-all hover:shadow-md">
            <p className="text-xs text-gray-500 uppercase tracking-wider font-bold">Ocupação Agenda</p>
            <p className="text-2xl font-bold text-vitta-primary mt-1">{currentMetrics.occupation}</p>
            <span className="text-xs text-vitta-red font-medium">-3% vs anterior</span>
         </div>
      </div>
    </div>
  );
};

export default Reports;
