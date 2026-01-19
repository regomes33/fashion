import React, { useState } from 'react';

export const Costing: React.FC = () => {
  const [markup, setMarkup] = useState(2.8);
  const custoBase = 45.50;
  const precoSugerido = custoBase * markup;
  const lucroEstimado = precoSugerido - custoBase;

  return (
    <div className="flex flex-col h-full bg-[#111317] text-white font-sans pb-24">
      <header className="flex-none bg-[#111317] border-b border-[#2A2E35] px-4 py-3 flex items-center justify-between z-10">
        <button className="text-gray-500 hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </button>
        <div className="flex flex-col items-center">
          <span className="text-xs font-medium text-[#1d9ec9] uppercase tracking-wider mb-0.5">Fashion360 Módulo 6</span>
          <h1 className="text-lg font-bold leading-tight tracking-tight">Precificação de Produto</h1>
        </div>
        <button className="text-gray-500 hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-2xl">ios_share</span>
        </button>
      </header>

      <main className="flex-1 overflow-y-auto pb-48">
        <section className="p-5">
          <div className="flex justify-between items-end mb-4">
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wider font-semibold">Custo Projetado (CMV)</p>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-bold font-mono">R$ {custoBase.toFixed(2).replace('.', ',')}</span>
                <span className="text-sm text-gray-400">/ unidade</span>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-1 text-[#2E8B57] bg-[#2E8B57]/10 px-2 py-1 rounded text-xs font-bold">
                <span className="material-symbols-outlined text-sm">trending_up</span>
                <span>Saudável</span>
              </div>
            </div>
          </div>

          <div className="h-4 flex rounded-full overflow-hidden w-full bg-[#1A1D23] mb-2">
            <div className="bg-[#1d9ec9] h-full" style={{ width: '55%' }}></div>
            <div className="bg-indigo-500 h-full" style={{ width: '25%' }}></div>
            <div className="bg-[#2E8B57] h-full" style={{ width: '15%' }}></div>
            <div className="bg-gray-500 h-full" style={{ width: '5%' }}></div>
          </div>

          <div className="flex justify-between text-[10px] text-gray-400 font-medium uppercase tracking-wide">
            <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#1d9ec9]"></div>Tecido 55%</div>
            <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-indigo-500"></div>Mão de Obra 25%</div>
            <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#2E8B57]"></div>Aviamentos 15%</div>
          </div>
        </section>

        <div className="px-5 mb-6">
          <div className="bg-gradient-to-r from-[#1A1D23] to-[#162024] border border-[#2A2E35] p-4 rounded-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#1d9ec9]/5 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none"></div>
            <div className="flex justify-between items-center relative z-10">
              <div className="flex-1 pr-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-[#1d9ec9] text-xl">science</span>
                  <h3 className="text-white text-sm font-bold">Simulação de Encaixe Inteligente</h3>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">Simule melhoria de 5% na eficiência do aproveitamento de tecido.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1d9ec9]"></div>
              </label>
            </div>
            <div className="mt-3 pt-3 border-t border-[#2A2E35]/50 flex items-center justify-between text-xs">
              <span className="text-gray-400">Impacto Potencial</span>
              <span className="text-[#2E8B57] font-bold flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">savings</span>
                -R$ 2,28 / unidade
              </span>
            </div>
          </div>
        </div>

        <div className="px-5 space-y-6">
          <section>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-white text-sm font-bold tracking-wide uppercase">Custos de Tecido</h3>
              <span className="text-xs text-gray-400 font-mono">R$ 25,03</span>
            </div>
            <div className="bg-[#1A1D23] border border-[#2A2E35] rounded-xl p-4 space-y-4">
              <div className="grid grid-cols-[1.5fr_1fr_1fr] gap-3 items-end">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] uppercase text-gray-400 font-semibold tracking-wider">Material</span>
                  <div className="h-10 flex items-center px-3 bg-[#111317] border border-[#2A2E35] rounded-lg text-sm text-white">Seda Charmeuse</div>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] uppercase text-gray-400 font-semibold tracking-wider">Preço/m</span>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">R$</span>
                    <input className="w-full h-10 pl-8 pr-2 bg-[#111317] border border-[#2A2E35] rounded-lg text-sm text-white font-mono text-right outline-none focus:border-[#1d9ec9]" type="number" defaultValue="18.50" />
                  </div>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] uppercase text-gray-400 font-semibold tracking-wider">Metros</span>
                  <input className="w-full h-10 px-3 bg-[#111317] border border-[#2A2E35] rounded-lg text-sm text-white font-mono text-right outline-none focus:border-[#1d9ec9]" type="number" defaultValue="1.25" />
                </label>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-white text-sm font-bold tracking-wide uppercase">Mão de Obra</h3>
              <span className="text-xs text-gray-400 font-mono">R$ 11,38</span>
            </div>
            <div className="bg-[#1A1D23] border border-[#2A2E35] rounded-xl p-4 space-y-4">
              <div className="grid grid-cols-2 gap-3 items-end">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] uppercase text-gray-400 font-semibold tracking-wider">Operação</span>
                  <div className="h-10 flex items-center px-3 bg-[#111317] border border-[#2A2E35] rounded-lg text-sm text-white">Costura + Acabamento</div>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] uppercase text-gray-400 font-semibold tracking-wider">Custo</span>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">R$</span>
                    <input className="w-full h-10 pl-8 pr-2 bg-[#111317] border border-[#2A2E35] rounded-lg text-sm text-white font-mono text-right outline-none focus:border-[#1d9ec9]" type="number" defaultValue="11.38" />
                  </div>
                </label>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-white text-sm font-bold tracking-wide uppercase">Aviamentos</h3>
              <span className="text-xs text-gray-400 font-mono">R$ 6,83</span>
            </div>
            <div className="bg-[#1A1D23] border border-[#2A2E35] rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-[#2A2E35]">
                <span className="text-sm text-white">Zíper Invisível 50cm</span>
                <span className="text-sm font-mono text-gray-400">R$ 3,50</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[#2A2E35]">
                <span className="text-sm text-white">Botão Madrepérola (3 un)</span>
                <span className="text-sm font-mono text-gray-400">R$ 2,10</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-white">Etiqueta + Tag</span>
                <span className="text-sm font-mono text-gray-400">R$ 1,23</span>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="fixed bottom-20 left-0 w-full bg-[#1A1D23]/95 backdrop-blur-md border-t border-[#2A2E35] shadow-[0_-4px_20px_rgba(0,0,0,0.4)]">
        <div className="px-5 py-4">
          <div className="w-12 h-1 bg-[#2A2E35] rounded-full mx-auto mb-4 opacity-50"></div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-4">
            <div className="space-y-1">
              <label className="text-[10px] uppercase text-gray-400 font-bold tracking-wider">Markup</label>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMarkup(m => Math.max(1.1, m - 0.1))}
                  className="w-8 h-8 rounded-full bg-[#111317] border border-[#2A2E35] flex items-center justify-center text-[#1d9ec9] hover:bg-[#1d9ec9]/10"
                >
                  <span className="material-symbols-outlined text-sm">remove</span>
                </button>
                <div className="flex-1 text-center font-bold text-white font-mono text-lg">{markup.toFixed(1)}x</div>
                <button
                  onClick={() => setMarkup(m => Math.min(5, m + 0.1))}
                  className="w-8 h-8 rounded-full bg-[#111317] border border-[#2A2E35] flex items-center justify-center text-[#1d9ec9] hover:bg-[#1d9ec9]/10"
                >
                  <span className="material-symbols-outlined text-sm">add</span>
                </button>
              </div>
            </div>
            <div className="space-y-1 text-right">
              <label className="text-[10px] uppercase text-gray-400 font-bold tracking-wider">Preço Sugerido</label>
              <div className="text-white text-lg font-bold font-mono">R$ {precoSugerido.toFixed(2).replace('.', ',')}</div>
            </div>
            <div className="col-span-2 h-px bg-[#2A2E35] my-1"></div>
            <div className="col-span-2 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-xs text-gray-400 font-medium">Lucro Líquido Estimado</span>
                <span className="text-[10px] text-[#1d9ec9] cursor-pointer hover:underline">Ver Detalhamento</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-2xl font-black text-[#2E8B57] font-mono tracking-tight">+R$ {lucroEstimado.toFixed(2).replace('.', ',')}</span>
                <span className="text-[10px] text-[#2E8B57] bg-[#2E8B57]/10 px-1.5 py-0.5 rounded font-bold">ATINGE META</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};