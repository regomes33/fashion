import React from 'react';
import { View } from '../types';

interface BottomNavProps {
  currentView: View;
  onChange: (view: View) => void;
  isDark: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, onChange, isDark }) => {
  const navClass = isDark
    ? "bg-[#18181b]/95 border-t border-white/5 text-gray-500"
    : "bg-white/95 border-t border-gray-100 text-gray-400";

  const activeClass = "text-[#1fad96]";

  return (
    <nav className={`fixed bottom-0 left-0 w-full backdrop-blur-xl px-6 py-3 flex justify-between items-center z-50 ${navClass}`}>
      <button
        onClick={() => onChange(View.HOME)}
        className={`flex flex-col items-center gap-1 transition-colors ${currentView === View.HOME ? activeClass : 'hover:text-primary'}`}
      >
        <span className="material-symbols-outlined">grid_view</span>
        <span className="text-[10px] font-bold uppercase">Início</span>
      </button>

      <button
        onClick={() => onChange(View.DESIGN)}
        className={`flex flex-col items-center gap-1 transition-colors ${currentView === View.DESIGN ? activeClass : 'hover:text-primary'}`}
      >
        <span className="material-symbols-outlined">polyline</span>
        <span className="text-[10px] font-bold uppercase">Design</span>
      </button>

      <div className="relative -top-6">
        <button
          onClick={() => onChange(View.EXPORTS)}
          className={`size-14 bg-[#1fad96] text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/30 border-4 ${isDark ? 'border-[#18181b]' : 'border-white'} hover:bg-[#18957f] transition-colors`}
        >
          <span className="material-symbols-outlined text-3xl">add</span>
        </button>
      </div>

      <button
        onClick={() => onChange(View.PRODUCTION)}
        className={`flex flex-col items-center gap-1 transition-colors ${currentView === View.PRODUCTION ? activeClass : 'hover:text-primary'}`}
      >
        <span className="material-symbols-outlined">view_kanban</span>
        <span className="text-[10px] font-bold uppercase">Produção</span>
      </button>

      <button
        onClick={() => onChange(View.COSTING)}
        className={`flex flex-col items-center gap-1 transition-colors ${currentView === View.COSTING ? activeClass : 'hover:text-primary'}`}
      >
        <span className="material-symbols-outlined">attach_money</span>
        <span className="text-[10px] font-bold uppercase">Custos</span>
      </button>
    </nav>
  );
};