
import React from 'react';
import { Star, MessageCircle, ThumbsUp, Heart, TrendingUp } from 'lucide-react';
import { FEEDBACKS, CLIENTS } from '../mockData';

const Feedback: React.FC = () => {
  return (
    <div className="h-full overflow-y-auto custom-scroll pb-20">
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-vitta-sidebar text-white p-6 rounded-xl shadow-lg flex items-center justify-between">
             <div>
                <p className="text-sm opacity-80 uppercase tracking-wider font-medium">NPS Score</p>
                <h2 className="text-4xl font-bold mt-1">78</h2>
                <span className="text-xs bg-white/20 px-2 py-0.5 rounded mt-2 inline-block">Zona de Excelência</span>
             </div>
             <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center">
                <Heart size={32} />
             </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
             <div className="flex items-center gap-2 mb-2">
                <span className="text-3xl font-bold text-gray-800">4.9</span>
                <div className="flex text-vitta-yellow">
                  <Star size={20} fill="currentColor" />
                  <Star size={20} fill="currentColor" />
                  <Star size={20} fill="currentColor" />
                  <Star size={20} fill="currentColor" />
                  <Star size={20} fill="currentColor" />
                </div>
             </div>
             <p className="text-sm text-gray-500">Média geral de avaliações (últimos 30 dias)</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <h4 className="font-bold text-gray-700 mb-3 text-sm uppercase">Elogios Recentes</h4>
             <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold border border-green-100">Atendimento (12)</span>
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold border border-blue-100">Pontualidade (8)</span>
                <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-bold border border-purple-100">Ambiente (15)</span>
             </div>
          </div>
       </div>

       <h3 className="text-xl font-bold text-vitta-sidebar mb-4 flex items-center gap-2">
          <MessageCircle /> Avaliações de Clientes
       </h3>
       
       <div className="space-y-4">
          {FEEDBACKS.map(feedback => {
             const client = CLIENTS.find(c => c.id === feedback.clientId);
             return (
               <div key={feedback.id} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:border-vitta-secondary transition-colors">
                  <div className="flex justify-between items-start mb-3">
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-vitta-bg text-vitta-sidebar font-bold flex items-center justify-center">
                           {client?.name.substring(0,2).toUpperCase()}
                        </div>
                        <div>
                           <p className="font-bold text-gray-800">{client?.name}</p>
                           <p className="text-xs text-gray-400">{new Date(feedback.date).toLocaleDateString('pt-BR')}</p>
                        </div>
                     </div>
                     <div className="flex gap-1">
                        {[1,2,3,4,5].map(star => (
                           <Star 
                             key={star} 
                             size={16} 
                             className={star <= feedback.rating ? "text-vitta-yellow fill-vitta-yellow" : "text-gray-200"} 
                           />
                        ))}
                     </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">"{feedback.comment}"</p>
                  
                  <div className="flex items-center gap-2">
                     {feedback.tags.map(tag => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-500 rounded font-medium border border-gray-200">
                           #{tag}
                        </span>
                     ))}
                  </div>
               </div>
             );
          })}
       </div>
    </div>
  );
};

export default Feedback;
