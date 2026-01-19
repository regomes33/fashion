import React from 'react';
import { IMAGES } from '../constants';

export const ExportManager: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-[#f9fafa] text-[#121617] font-sans pb-24">
      <div className="sticky top-0 z-20 bg-[#f9fafa]/90 backdrop-blur-md border-b border-gray-200">
        <div className="flex items-center p-4 justify-between h-16">
          <button className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
            <span className="material-symbols-outlined text-[#121617]" style={{ fontSize: '24px' }}>arrow_back</span>
          </button>
          <h2 className="text-[#121617] text-lg font-bold leading-tight flex-1 text-center">Gerenciador de Exportação</h2>
          <div className="flex w-20 items-center justify-end">
            <button className="text-[#325a67] text-sm font-bold">Selec. Todos</button>
          </div>
        </div>
      </div>

      <main className="flex-1 px-4 pt-2">
        <div className="flex items-end justify-between pb-4 pt-2">
          <div>
            <h3 className="text-[#121617] tracking-tight text-2xl font-bold leading-tight">Coleção Verão '24</h3>
            <p className="text-gray-500 text-sm font-medium mt-1">5 arquivos prontos para exportação</p>
          </div>
          <div className="flex gap-2">
            <button className="size-8 flex items-center justify-center rounded-lg bg-gray-100 text-gray-600"><span className="material-symbols-outlined text-[20px]">filter_list</span></button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {/* Itens da Lista */}
          {[
            { title: "Ficha Técnica 01 - Trench", type: "PDF", sub: "Pronto • 24.5 MB", img: IMAGES.tech_trench, selected: true },
            { title: "Estampa_Floral_V2", type: "JPG", sub: "Seamless • 5.2 MB", img: IMAGES.print_floral, selected: true },
            { title: "Moodboard_Final_v3", type: "PDF", sub: "Collage • 18.1 MB", img: IMAGES.fabric_linen, selected: true },
            { title: "Molde_Vestido_Midi", type: "DXF", sub: "CAD • 1.8 MB", img: IMAGES.jacket_sketch, selected: false },
            { title: "Grade_Tamanhos_SS24", type: "XLSX", sub: "Planilha • 0.5 MB", img: IMAGES.fabric_silk, selected: false }
          ].map((item, i) => (
            <div key={i} className={`group relative flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm border ${item.selected ? 'border-[#325a67]/30 bg-[#325a67]/5' : 'border-transparent hover:border-[#325a67]/20'} cursor-pointer`}>
              <div className="text-gray-300 p-1"><span className="material-symbols-outlined text-xl">drag_indicator</span></div>
              <div className="relative shrink-0 size-16 rounded-lg overflow-hidden bg-gray-100">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${item.img})` }}></div>
                <div className="absolute bottom-0 right-0 bg-black/60 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-tl-md">{item.type}</div>
              </div>
              <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                <h4 className="text-[#121617] text-base font-semibold truncate leading-tight">{item.title}</h4>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${item.selected ? 'bg-[#325a67]/10 text-[#325a67]' : 'bg-gray-100 text-gray-600'}`}>
                    {item.selected ? 'Selecionado' : 'Disponível'}
                  </span>
                  <span>{item.sub}</span>
                </div>
              </div>
              <div className="p-2">
                <div className={`size-6 border-2 rounded-md flex items-center justify-center ${item.selected ? 'border-[#325a67] bg-[#325a67]' : 'border-gray-300 bg-white'}`}>
                  {item.selected && <span className="material-symbols-outlined text-white text-sm">check</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <div className="bg-white rounded-t-[2rem] shadow-[0_-4px_25px_-5px_rgba(0,0,0,0.1)] border-t border-gray-200 pb-24">
        <div className="w-full flex justify-center pt-3 pb-1">
          <div className="w-12 h-1.5 bg-gray-300 rounded-full"></div>
        </div>
        <div className="px-6 pb-6 pt-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-[#121617]">Configurações de Exportação</h3>
              <p className="text-sm text-gray-500">3 itens selecionados (47.8 MB)</p>
            </div>
            <div className="shrink-0 bg-[#325a67]/10 rounded-lg p-2">
              <span className="material-symbols-outlined text-[#325a67] text-xl">tune</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <button className="flex items-center justify-center gap-2 p-3 rounded-xl border border-gray-200 hover:border-[#325a67] hover:bg-[#325a67]/5 transition-colors">
              <span className="material-symbols-outlined text-[#325a67]">picture_as_pdf</span>
              <span className="font-medium">PDF</span>
            </button>
            <button className="flex items-center justify-center gap-2 p-3 rounded-xl border border-gray-200 hover:border-[#325a67] hover:bg-[#325a67]/5 transition-colors">
              <span className="material-symbols-outlined text-[#325a67]">table_chart</span>
              <span className="font-medium">Excel</span>
            </button>
          </div>

          <button className="w-full bg-[#325a67] hover:bg-[#284a55] text-white font-bold text-lg py-4 rounded-xl shadow-lg shadow-[#325a67]/30 flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
            <span>Exportar 3 Arquivos</span>
            <span className="material-symbols-outlined">ios_share</span>
          </button>
        </div>
      </div>
    </div>
  );
};