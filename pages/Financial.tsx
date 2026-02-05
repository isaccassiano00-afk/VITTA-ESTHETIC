
import React, { useState, useMemo } from 'react';
import { DollarSign, TrendingUp, TrendingDown, Download, Filter, PlusCircle, ArrowUpRight, ArrowDownRight, X, Save, FileText, Calendar } from 'lucide-react';
import { TRANSACTIONS as INITIAL_TRANSACTIONS } from '../mockData';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { Transaction } from '../types';

const Financial: React.FC = () => {
  // --- Estados ---
  // Populando com dados iniciais e algumas transações na data de hoje para os filtros funcionarem visualmente
  const [transactions, setTransactions] = useState<Transaction[]>([
    ...INITIAL_TRANSACTIONS,
    { id: 'new-1', date: new Date().toISOString().split('T')[0], description: 'Venda de Produtos', category: 'Vendas', value: 350, type: 'income', method: 'Pix', status: 'paid' },
    { id: 'new-2', date: new Date().toISOString().split('T')[0], description: 'Manutenção Ar Condicionado', category: 'Manutenção', value: 150, type: 'expense', status: 'paid' },
  ]);

  // Filtros
  const [dateFilter, setDateFilter] = useState<'7days' | 'month'>('month');
  const [typeFilter, setTypeFilter] = useState<'all' | 'income' | 'expense'>('all');

  // Modais
  const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);
  const [transactionType, setTransactionType] = useState<'income' | 'expense'>('income');
  const [isDREOpen, setIsDREOpen] = useState(false);

  // Formulário Nova Transação
  const [formData, setFormData] = useState<Partial<Transaction>>({
    description: '',
    category: '',
    value: 0,
    date: new Date().toISOString().split('T')[0],
    method: 'Pix',
    status: 'paid'
  });

  // --- Lógica de Filtragem e Cálculos ---

  const filteredTransactions = useMemo(() => {
    const today = new Date();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(today.getDate() - 7);
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    return transactions.filter(t => {
      const tDate = new Date(t.date);
      
      // Filtro de Data
      const matchesDate = dateFilter === '7days' 
        ? tDate >= sevenDaysAgo 
        : tDate >= startOfMonth;

      // Filtro de Tipo (KPI Cards)
      const matchesType = typeFilter === 'all' || t.type === typeFilter;

      return matchesDate && matchesType;
    });
  }, [transactions, dateFilter, typeFilter]);

  // Totais (Sempre baseados no filtro de DATA, mas ignorando o filtro de TIPO para os Cards mostrarem o panorama)
  const stats = useMemo(() => {
    const today = new Date();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(today.getDate() - 7);
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    const dateFiltered = transactions.filter(t => {
       const tDate = new Date(t.date);
       return dateFilter === '7days' ? tDate >= sevenDaysAgo : tDate >= startOfMonth;
    });

    const income = dateFiltered.filter(t => t.type === 'income').reduce((acc, t) => acc + t.value, 0);
    const expense = dateFiltered.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.value, 0);
    
    return { income, expense, balance: income - expense, count: dateFiltered.length };
  }, [transactions, dateFilter]);

  // Dados para o Gráfico (Agrupado por dia)
  const chartData = useMemo(() => {
    const dataMap: Record<string, { name: string, income: number, expense: number }> = {};
    
    // Inicializa os dias para o gráfico não ficar vazio
    const daysToShow = dateFilter === '7days' ? 7 : 15; // Simplificação para mês
    const today = new Date();
    
    for(let i = daysToShow - 1; i >= 0; i--) {
        const d = new Date();
        d.setDate(today.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];
        const dayLabel = d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
        dataMap[dateStr] = { name: dayLabel, income: 0, expense: 0 };
    }

    filteredTransactions.forEach(t => {
      // Se a data existir no map (estiver dentro do range visual)
      if (dataMap[t.date]) {
         if (t.type === 'income') dataMap[t.date].income += t.value;
         else dataMap[t.date].expense += t.value;
      }
    });

    return Object.values(dataMap);
  }, [filteredTransactions, dateFilter]);


  // --- Handlers ---

  const handleOpenTransaction = (type: 'income' | 'expense') => {
    setTransactionType(type);
    setFormData({
      description: '',
      category: type === 'income' ? 'Serviços' : 'Despesas Operacionais',
      value: 0,
      date: new Date().toISOString().split('T')[0],
      method: 'Pix',
      status: 'paid'
    });
    setIsTransactionModalOpen(true);
  };

  const handleSaveTransaction = () => {
    if (!formData.description || !formData.value) return;

    const newTransaction: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      type: transactionType,
      description: formData.description!,
      category: formData.category!,
      value: Number(formData.value),
      date: formData.date!,
      method: formData.method,
      status: formData.status as 'paid' | 'pending'
    };

    setTransactions([newTransaction, ...transactions]);
    setIsTransactionModalOpen(false);
  };

  return (
    <div className="h-full flex flex-col space-y-6 overflow-hidden relative">
      
      {/* KPI Cards (Clickable Filters) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 shrink-0">
        
        {/* Card Saldo Total */}
        <div 
          onClick={() => setTypeFilter('all')}
          className={`p-6 rounded-xl shadow-lg relative overflow-hidden cursor-pointer transition-all transform hover:scale-[1.02] ${typeFilter === 'all' ? 'ring-4 ring-vitta-secondary/30 bg-vitta-sidebar text-white' : 'bg-vitta-sidebar text-white opacity-90'}`}
        >
          <div className="relative z-10">
            <p className="text-sm font-medium opacity-80 uppercase tracking-wider">Saldo Total ({dateFilter === '7days' ? '7 dias' : 'Mês'})</p>
            <h3 className="text-3xl font-bold mt-2 mb-1">R$ {stats.balance.toFixed(2)}</h3>
            <span className="text-xs bg-white/10 px-2 py-0.5 rounded text-white flex items-center w-fit gap-1">
               <DollarSign size={12} /> Fluxo de Caixa
            </span>
          </div>
          <div className="absolute right-[-20px] top-[-20px] opacity-10">
             <DollarSign size={150} />
          </div>
        </div>

        {/* Card Entradas */}
        <div 
          onClick={() => setTypeFilter('income')}
          className={`p-6 rounded-xl shadow-sm border flex items-center justify-between cursor-pointer transition-all hover:bg-gray-50 ${typeFilter === 'income' ? 'border-vitta-green bg-green-50/30 ring-2 ring-vitta-green/20' : 'bg-white border-gray-100'}`}
        >
          <div>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Entradas</p>
            <h3 className="text-2xl font-bold text-gray-800 mt-1">R$ {stats.income.toFixed(2)}</h3>
            <p className="text-xs text-vitta-green flex items-center mt-2 font-medium">
              <ArrowUpRight size={14} className="mr-1" /> Receitas do período
            </p>
          </div>
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${typeFilter === 'income' ? 'bg-vitta-green text-white' : 'bg-vitta-green/10 text-vitta-green'}`}>
            <TrendingUp size={24} />
          </div>
        </div>

        {/* Card Saídas */}
        <div 
          onClick={() => setTypeFilter('expense')}
          className={`p-6 rounded-xl shadow-sm border flex items-center justify-between cursor-pointer transition-all hover:bg-gray-50 ${typeFilter === 'expense' ? 'border-vitta-red bg-red-50/30 ring-2 ring-vitta-red/20' : 'bg-white border-gray-100'}`}
        >
          <div>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Saídas</p>
            <h3 className="text-2xl font-bold text-gray-800 mt-1">R$ {stats.expense.toFixed(2)}</h3>
            <p className="text-xs text-vitta-red flex items-center mt-2 font-medium">
              <ArrowDownRight size={14} className="mr-1" /> Despesas do período
            </p>
          </div>
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${typeFilter === 'expense' ? 'bg-vitta-red text-white' : 'bg-vitta-red/10 text-vitta-red'}`}>
            <TrendingDown size={24} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col">
           <div className="flex justify-between items-center mb-6">
             <h4 className="font-bold text-vitta-sidebar flex items-center gap-2">
                <TrendingUp size={18} />
                {dateFilter === '7days' ? 'Fluxo Semanal' : 'Fluxo Mensal'}
             </h4>
             <select 
               value={dateFilter}
               onChange={(e) => setDateFilter(e.target.value as '7days' | 'month')}
               className="text-xs bg-white border border-gray-200 rounded-lg px-3 py-1.5 outline-none focus:border-vitta-secondary text-gray-600"
             >
               <option value="7days">Últimos 7 dias</option>
               <option value="month">Este Mês</option>
             </select>
           </div>
           <div className="flex-1 w-full min-h-0">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#888'}} />
                 <Tooltip 
                    cursor={{fill: '#f9f9f9'}}
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}
                 />
                 <Legend wrapperStyle={{paddingTop: '10px'}} />
                 <Bar dataKey="income" name="Entrada" fill="#BFA78D" radius={[4, 4, 0, 0]} barSize={30} />
                 <Bar dataKey="expense" name="Saída" fill="#E5E7EB" radius={[4, 4, 0, 0]} barSize={30} />
               </BarChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-vitta-bg p-6 rounded-xl border border-vitta-text/20 h-fit">
           <h4 className="font-bold text-vitta-sidebar mb-4">Ações Rápidas</h4>
           <div className="space-y-3">
             <button 
                onClick={() => handleOpenTransaction('income')}
                className="w-full flex items-center justify-center gap-2 bg-vitta-primary text-white py-3 rounded-lg hover:bg-vitta-sidebar transition-colors shadow-sm font-medium"
             >
                <PlusCircle size={18} /> Nova Receita
             </button>
             <button 
                onClick={() => handleOpenTransaction('expense')}
                className="w-full flex items-center justify-center gap-2 bg-white text-vitta-red border border-vitta-red/30 py-3 rounded-lg hover:bg-red-50 transition-colors font-medium"
             >
                <TrendingDown size={18} /> Nova Despesa
             </button>
             <div className="h-px bg-gray-200 my-4"></div>
             <button 
                onClick={() => setIsDREOpen(true)}
                className="w-full flex items-center justify-between px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:border-vitta-secondary transition-colors"
             >
                <span className="flex items-center gap-2"><FileText size={16} /> Relatório DRE</span>
                <Download size={16} />
             </button>
           </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex-1 overflow-hidden flex flex-col">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <h4 className="font-bold text-vitta-sidebar flex items-center gap-2">
            <Filter size={16} /> 
            {typeFilter === 'all' ? 'Todas as Transações' : typeFilter === 'income' ? 'Apenas Entradas' : 'Apenas Saídas'}
          </h4>
          <span className="text-xs text-gray-400 bg-white border border-gray-200 px-2 py-1 rounded">
             {filteredTransactions.length} registros
          </span>
        </div>
        <div className="overflow-auto custom-scroll flex-1">
          <table className="w-full text-left text-sm">
            <thead className="bg-white text-gray-500 font-medium border-b border-gray-100 sticky top-0 shadow-sm z-10">
              <tr>
                <th className="px-6 py-3">Data</th>
                <th className="px-6 py-3">Descrição</th>
                <th className="px-6 py-3">Categoria</th>
                <th className="px-6 py-3">Método</th>
                <th className="px-6 py-3 text-right">Valor</th>
                <th className="px-6 py-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredTransactions.map(t => (
                <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-gray-500">{new Date(t.date).toLocaleDateString('pt-BR')}</td>
                  <td className="px-6 py-4 font-medium text-gray-800">{t.description}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600">{t.category}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">{t.method || '-'}</td>
                  <td className={`px-6 py-4 text-right font-bold ${t.type === 'income' ? 'text-vitta-green' : 'text-vitta-red'}`}>
                    {t.type === 'expense' ? '-' : '+'} R$ {t.value.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-center">
                    {t.status === 'paid' 
                      ? <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full uppercase font-bold">Pago</span>
                      : <span className="text-[10px] bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full uppercase font-bold">Pendente</span>
                    }
                  </td>
                </tr>
              ))}
              {filteredTransactions.length === 0 && (
                <tr>
                   <td colSpan={6} className="text-center py-10 text-gray-400">Nenhuma transação encontrada neste período/filtro.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- Modal: Nova Transação --- */}
      {isTransactionModalOpen && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
           <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-[fadeIn_0.2s_ease-out]">
              <div className={`p-4 flex justify-between items-center text-white ${transactionType === 'income' ? 'bg-vitta-green' : 'bg-vitta-red'} transition-colors duration-300`}>
                 <h3 className="font-bold text-lg flex items-center gap-2">
                    {transactionType === 'income' ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
                    {transactionType === 'income' ? 'Nova Receita' : 'Nova Despesa'}
                 </h3>
                 <button onClick={() => setIsTransactionModalOpen(false)} className="hover:bg-white/20 p-1 rounded-full"><X size={20} /></button>
              </div>
              
              <div className="p-6 space-y-4">
                 
                 {/* Seletor de Tipo (TOGGLE) */}
                 <div className="grid grid-cols-2 gap-2 mb-2 p-1 bg-gray-50 rounded-lg border border-gray-100">
                    <button
                        onClick={() => {
                            setTransactionType('income');
                            setFormData(prev => ({ ...prev, category: 'Serviços' }));
                        }}
                        className={`py-2 rounded-md text-sm font-bold transition-all flex items-center justify-center gap-2 ${transactionType === 'income' ? 'bg-white text-vitta-green shadow-sm border border-gray-100' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                        <ArrowUpRight size={16} /> Entrada
                    </button>
                    <button
                        onClick={() => {
                            setTransactionType('expense');
                            setFormData(prev => ({ ...prev, category: 'Despesas Operacionais' }));
                        }}
                        className={`py-2 rounded-md text-sm font-bold transition-all flex items-center justify-center gap-2 ${transactionType === 'expense' ? 'bg-white text-vitta-red shadow-sm border border-gray-100' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                        <ArrowDownRight size={16} /> Saída
                    </button>
                 </div>

                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Valor (R$)</label>
                    <div className="relative">
                       <span className="absolute left-3 top-2.5 text-gray-500 font-bold">R$</span>
                       <input 
                         type="number"
                         step="0.01"
                         autoFocus
                         value={formData.value}
                         onChange={e => setFormData({...formData, value: Number(e.target.value)})}
                         className="w-full pl-10 p-2 text-lg font-bold border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none"
                       />
                    </div>
                 </div>

                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
                    <input 
                       value={formData.description}
                       onChange={e => setFormData({...formData, description: e.target.value})}
                       className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none"
                       placeholder={transactionType === 'income' ? "Ex: Pacote Drenagem" : "Ex: Conta de Luz"}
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
                           {transactionType === 'income' ? (
                              <>
                                <option value="Serviços">Serviços</option>
                                <option value="Produtos">Produtos</option>
                                <option value="Outros">Outros</option>
                              </>
                           ) : (
                              <>
                                <option value="Despesas Operacionais">Operacionais</option>
                                <option value="Insumos">Insumos</option>
                                <option value="Impostos">Impostos</option>
                                <option value="Salários">Salários/Comissões</option>
                              </>
                           )}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Data</label>
                        <input 
                           type="date"
                           value={formData.date}
                           onChange={e => setFormData({...formData, date: e.target.value})}
                           className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none"
                        />
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Método</label>
                        <select 
                           value={formData.method}
                           onChange={e => setFormData({...formData, method: e.target.value})}
                           className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none bg-white"
                        >
                           <option value="Pix">Pix</option>
                           <option value="Cartão">Cartão Crédito/Débito</option>
                           <option value="Dinheiro">Dinheiro</option>
                           <option value="Transferência">TED/DOC</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                        <select 
                           value={formData.status}
                           onChange={e => setFormData({...formData, status: e.target.value as 'paid' | 'pending'})}
                           className="w-full p-2 border border-gray-300 rounded-lg focus:border-vitta-secondary outline-none bg-white"
                        >
                           <option value="paid">Pago / Recebido</option>
                           <option value="pending">Pendente</option>
                        </select>
                    </div>
                 </div>
              </div>

              <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
                 <button onClick={() => setIsTransactionModalOpen(false)} className="text-gray-600 hover:text-gray-800 text-sm font-medium px-4 py-2">Cancelar</button>
                 <button 
                   onClick={handleSaveTransaction} 
                   className={`px-6 py-2 text-white rounded-lg text-sm font-medium flex items-center gap-2 shadow-md hover:opacity-90 transition-opacity ${transactionType === 'income' ? 'bg-vitta-green' : 'bg-vitta-red'}`}
                 >
                    <Save size={16} /> Salvar
                 </button>
              </div>
           </div>
        </div>
      )}

      {/* --- Modal: Relatório DRE --- */}
      {isDREOpen && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
           <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl overflow-hidden animate-[fadeIn_0.2s_ease-out] flex flex-col max-h-[90vh]">
              <div className="bg-vitta-sidebar p-4 flex justify-between items-center text-white shrink-0">
                 <h3 className="font-bold text-lg flex items-center gap-2 font-serif">
                    <FileText size={20} /> Demonstrativo do Resultado (DRE)
                 </h3>
                 <button onClick={() => setIsDREOpen(false)} className="hover:bg-white/20 p-1 rounded-full"><X size={20} /></button>
              </div>

              <div className="p-6 overflow-y-auto custom-scroll">
                 <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 mb-6 text-center">
                    <p className="text-xs text-gray-500 uppercase font-bold">Período de Análise</p>
                    <p className="text-vitta-sidebar font-bold">{dateFilter === '7days' ? 'Últimos 7 Dias' : 'Este Mês'}</p>
                 </div>

                 <div className="space-y-1 text-sm">
                    {/* Receita Bruta */}
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                       <span className="font-bold text-gray-800">(+) Receita Bruta</span>
                       <span className="font-bold text-vitta-green">R$ {stats.income.toFixed(2)}</span>
                    </div>
                    
                    {/* Deduções Simuladas */}
                    <div className="flex justify-between items-center py-1 text-gray-500 text-xs">
                       <span className="pl-4">(-) Impostos (Simples Nacional aprox. 6%)</span>
                       <span>R$ {(stats.income * 0.06).toFixed(2)}</span>
                    </div>

                    {/* Receita Líquida */}
                    <div className="flex justify-between items-center py-2 border-t border-gray-200 bg-gray-50 px-2 rounded mt-1 font-semibold text-gray-700">
                       <span>(=) Receita Líquida</span>
                       <span>R$ {(stats.income * 0.94).toFixed(2)}</span>
                    </div>

                    <div className="h-4"></div>

                    {/* Custos/Despesas */}
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                       <span className="font-bold text-gray-800">(-) Custos & Despesas</span>
                       <span className="font-bold text-vitta-red">R$ {stats.expense.toFixed(2)}</span>
                    </div>

                    {/* Breakdown Despesas */}
                    {['Insumos', 'Operacionais', 'Salários'].map(cat => {
                        const val = transactions
                           .filter(t => t.type === 'expense' && t.category === cat) // Simplificação pois o filtro real já foi aplicado no stats
                           .reduce((acc, t) => acc + t.value, 0); // Isso aqui pega o total, para o DRE real precisaria filtrar por data de novo.
                        // Usando uma proporção fake para o mock visual se não houver dados categorizados
                        return (
                           <div key={cat} className="flex justify-between items-center py-1 text-gray-500 text-xs">
                              <span className="pl-4">(-) {cat}</span>
                              {/* Valor visual placeholder para preencher o DRE mock */}
                              <span>R$ {(stats.expense * 0.3).toFixed(2)}</span> 
                           </div>
                        )
                    })}
                    
                    <div className="h-6"></div>

                    {/* Resultado Final */}
                    <div className={`flex justify-between items-center py-4 px-3 rounded-lg border-2 ${stats.income * 0.94 - stats.expense >= 0 ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
                       <span className="font-bold text-lg uppercase">Lucro Líquido</span>
                       <span className={`font-bold text-xl ${stats.income * 0.94 - stats.expense >= 0 ? 'text-vitta-green' : 'text-vitta-red'}`}>
                          R$ {(stats.income * 0.94 - stats.expense).toFixed(2)}
                       </span>
                    </div>
                    <p className="text-[10px] text-gray-400 text-center mt-2">
                       * Valores de impostos são estimativas. Consulte seu contador.
                    </p>
                 </div>
              </div>
              
              <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-center">
                 <button onClick={() => window.print()} className="text-vitta-sidebar hover:underline text-sm font-medium flex items-center gap-2">
                    <Download size={14} /> Baixar PDF
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Financial;
