import React, { useState, useRef, useEffect, useCallback } from 'react';
import { PARTS_BY_CATEGORY, CATEGORY_LABELS_PARTS, GarmentPart } from '../data/garmentPartsLibrary';
import Modal, { ModalFooter, ModalButton } from '../components/Modal';

interface DesignSpec {
  id: string;
  label: string;
  active: boolean;
}

interface PlacedPart {
  id: string;
  partId: string;
  svg: string;
  x: number;
  y: number;
  scale: number;
  side: 'front' | 'back';
}

const CATEGORY_ICONS: Record<string, string> = {
  silhouettes: 'checkroom',
  necklines: 'content_cut',
  sleeves: 'back_hand',
  collars: 'dry_cleaning',
  pockets: 'inventory_2',
  cuffs: 'pan_tool',
  hems: 'waves',
  details: 'straighten',
  bodice: 'accessibility',
  skirts: 'skirt'
};

export const Design: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('silhouettes');
  const [selectedPart, setSelectedPart] = useState<GarmentPart | null>(null);
  const [placedParts, setPlacedParts] = useState<PlacedPart[]>([]);
  const [viewSide, setViewSide] = useState<'both' | 'front' | 'back'>('both');
  const [baseSilhouette, setBaseSilhouette] = useState<GarmentPart | null>(null);
  const [selectedColor, setSelectedColor] = useState('#1a365d');

  // Undo/Redo History
  const [history, setHistory] = useState<PlacedPart[][]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  // Interaction State
  const [draggedPartId, setDraggedPartId] = useState<string | null>(null);
  const [activePartId, setActivePartId] = useState<string | null>(null);
  const [resizingPartId, setResizingPartId] = useState<string | null>(null);
  const [initialMousePos, setInitialMousePos] = useState({ x: 0, y: 0 });
  const [initialPartScale, setInitialPartScale] = useState(1);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const frontSvgRef = useRef<SVGSVGElement>(null);
  const backSvgRef = useRef<SVGSVGElement>(null);

  // UI State
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [showGrid, setShowGrid] = useState(false);

  // Metragem Calculator State
  const [yardageCalc, setYardageCalc] = useState({ width: 1.40, size: 'M', result: 0 });

  const [specs, setSpecs] = useState<DesignSpec[]>([
    { id: 'woven', label: 'Tecido Plano', active: true },
    { id: 'no-waist', label: 'Sem Costura Cintura', active: false },
    { id: 'above-knee', label: 'Acima do Joelho', active: true },
    { id: 'tiered', label: 'Em Camadas', active: false },
    { id: 'bust-darts', label: 'Pences Busto', active: true },
    { id: 'no-seam', label: 'Sem Costura Lateral', active: false },
    { id: 'center-back', label: 'Costura Central Costas', active: true },
    { id: 'set-in-sleeves', label: 'Manga Montada', active: true },
    { id: 'round-neck', label: 'Decote Redondo', active: true },
    { id: 'sleeveless', label: 'Sem Manga', active: false },
    { id: 'lining', label: 'Com Forro', active: true },
  ]);

  const categories = Object.keys(PARTS_BY_CATEGORY);

  const updatePlacedParts = (newParts: PlacedPart[]) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newParts);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setPlacedParts(newParts);
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setPlacedParts(history[historyIndex - 1]);
    } else if (historyIndex === 0) {
      setHistoryIndex(-1);
      setPlacedParts([]);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setPlacedParts(history[historyIndex + 1]);
    }
  };

  // When clicking a part in the library
  const handleSelectLibPart = (part: GarmentPart) => {
    if (activeCategory === 'silhouettes') {
      setBaseSilhouette(part);
      // clear placed parts when changing silhouette? maybe optional. keeping for now.
    } else {
      setSelectedPart(part);
    }
  };

  const handleCanvasClick = (e: React.MouseEvent<SVGSVGElement>, side: 'front' | 'back') => {
    // Clear selection if clicking background
    const target = e.target as Element;
    if (target.tagName === 'svg' || target.id === 'bg-silhouette') {
      setActivePartId(null);
    }

    if (!selectedPart || draggedPartId || resizingPartId || activeCategory === 'silhouettes') return;
    if (target.closest('g[id^="placed-"]')) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newPart: PlacedPart = {
      id: 'placed-' + Date.now(),
      partId: selectedPart.id,
      svg: selectedPart.svg,
      x: x - selectedPart.width / 2,
      y: y - selectedPart.height / 2,
      scale: 1,
      side
    };

    updatePlacedParts([...placedParts, newPart]);
    setActivePartId(newPart.id);
  };

  const removePart = (id: string) => {
    updatePlacedParts(placedParts.filter(p => p.id !== id));
    if (activePartId === id) setActivePartId(null);
  };

  const handleMouseDownPart = (e: React.MouseEvent, partId: string) => {
    e.stopPropagation();
    setActivePartId(partId);
    const part = placedParts.find(p => p.id === partId);
    if (!part) return;

    setDraggedPartId(partId);
    setDragOffset({ x: e.clientX - part.x, y: e.clientY - part.y });
  };

  const handleMouseDownResize = (e: React.MouseEvent, partId: string) => {
    e.stopPropagation();
    setResizingPartId(partId);
    setInitialMousePos({ x: e.clientX, y: e.clientY });
    const part = placedParts.find(p => p.id === partId);
    setInitialPartScale(part?.scale || 1);
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (resizingPartId) {
      setPlacedParts(prev => prev.map(p => {
        if (p.id === resizingPartId) {
          const deltaY = e.clientY - initialMousePos.y;
          const sensitivity = 0.01;
          const newScale = Math.max(0.1, initialPartScale + (deltaY * sensitivity));
          return { ...p, scale: newScale };
        }
        return p;
      }));
      return;
    }

    if (draggedPartId) {
      setPlacedParts(prev => prev.map(p => {
        if (p.id === draggedPartId) {
          return { ...p, x: e.clientX - dragOffset.x, y: e.clientY - dragOffset.y };
        }
        return p;
      }));
    }
  }, [draggedPartId, resizingPartId, dragOffset, initialMousePos, initialPartScale]);

  const handleMouseUp = useCallback(() => {
    if (draggedPartId || resizingPartId) {
      setDraggedPartId(null);
      setResizingPartId(null);
      setPlacedParts(current => {
        const newHistory = history.slice(0, historyIndex + 1);
        newHistory.push(current);
        setHistory(newHistory);
        setHistoryIndex(newHistory.length - 1);
        return current;
      });
    }
  }, [draggedPartId, resizingPartId, history, historyIndex]);

  useEffect(() => {
    if (draggedPartId || resizingPartId) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [draggedPartId, resizingPartId, handleMouseMove, handleMouseUp]);

  const renderResizeHandle = (part: PlacedPart) => {
    if (activePartId !== part.id) return null;
    const libPart = Object.values(PARTS_BY_CATEGORY).flat().find(p => p.id === part.partId);
    const w = (libPart?.width || 100) * part.scale;
    const h = (libPart?.height || 100) * part.scale;
    return (
      <circle
        cx={w} cy={h} r={5} fill="#e0557e" stroke="white" strokeWidth={1}
        className="cursor-nwse-resize"
        onMouseDown={(e) => handleMouseDownResize(e, part.id)}
      />
    );
  };

  const handleDownload = () => {
    const svgElement = viewSide === 'back' && backSvgRef.current ? backSvgRef.current : frontSvgRef.current;
    if (!svgElement) return;
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgElement);
    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "design_fashion360.svg";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex h-screen bg-[#f8f9fa] overflow-hidden">

      {/* 1. LEFT SIDEBAR: Categories */}
      <div className="w-20 bg-white border-r border-gray-200 flex flex-col z-10 shrink-0 overflow-y-auto">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex flex-col items-center justify-center py-4 border-l-4 transition-all
                   ${activeCategory === cat ? 'border-[#e0557e] bg-pink-50 text-[#e0557e]' : 'border-transparent text-gray-500 hover:text-gray-800'}
                `}
          >
            <span className="material-symbols-outlined text-2xl mb-1">{CATEGORY_ICONS[cat]}</span>
            <span className="text-[9px] uppercase font-bold tracking-wider">{CATEGORY_LABELS_PARTS[cat]}</span>
          </button>
        ))}
      </div>

      {/* 2. SUB-SIDEBAR: Parts Library */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col shrink-0">
        <div className="p-4 border-b">
          <h2 className="font-bold text-gray-800">{CATEGORY_LABELS_PARTS[activeCategory]}</h2>
          <p className="text-xs text-gray-400 mt-1">{PARTS_BY_CATEGORY[activeCategory as keyof typeof PARTS_BY_CATEGORY].length} itens</p>
        </div>
        <div className="flex-1 overflow-y-auto p-4 grid grid-cols-2 gap-4 auto-rows-min">
          {PARTS_BY_CATEGORY[activeCategory as keyof typeof PARTS_BY_CATEGORY].map(part => (
            <div
              key={part.id}
              onClick={() => handleSelectLibPart(part)}
              className={`
                        aspect-square border rounded-lg flex flex-col items-center justify-center p-2 cursor-pointer transition-all hover:shadow-md
                        ${selectedPart?.id === part.id ? 'border-[#e0557e] bg-pink-50 ring-1 ring-[#e0557e]' : 'border-gray-200 hover:border-gray-400'}
                    `}
            >
              <div className="w-16 h-16 flex items-center justify-center" dangerouslySetInnerHTML={{ __html: part.svg }} />
              <p className="text-[10px] text-center mt-2 text-gray-600 font-medium truncate w-full">{part.namePt}</p>
            </div>
          ))}
        </div>
        {/* Active Colors Palette */}
        <div className="p-4 border-t bg-gray-50">
          <p className="text-xs font-bold text-gray-700 mb-2">Cores</p>
          <div className="grid grid-cols-5 gap-2">
            {['#1a365d', '#e0557e', '#10b981', '#f59e0b', '#6366f1', '#3b82f6', '#ef4444', '#8b5cf6', '#06b6d4', '#84cc16'].map(color => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`w-6 h-6 rounded-full border shadow-sm ${selectedColor === color ? 'ring-2 ring-offset-2 ring-gray-400' : ''}`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 3. CENTER: Canvas & Toolbar */}
      <div className="flex-1 flex flex-col bg-gray-100 min-w-0">

        {/* Top Toolbar */}
        <div className="h-14 bg-white border-b flex items-center justify-between px-4 shrink-0 shadow-sm">
          <div className="flex items-center gap-2">
            <button className="p-1.5 rounded hover:bg-gray-100 text-gray-600"><span className="material-symbols-outlined">view_sidebar</span></button>
            <div className="h-6 w-px bg-gray-200 mx-2"></div>

            <button className="flex flex-col items-center gap-0.5 px-3 py-1 hover:bg-gray-50 rounded" onClick={handleUndo}>
              <span className="material-symbols-outlined text-lg text-gray-600">undo</span>
              <span className="text-[8px] text-gray-500 uppercase">Desfazer</span>
            </button>
            <button className="flex flex-col items-center gap-0.5 px-3 py-1 hover:bg-gray-50 rounded" onClick={handleRedo}>
              <span className="material-symbols-outlined text-lg text-gray-600">redo</span>
              <span className="text-[8px] text-gray-500 uppercase">Refazer</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {[['specs', 'Specs', 'description'], ['facilities', 'Acabamentos', 'straighten'], ['sewing', 'Costura', 'content_cut'], ['metragem', 'Metragem', 'square_foot'], ['help', 'Ajuda', 'help']].map(([id, label, icon]) => (
              <button
                key={id}
                onClick={() => setActiveModal(id)}
                className="flex flex-col items-center gap-0.5 px-3 py-1 hover:bg-gray-50 rounded group"
              >
                <span className="material-symbols-outlined text-lg text-gray-600 group-hover:text-[#e0557e] transition-colors">{icon}</span>
                <span className="text-[8px] text-gray-500 uppercase group-hover:text-[#e0557e] transition-colors">{label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => setShowGrid(!showGrid)} className={`p-2 rounded transition-colors ${showGrid ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100 text-gray-400'}`} title="Grade"><span className="material-symbols-outlined">grid_on</span></button>
            <button onClick={handleDownload} className="btn-primary text-xs px-4 py-2 bg-[#1a365d] text-white rounded hover:bg-[#2c4c7c]">Download</button>
          </div>
        </div>

        {/* Main Workspace */}
        <div className="flex-1 overflow-auto p-8 flex items-start justify-center relative">

          {/* Drawing Canvas */}
          <div className="flex gap-8 items-start">

            {/* FRONT */}
            {(viewSide === 'both' || viewSide === 'front') && (
              <div className="flex flex-col items-center bg-white p-4 shadow-sm rounded-lg border border-gray-200">
                <span className="text-xs text-gray-400 uppercase tracking-widest mb-4">Frente</span>
                <svg
                  ref={frontSvgRef}
                  width="250"
                  height="400"
                  viewBox="0 0 250 400"
                  className={`border border-gray-100 bg-white ${showGrid ? 'bg-[url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHJlY3Qgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIiBmaWxsPSJ3aGl0ZSIvPjxwYXRoIGQ9Ik0gMjAgMCBMIDAgMCIgc3Ryb2tlPSIjZjNmNGY2Ii8+PHBhdGggZD0iTSAwIDIwIEwgMCAwIiBzdHJva2U9IiNmM2Y0ZjYiLz48L3N2Zz4=")]' : ''}`}
                  onClick={(e) => handleCanvasClick(e, 'front')}
                >
                  {/* Base Silhouette */}
                  {baseSilhouette ? (
                    <g dangerouslySetInnerHTML={{ __html: baseSilhouette.svg }} transform="translate(25, 25)" className="text-gray-200" style={{ fill: 'none', stroke: '#ddd' }} />
                  ) : (
                    <path
                      id="bg-silhouette"
                      d="M 125 40 
                                      Q 155 45 185 75 
                                      L 190 290 
                                      L 60 290 
                                      L 65 75 
                                      Q 95 45 125 40 Z"
                      fill="none" stroke="#eee" strokeWidth="2"
                      transform="translate(0, 50)"
                    />
                  )}

                  {/* Placed Parts */}
                  {placedParts.filter(p => p.side === 'front').map(part => (
                    <g
                      key={part.id}
                      id={part.id}
                      transform={`translate(${part.x}, ${part.y}) scale(${part.scale})`}
                      onMouseDown={(e) => handleMouseDownPart(e, part.id)}
                      className={`cursor-move hover:opacity-80 ${draggedPartId === part.id ? 'opacity-50' : ''}`}
                    >
                      <g dangerouslySetInnerHTML={{ __html: part.svg }} style={{ stroke: selectedColor }} />
                      {activePartId === part.id && (
                        <rect
                          x="-5" y="-5"
                          width={100} height={100}
                          fill="none" stroke="#e0557e" strokeWidth="1" strokeDasharray="4,2"
                        />
                      )}
                      {renderResizeHandle(part)}
                    </g>
                  ))}
                </svg>
              </div>
            )}

            {/* BACK */}
            {(viewSide === 'both' || viewSide === 'back') && (
              <div className="flex flex-col items-center bg-white p-4 shadow-sm rounded-lg border border-gray-200 opacity-50 hover:opacity-100 transition-opacity">
                <span className="text-xs text-gray-400 uppercase tracking-widest mb-4">Costas</span>
                <div className="w-[250px] h-[400px] border border-dashed border-gray-300 flex items-center justify-center">
                  <p className="text-xs text-center text-gray-400">Visão Costas<br />(Em desenvolvimento)</p>
                </div>
              </div>
            )}

          </div>

          {/* Design Specs Tags */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 flex-wrap justify-center w-full max-w-2xl">
            {specs.map(spec => (
              <button
                key={spec.id}
                className={`px-3 py-1 rounded-full text-[10px] font-medium border transition-colors ${spec.active ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-500 border-slate-200'}`}
              >
                {spec.label}
              </button>
            ))}
          </div>

        </div>

      </div>

      {/* 4. RIGHT SIDEBAR: Flat Pattern View */}
      <div className="w-80 bg-white border-l border-gray-200 flex flex-col shrink-0 z-10">
        <div className="p-4 border-b flex justify-between items-center">
          <h3 className="font-bold text-gray-800">Flat Pattern</h3>
          <button className="text-gray-400 hover:text-gray-600"><span className="material-symbols-outlined text-lg">more_vert</span></button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHJlY3Qgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIiBmaWxsPSJ3aGl0ZSIvPjxwYXRoIGQ9Ik0gMjAgMCBMIDAgMCIgc3Ryb2tlPSIjZjNmNGY2Ii8+PHBhdGggZD0iTSAwIDIwIEwgMCAwIiBzdHJva2U9IiNmM2Y0ZjYiLz48L3N2Zz4=')]">
          {/* Dynamic Flat Pattern List */}
          {placedParts.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 opacity-50">
              <span className="material-symbols-outlined text-4xl mb-2">design_services</span>
              <p className="text-xs text-center">Adicione partes ao desenho<br />para ver os moldes aqui.</p>
            </div>
          )}

          <div className="space-y-6">
            {/* Main Body (Silhouette) */}
            {baseSilhouette && (
              <div className="relative border border-gray-300 bg-white/50 p-4">
                <p className="text-[10px] text-gray-500 uppercase mb-2">Base: {baseSilhouette.namePt}</p>
                <div className="w-full h-32 flex items-center justify-center" dangerouslySetInnerHTML={{ __html: baseSilhouette.svg }} />
              </div>
            )}

            {/* Placed Parts */}
            {placedParts.map((part, index) => (
              <div key={part.id} className="relative border border-gray-300 bg-white/50 p-4 group">
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 flex gap-1">
                  <button onClick={() => removePart(part.id)} className="p-1 bg-red-100 text-red-500 rounded hover:bg-red-200"><span className="material-symbols-outlined text-sm">delete</span></button>
                </div>
                <p className="text-[10px] text-gray-500 uppercase mb-2">Peça {index + 1}</p>
                <div className="w-full h-24 flex items-center justify-center">
                  <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
                    <g dangerouslySetInnerHTML={{ __html: part.svg }} style={{ stroke: '#333' }} />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Buy Action */}
        <div className="p-4 border-t bg-gray-50 space-y-2">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-gray-500">Tamanho Amostra</span>
            <span className="text-xs font-bold border px-2 py-1 rounded bg-white">M</span>
          </div>
          <button onClick={() => setActiveModal('checkout')} className="w-full py-3 bg-[#e0557e] text-white font-bold rounded shadow-lg shadow-pink-200 hover:bg-[#c4496d] transition-transform transform hover:-translate-y-0.5 active:translate-y-0">
            COMPRAR MOLDE - R$29
          </button>
          <button onClick={() => setActiveModal('checkout')} className="w-full py-2 border border-[#e0557e] text-[#e0557e] font-bold rounded hover:bg-pink-50 text-xs">
            ASSINAR (R$149/mês)
          </button>
        </div>
      </div>

      {/* Modals placed here */}
      <Modal
        isOpen={activeModal === 'facilities'}
        onClose={() => setActiveModal(null)}
        title="Facilidades e Acabamentos"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600 mb-2">Selecione os acabamentos desejados:</p>
          <div className="grid grid-cols-2 gap-3">
            {['Zíper Invisível', 'Botão de Massa', 'Botão de Pezinho', 'Colchete de Gancho', 'Entretela Colante', 'Fita de Cetim', 'Viés de Malha', 'Elástico 3cm'].map(item => (
              <label key={item} className="flex items-center gap-2 p-2 border rounded hover:bg-gray-50 cursor-pointer">
                <input type="checkbox" className="rounded text-[#e0557e] focus:ring-[#e0557e]" />
                <span className="text-sm text-gray-700">{item}</span>
              </label>
            ))}
          </div>
        </div>
        <ModalFooter>
          <ModalButton variant="secondary" onClick={() => setActiveModal(null)}>Cancelar</ModalButton>
          <ModalButton onClick={() => setActiveModal(null)}>Salvar</ModalButton>
        </ModalFooter>
      </Modal>

      <Modal
        isOpen={activeModal === 'sewing'}
        onClose={() => setActiveModal(null)}
        title="Configurações de Costura"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-500">Tipo de Ponto</label>
              <select className="border rounded p-2 text-sm">
                <option>Reta Industrial</option>
                <option>Overlock 3 Fios</option>
                <option>Overlock 4 Fios</option>
                <option>Galoneira</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-500">Agulha</label>
              <select className="border rounded p-2 text-sm">
                <option>Nº 11/75 (Tecidos Finos)</option>
                <option>Nº 14/90 (Tecidos Médios)</option>
                <option>Nº 16/100 (Tecidos Grossos)</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-500">Margem de Costura</label>
              <select className="border rounded p-2 text-sm">
                <option>0.5 cm (Indústria)</option>
                <option>1.0 cm (Doméstica)</option>
                <option>1.5 cm (Alfaiataria)</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-500">Fio</label>
              <select className="border rounded p-2 text-sm">
                <option>100% Poliéster</option>
                <option>Algodão Mercerizado</option>
              </select>
            </div>
          </div>

          <div className="mt-4 p-3 bg-blue-50 border border-blue-100 rounded text-xs text-blue-800">
            <p><strong>Dica:</strong> Para tecidos elásticos, utilize Overlock 4 fios e agulha ponta bola.</p>
          </div>
        </div>
        <ModalFooter>
          <ModalButton variant="secondary" onClick={() => setActiveModal(null)}>Cancelar</ModalButton>
          <ModalButton onClick={() => setActiveModal(null)}>Aplicar</ModalButton>
        </ModalFooter>
      </Modal>

      <Modal
        isOpen={activeModal === 'metragem'}
        onClose={() => setActiveModal(null)}
        title="Calculadora de Metragem"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-500">Largura do Tecido</label>
              <input
                type="number"
                className="border rounded p-2 text-sm"
                value={yardageCalc.width}
                onChange={(e) => setYardageCalc({ ...yardageCalc, width: Number(e.target.value) })}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-500">Tamanho da Peça</label>
              <select
                className="border rounded p-2 text-sm"
                value={yardageCalc.size}
                onChange={(e) => setYardageCalc({ ...yardageCalc, size: e.target.value })}
              >
                <option value="S">P</option>
                <option value="M">M</option>
                <option value="L">G</option>
                <option value="XL">GG</option>
              </select>
            </div>
          </div>

          <button
            className="w-full bg-slate-800 text-white py-2 rounded text-sm font-medium hover:bg-slate-700"
            onClick={() => {
              // Mock calculation
              const base = 1.2;
              const multiplier = yardageCalc.size === 'S' ? 0.9 : yardageCalc.size === 'M' ? 1.0 : yardageCalc.size === 'L' ? 1.1 : 1.25;
              const result = (base * multiplier * (1.4 / yardageCalc.width)).toFixed(2);
              setYardageCalc({ ...yardageCalc, result: Number(result) });
            }}
          >
            Calcular Estimativa
          </button>

          {yardageCalc.result > 0 && (
            <div className="p-4 bg-green-50 border border-green-200 rounded text-center">
              <p className="text-xs text-green-800 mb-1">Metragem Estimada</p>
              <p className="text-2xl font-bold text-green-700">{yardageCalc.result} m</p>
              <p className="text-[10px] text-green-600 mt-1">Considerando margem de segurança de 10%</p>
            </div>
          )}
        </div>
        <ModalFooter>
          <ModalButton onClick={() => setActiveModal(null)}>Fechar</ModalButton>
        </ModalFooter>
      </Modal>

      <Modal
        isOpen={activeModal === 'help'}
        onClose={() => setActiveModal(null)}
        title="Ajuda e Atalhos"
      >
        <div className="space-y-4">
          <h3 className="font-semibold text-sm border-b pb-2">Atalhos</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>Ctrl+Z: Desfazer</div>
            <div>Ctrl+Y: Refazer</div>
            <div>Del: Excluir parte selecionada</div>
            <div>Arrastar: Mover parte</div>
          </div>

          <h3 className="font-semibold text-sm border-b pb-2 mt-4">Contato</h3>
          <p className="text-sm">Precisa de suporte? <a href="#" className="text-blue-600 underline">Fale conosco</a></p>
        </div>
        <ModalFooter>
          <ModalButton onClick={() => setActiveModal(null)}>Entendi</ModalButton>
        </ModalFooter>
      </Modal>

      <Modal
        isOpen={activeModal === 'checkout'}
        onClose={() => setActiveModal(null)}
        title="Finalizar Pedido"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg">
            <div className="w-16 h-16 bg-white border rounded flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl text-gray-300">checkroom</span>
            </div>
            <div>
              <h4 className="font-bold text-gray-800">Molde Personalizado</h4>
              <p className="text-sm text-gray-500">{placedParts.length} partes selecionadas</p>
              <p className="text-[#e0557e] font-bold mt-1">R$ 29,90</p>
            </div>
          </div>

          <div className="space-y-2 border-t pt-4">
            <label className="flex items-center gap-2">
              <input type="radio" name="payment" defaultChecked className="text-[#e0557e]" />
              <span className="text-sm">Cartão de Crédito</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="payment" className="text-[#e0557e]" />
              <span className="text-sm">PIX</span>
            </label>
          </div>

          <button onClick={() => { alert('Redirecionando...'); setActiveModal(null); }} className="w-full py-3 bg-green-600 text-white rounded font-bold">PAGAR AGORA</button>
        </div>
      </Modal>

    </div>
  );
};