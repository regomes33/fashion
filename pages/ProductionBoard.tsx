import React from 'react';
import { IMAGES } from '../constants';
import { KanbanItem } from '../types';

export const ProductionBoard: React.FC = () => {
  const items: KanbanItem[] = [
    { id: 'BS-01', title: 'Blusa de Seda', qty: 200, priority: 'LOW', image: IMAGES.fabric_silk, status: 'BACKLOG', issue: 'Falta dados de aviamento' },
    { id: 'CA-20', title: 'Camisa Algodão', qty: 450, priority: 'LOW', image: IMAGES.fabric_linen, status: 'BACKLOG' },
    { id: 'CL-99', title: 'Casaco de Lã', qty: 50, priority: 'HIGH', image: IMAGES.jacket_sketch, status: 'CUTTING', progress: 20 },
    { id: 'CL-22', title: 'Camisa Linho', qty: 120, priority: 'MED', image: IMAGES.fabric_linen, status: 'CUTTING', progress: 45 },
    { id: 'CL-44', title: 'Calça Linho', qty: 150, priority: 'MED', image: IMAGES.denim_jacket, status: 'SEWING', progress: 65 },
    { id: 'RG-12', title: 'Regata Floral', qty: 80, priority: 'LOW', image: IMAGES.print_floral, status: 'SEWING', progress: 88 },
    { id: 'VT-33', title: 'Vestido Midi', qty: 100, priority: 'HIGH', image: IMAGES.tech_trench, status: 'FINISHING', progress: 95 },
  ];

  const statusLabels: Record<string, string> = {
    'BACKLOG': 'Aguardando',
    'CUTTING': 'Corte',
    'SEWING': 'Costura',
    'FINISHING': 'Acabamento'
  };

  const priorityLabels: Record<string, string> = {
    'LOW': 'BAIXA',
    'MED': 'MÉDIA',
    'HIGH': 'ALTA'
  };

  const renderColumn = (title: string, status: string, count: number) => (
    <div className="w-[85vw] md:w-[360px] shrink-0 h-full snap-center border-r border-white/5 flex flex-col bg-[#17171c]">
      <div className="px-4 py-3 flex items-center justify-between sticky top-0 bg-[#17171c]/95 backdrop-blur z-10">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-bold text-white">{title}</h3>
          <span className="flex items-center justify-center h-5 min-w-5 px-1.5 rounded-full bg-white/10 text-[10px] font-bold text-gray-300">{count}</span>
        </div>
        <button className="text-gray-400 hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-[20px]">more_horiz</span>
        </button>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-20 space-y-3">
        {items.filter(i => i.status === status).map((item) => (
          <div key={item.id} className={`group relative flex flex-col gap-3 p-3 rounded-lg bg-[#242429] shadow-sm border border-white/5 active:scale-[0.98] transition-all duration-200 ${item.priority === 'HIGH' ? 'border-l-[3px] border-l-[#6a2a44]' : ''}`}>
            <div className="flex gap-3">
              <div className="h-16 w-16 shrink-0 rounded bg-gray-800 bg-cover bg-center" style={{ backgroundImage: `url(${item.image})` }}></div>
              <div className="flex flex-col justify-between py-0.5 flex-1 min-w-0">
                <div>
                  <div className="flex justify-between items-start">
                    <p className="text-sm font-bold truncate text-white">#{item.id} • {item.title}</p>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${item.priority === 'HIGH' ? 'bg-[#6a2a44]/20 text-[#ff6b8a]' : item.priority === 'MED' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-white/5 text-gray-500'}`}>
                      {priorityLabels[item.priority]}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">{item.qty} unidades</p>
                </div>
                {item.issue && (
                  <div className="flex items-center gap-1.5 mt-2">
                    <span className="material-symbols-outlined text-[10px] text-orange-500">warning</span>
                    <span className="text-[10px] text-orange-400 font-medium">{item.issue}</span>
                  </div>
                )}
              </div>
            </div>
            {item.progress !== undefined && (
              <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-[#1fad96] rounded-full transition-all" style={{ width: `${item.progress}%` }}></div>
                </div>
                <span className="text-xs font-bold text-white tabular-nums">{item.progress}%</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-[#17171c] text-white font-sans">
      <header className="shrink-0 bg-[#17171c] border-b border-white/5 z-20">
        <div className="flex items-center p-4 justify-between">
          <button className="text-white flex size-10 shrink-0 items-center justify-center rounded hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined">menu</span>
          </button>
          <div className="flex flex-col items-center">
            <h2 className="text-sm font-medium text-gray-400 uppercase tracking-widest text-[10px]">Fashion360</h2>
            <h1 className="text-lg font-bold leading-tight tracking-tight">Painel de Produção</h1>
          </div>
          <button className="flex size-10 items-center justify-center rounded hover:bg-white/10 transition-colors text-white">
            <span className="material-symbols-outlined">search</span>
          </button>
        </div>
        <div className="flex gap-2 px-4 pb-4 overflow-x-auto hide-scrollbar">
          <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded bg-[#2c2c33] pl-3 pr-2 border border-white/5">
            <span className="material-symbols-outlined text-[18px]">filter_list</span>
            <span className="text-xs font-bold uppercase tracking-wide">Filtrar</span>
          </button>
          <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded bg-transparent border border-white/20 pl-3 pr-2">
            <span className="text-sm font-medium">Coleção: Outono/Inverno 24</span>
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-x-auto snap-x snap-mandatory flex w-full pb-20">
        {renderColumn(statusLabels['BACKLOG'], 'BACKLOG', items.filter(i => i.status === 'BACKLOG').length)}
        {renderColumn(statusLabels['CUTTING'], 'CUTTING', items.filter(i => i.status === 'CUTTING').length)}
        {renderColumn(statusLabels['SEWING'], 'SEWING', items.filter(i => i.status === 'SEWING').length)}
        {renderColumn(statusLabels['FINISHING'], 'FINISHING', items.filter(i => i.status === 'FINISHING').length)}
      </main>

      <div className="absolute bottom-24 right-6 z-30">
        <button className="flex items-center gap-2 bg-[#1fad96] hover:bg-[#18957f] text-white h-14 pl-4 pr-6 rounded-full shadow-lg shadow-black/40 transition-all active:scale-95">
          <span className="material-symbols-outlined text-[24px]">add</span>
          <span className="font-bold text-base">Nova OP</span>
        </button>
      </div>
    </div>
  );
};