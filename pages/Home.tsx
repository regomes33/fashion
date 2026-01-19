import React from 'react';
import { IMAGES } from '../constants';

export const Home: React.FC = () => {
  // Determinar saudação baseada na hora
  const hora = new Date().getHours();
  const saudacao = hora < 12 ? 'Bom dia' : hora < 18 ? 'Boa tarde' : 'Boa noite';

  return (
    <div className="flex-1 pb-24 bg-[#fafaf9] text-[#0f1a18]">
      {/* Cabeçalho Superior */}
      <header className="sticky top-0 z-10 flex items-center bg-[#fafaf9]/80 backdrop-blur-md p-4 justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-[#1fad96]/10 p-2 rounded-lg">
            <span className="material-symbols-outlined text-[#1fad96]">analytics</span>
          </div>
          <h1 className="font-display text-xl font-bold tracking-tight">Fashion360</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-full hover:bg-gray-100 relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 right-2 size-2 bg-[#C9A961] rounded-full border-2 border-white"></span>
          </button>
          <div className="size-10 rounded-full bg-gray-200 overflow-hidden border border-primary/20">
            <img src={IMAGES.profile} alt="Perfil" className="w-full h-full object-cover" />
          </div>
        </div>
      </header>

      <main>
        {/* Boas-vindas */}
        <div className="px-4 py-4">
          <h2 className="font-display text-2xl font-bold">{saudacao}, Estúdio</h2>
          <p className="text-sm text-gray-500 mt-1">Coleção "Aura Outono '24" está 75% concluída.</p>
        </div>

        {/* Gráfico Ciclo 360 */}
        <div className="px-4 mb-8">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col items-center">
            <div className="relative size-64 rounded-full flex items-center justify-center conic-gradient-primary">
              <div className="absolute size-[85%] bg-white rounded-full flex flex-col items-center justify-center text-center p-6 shadow-inner">
                <span className="text-4xl font-display font-bold text-[#1fad96] leading-none">75%</span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mt-2">Ciclo Completo</span>
                <div className="h-px w-8 bg-gray-200 my-3"></div>
                <span className="text-xs font-medium text-gray-600">Fase de Modelagem</span>
              </div>
              {/* Pontos */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 size-3 bg-[#1fad96] rounded-full ring-4 ring-white shadow-md"></div>
              <div className="absolute bottom-1/2 right-0 translate-x-1 translate-y-1/2 size-3 bg-[#1fad96] rounded-full ring-4 ring-white shadow-md"></div>
            </div>

            <div className="flex justify-between w-full mt-8 gap-2">
              <div className="flex flex-col items-center flex-1">
                <div className="size-2 rounded-full bg-[#1fad96] mb-2"></div>
                <span className="text-[10px] font-bold text-gray-400 uppercase">Design</span>
              </div>
              <div className="flex flex-col items-center flex-1">
                <div className="size-2 rounded-full bg-[#1fad96] mb-2"></div>
                <span className="text-[10px] font-bold text-gray-400 uppercase">Modelagem</span>
              </div>
              <div className="flex flex-col items-center flex-1">
                <div className="size-2 rounded-full bg-[#1fad96]/30 mb-2"></div>
                <span className="text-[10px] font-bold text-gray-400 uppercase">Lucro</span>
              </div>
            </div>
          </div>
        </div>

        {/* Módulos */}
        <div className="px-4 mb-8">
          <h3 className="font-display text-lg font-bold mb-4 px-1">Acesso Rápido</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2 flex items-center gap-4 bg-[#1fad96] text-white p-4 rounded-xl shadow-lg shadow-[#1fad96]/20">
              <div className="bg-white/20 p-2 rounded-lg">
                <span className="material-symbols-outlined">description</span>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-base leading-tight">Nova Ficha Técnica</h4>
                <p className="text-xs text-white/80">Iniciar especificações da coleção</p>
              </div>
              <span className="material-symbols-outlined">chevron_right</span>
            </div>
            <div className="flex flex-col gap-2 bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="material-symbols-outlined text-[#1fad96] mb-2">cloud_upload</span>
              <h4 className="font-bold text-sm">Enviar Molde</h4>
              <p className="text-[10px] text-gray-500">DXF, ASTM, AAMA</p>
            </div>
            <div className="flex flex-col gap-2 bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="material-symbols-outlined text-[#C9A961] mb-2">calculate</span>
              <h4 className="font-bold text-sm">Custo de Encaixe</h4>
              <p className="text-[10px] text-gray-500">Simular eficiência</p>
            </div>
          </div>
        </div>

        {/* Estoque */}
        <div className="px-4">
          <div className="flex items-center justify-between mb-4 px-1">
            <h3 className="font-display text-lg font-bold">Alertas de Estoque</h3>
            <span className="text-[10px] font-bold text-[#1fad96] uppercase bg-[#1fad96]/10 px-2 py-1 rounded">3 Críticos</span>
          </div>
          <div className="flex flex-col gap-3">
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="text-sm font-bold">Seda Chiffon (Esmeralda)</h4>
                  <p className="text-[10px] text-gray-400">Ref: SC-2024-09</p>
                </div>
                <span className="text-xs font-bold text-red-500">12m Restantes</span>
              </div>
              <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-red-500 rounded-full" style={{ width: '15%' }}></div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="text-sm font-bold">Linho Natural (Cru)</h4>
                  <p className="text-[10px] text-gray-400">Ref: LN-2024-03</p>
                </div>
                <span className="text-xs font-bold text-orange-500">25m Restantes</span>
              </div>
              <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 rounded-full" style={{ width: '30%' }}></div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="text-sm font-bold">Zíper Invisível (Preto)</h4>
                  <p className="text-[10px] text-gray-400">Ref: ZI-50CM-PT</p>
                </div>
                <span className="text-xs font-bold text-red-500">15 unidades</span>
              </div>
              <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-red-500 rounded-full" style={{ width: '10%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};