import React, { useState, useRef, useEffect, useCallback } from 'react';
import { TRIM_BY_CATEGORY, CATEGORY_LABELS, TrimItem, STITCH_TYPES } from '../data/trimLibrary';
import { PARTS_BY_CATEGORY, CATEGORY_LABELS_PARTS, GarmentPart } from '../data/garmentPartsLibrary';

interface DrawingElement {
    id: string;
    type: 'line' | 'rect' | 'ellipse' | 'path' | 'trim' | 'text' | 'stitch' | 'part';
    x: number;
    y: number;
    width?: number;
    height?: number;
    points?: { x: number; y: number }[];
    rotation?: number;
    trimId?: string;
    stitchId?: string;
    partId?: string;
    partSvg?: string;
    text?: string;
    color?: string;
    strokeWidth?: number;
}

type Tool = 'select' | 'line' | 'rect' | 'ellipse' | 'path' | 'stitch' | 'trim' | 'parts' | 'text' | 'eraser' | 'pan';

export const TechDrawing: React.FC = () => {
    const canvasRef = useRef<SVGSVGElement>(null);
    const [tool, setTool] = useState<Tool>('select');
    const [elements, setElements] = useState<DrawingElement[]>([]);
    const [selectedElement, setSelectedElement] = useState<string | null>(null);
    const [selectedTrim, setSelectedTrim] = useState<TrimItem | null>(null);
    const [selectedStitch, setSelectedStitch] = useState<string>('straight');
    const [selectedPart, setSelectedPart] = useState<GarmentPart | null>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [startPoint, setStartPoint] = useState<{ x: number; y: number } | null>(null);
    const [currentPath, setCurrentPath] = useState<{ x: number; y: number }[]>([]);
    const [zoom, setZoom] = useState(1);
    const [pan, setPan] = useState({ x: 0, y: 0 });
    const [showGrid, setShowGrid] = useState(true);
    const [showMirror, setShowMirror] = useState(true);
    const [activeTrimCategory, setActiveTrimCategory] = useState<string>('buttons');
    const [activePartsCategory, setActivePartsCategory] = useState<string>('necklines');
    const [strokeColor, setStrokeColor] = useState('#000000');
    const [strokeWidth, setStrokeWidth] = useState(1);

    const canvasWidth = 600;
    const canvasHeight = 800;

    const getCanvasCoords = useCallback((e: React.MouseEvent) => {
        if (!canvasRef.current) return { x: 0, y: 0 };
        const rect = canvasRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left - pan.x) / zoom;
        const y = (e.clientY - rect.top - pan.y) / zoom;
        return { x, y };
    }, [zoom, pan]);

    const handleMouseDown = (e: React.MouseEvent) => {
        const coords = getCanvasCoords(e);

        if (tool === 'pan') {
            setIsDrawing(true);
            setStartPoint({ x: e.clientX - pan.x, y: e.clientY - pan.y });
            return;
        }

        if (tool === 'select') {
            const clickedElement = elements.find(el => {
                const dx = coords.x - el.x;
                const dy = coords.y - el.y;
                return dx >= 0 && dx <= (el.width || 50) && dy >= 0 && dy <= (el.height || 50);
            });
            setSelectedElement(clickedElement?.id || null);
            return;
        }

        if (tool === 'trim' && selectedTrim) {
            const newElement: DrawingElement = {
                id: 'elem-' + Date.now(),
                type: 'trim',
                x: coords.x,
                y: coords.y,
                width: selectedTrim.width,
                height: selectedTrim.height,
                trimId: selectedTrim.id
            };
            setElements(prev => [...prev, newElement]);
            if (showMirror) {
                const mirroredX = canvasWidth - coords.x - (selectedTrim.width || 0);
                setElements(prev => [...prev, { ...newElement, id: 'elem-mirror-' + Date.now(), x: mirroredX }]);
            }
            return;
        }

        if (tool === 'parts' && selectedPart) {
            const newElement: DrawingElement = {
                id: 'elem-' + Date.now(),
                type: 'part',
                x: coords.x - (selectedPart.width / 2),
                y: coords.y - (selectedPart.height / 2),
                width: selectedPart.width,
                height: selectedPart.height,
                partId: selectedPart.id,
                partSvg: selectedPart.svg
            };
            setElements(prev => [...prev, newElement]);
            if (showMirror) {
                const mirroredX = canvasWidth - coords.x - (selectedPart.width / 2);
                setElements(prev => [...prev, { ...newElement, id: 'elem-mirror-' + Date.now(), x: mirroredX }]);
            }
            return;
        }

        if (['line', 'rect', 'ellipse', 'stitch'].includes(tool)) {
            setIsDrawing(true);
            setStartPoint(coords);
        }

        if (tool === 'path') {
            if (!isDrawing) {
                setIsDrawing(true);
                setCurrentPath([coords]);
            } else {
                setCurrentPath(prev => [...prev, coords]);
            }
        }
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDrawing) return;
        const coords = getCanvasCoords(e);
        if (tool === 'pan' && startPoint) {
            setPan({ x: e.clientX - startPoint.x, y: e.clientY - startPoint.y });
        }
    };

    const handleMouseUp = (e: React.MouseEvent) => {
        if (!isDrawing || !startPoint) {
            setIsDrawing(false);
            return;
        }
        const coords = getCanvasCoords(e);

        if (tool === 'pan') {
            setIsDrawing(false);
            setStartPoint(null);
            return;
        }

        if (['line', 'rect', 'ellipse', 'stitch'].includes(tool)) {
            const width = Math.abs(coords.x - startPoint.x);
            const height = Math.abs(coords.y - startPoint.y);
            const newElement: DrawingElement = {
                id: 'elem-' + Date.now(),
                type: tool === 'stitch' ? 'stitch' : tool as any,
                x: Math.min(coords.x, startPoint.x),
                y: Math.min(coords.y, startPoint.y),
                width,
                height,
                color: strokeColor,
                strokeWidth,
                stitchId: tool === 'stitch' ? selectedStitch : undefined
            };
            setElements(prev => [...prev, newElement]);
            if (showMirror) {
                const mirroredX = canvasWidth - newElement.x - width;
                setElements(prev => [...prev, { ...newElement, id: 'elem-mirror-' + Date.now(), x: mirroredX }]);
            }
        }
        setIsDrawing(false);
        setStartPoint(null);
    };

    const handleDoubleClick = () => {
        if (tool === 'path' && currentPath.length > 1) {
            const newElement: DrawingElement = {
                id: 'elem-' + Date.now(),
                type: 'path',
                x: 0,
                y: 0,
                points: currentPath,
                color: strokeColor,
                strokeWidth
            };
            setElements(prev => [...prev, newElement]);
            setCurrentPath([]);
            setIsDrawing(false);
        }
    };

    const handleDelete = () => {
        if (selectedElement) {
            setElements(prev => prev.filter(el => el.id !== selectedElement));
            setSelectedElement(null);
        }
    };

    const handleClear = () => {
        if (confirm('Limpar todo o desenho?')) {
            setElements([]);
            setSelectedElement(null);
        }
    };

    const handleExport = () => {
        if (!canvasRef.current) return;
        const svgData = canvasRef.current.outerHTML;
        const blob = new Blob([svgData], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'desenho_tecnico.svg';
        a.click();
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Delete' || e.key === 'Backspace') handleDelete();
            if (e.key === 'v') setTool('select');
            if (e.key === 'l') setTool('line');
            if (e.key === 'r') setTool('rect');
            if (e.key === 'e') setTool('ellipse');
            if (e.key === 'p') setTool('path');
            if (e.key === 's') setTool('stitch');
            if (e.key === 'Escape') setTool('select');
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedElement]);

    const renderElement = (el: DrawingElement) => {
        const isSelected = selectedElement === el.id;
        const stroke = el.color || strokeColor;
        const sw = el.strokeWidth || strokeWidth;

        switch (el.type) {
            case 'line':
                return <line key={el.id} x1={el.x} y1={el.y} x2={el.x + (el.width || 0)} y2={el.y + (el.height || 0)} stroke={stroke} strokeWidth={sw} className={isSelected ? 'stroke-blue-500' : ''} />;
            case 'rect':
                return <rect key={el.id} x={el.x} y={el.y} width={el.width} height={el.height} fill="none" stroke={stroke} strokeWidth={sw} className={isSelected ? 'stroke-blue-500' : ''} />;
            case 'ellipse':
                return <ellipse key={el.id} cx={el.x + (el.width || 0) / 2} cy={el.y + (el.height || 0) / 2} rx={(el.width || 0) / 2} ry={(el.height || 0) / 2} fill="none" stroke={stroke} strokeWidth={sw} className={isSelected ? 'stroke-blue-500' : ''} />;
            case 'path':
                if (!el.points || el.points.length < 2) return null;
                const pathD = el.points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
                return <path key={el.id} d={pathD} fill="none" stroke={stroke} strokeWidth={sw} className={isSelected ? 'stroke-blue-500' : ''} />;
            case 'stitch':
                const stitch = STITCH_TYPES.find(s => s.id === el.stitchId);
                if (!stitch) return null;
                return (
                    <g key={el.id}>
                        <line x1={el.x} y1={el.y} x2={el.x + (el.width || 0)} y2={el.y} stroke={stroke} strokeWidth={sw} strokeDasharray={stitch.id === 'dashed' ? '4,2' : undefined} className={isSelected ? 'stroke-blue-500' : ''} />
                        {stitch.id === 'topstitch' && <line x1={el.x} y1={el.y + 3} x2={el.x + (el.width || 0)} y2={el.y + 3} stroke={stroke} strokeWidth={sw} />}
                    </g>
                );
            case 'trim':
                const trim = Object.values(TRIM_BY_CATEGORY).flat().find((t: any) => t.id === el.trimId);
                if (!trim || !('svg' in trim)) return null;
                return <g key={el.id} transform={`translate(${el.x}, ${el.y})`} className={isSelected ? 'outline outline-2 outline-blue-500' : ''} dangerouslySetInnerHTML={{ __html: (trim as TrimItem).svg }} />;
            case 'part':
                if (!el.partSvg) return null;
                return <g key={el.id} transform={`translate(${el.x}, ${el.y})`} className={isSelected ? 'stroke-blue-500 stroke-2' : ''} dangerouslySetInnerHTML={{ __html: el.partSvg }} />;
            default:
                return null;
        }
    };

    const tools = [
        { id: 'select', icon: 'arrow_selector_tool', label: 'Selecionar' },
        { id: 'line', icon: 'horizontal_rule', label: 'Linha' },
        { id: 'rect', icon: 'crop_square', label: 'Retângulo' },
        { id: 'ellipse', icon: 'radio_button_unchecked', label: 'Elipse' },
        { id: 'path', icon: 'gesture', label: 'Caminho' },
        { id: 'stitch', icon: 'linear_scale', label: 'Costura' },
        { id: 'parts', icon: 'checkroom', label: 'Partes' },
        { id: 'trim', icon: 'interests', label: 'Aviamento' },
        { id: 'pan', icon: 'pan_tool', label: 'Mover' }
    ];

    return (
        <div className="flex-1 flex flex-col bg-[#1a1d21] text-white pb-24 lg:pb-0 h-screen overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-3 bg-[#23262a] border-b border-white/10">
                <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#0f6b8a]">architecture</span>
                    <div>
                        <h1 className="font-bold text-base">Desenho Técnico</h1>
                        <p className="text-[10px] text-gray-500">Editor Vetorial</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 bg-white/10 rounded-lg px-2 py-1">
                        <button onClick={() => setZoom(z => Math.max(z - 0.1, 0.5))} className="p-1 hover:bg-white/10 rounded">
                            <span className="material-symbols-outlined text-sm">remove</span>
                        </button>
                        <span className="text-xs w-12 text-center">{Math.round(zoom * 100)}%</span>
                        <button onClick={() => setZoom(z => Math.min(z + 0.1, 3))} className="p-1 hover:bg-white/10 rounded">
                            <span className="material-symbols-outlined text-sm">add</span>
                        </button>
                    </div>
                    <button onClick={() => setShowGrid(!showGrid)} className={`p-2 rounded-lg ${showGrid ? 'bg-white/20' : 'bg-white/5'}`} title="Grade">
                        <span className="material-symbols-outlined text-lg">grid_on</span>
                    </button>
                    <button onClick={() => setShowMirror(!showMirror)} className={`p-2 rounded-lg ${showMirror ? 'bg-[#1fad96]/30 text-[#1fad96]' : 'bg-white/5'}`} title="Espelhar">
                        <span className="material-symbols-outlined text-lg">flip</span>
                    </button>
                    <button onClick={handleClear} className="p-2 bg-white/5 hover:bg-red-500/30 rounded-lg" title="Limpar">
                        <span className="material-symbols-outlined text-lg">delete</span>
                    </button>
                    <button onClick={handleExport} className="px-3 py-2 bg-[#1fad96] hover:bg-[#18957f] rounded-lg font-medium text-sm flex items-center gap-2">
                        <span className="material-symbols-outlined text-lg">download</span>
                        Exportar
                    </button>
                </div>
            </div>

            <div className="flex-1 flex overflow-hidden">
                {/* Toolbar */}
                <div className="w-14 bg-[#23262a] border-r border-white/10 flex flex-col items-center py-3 gap-1">
                    {tools.map(t => (
                        <button
                            key={t.id}
                            onClick={() => setTool(t.id as Tool)}
                            className={`size-10 rounded-lg flex items-center justify-center transition-colors ${tool === t.id ? 'bg-[#1fad96] text-white' : 'hover:bg-white/10 text-gray-400'}`}
                            title={t.label}
                        >
                            <span className="material-symbols-outlined">{t.icon}</span>
                        </button>
                    ))}
                    <div className="my-2 w-8 border-t border-white/10" />
                    <div className="relative">
                        <input type="color" value={strokeColor} onChange={(e) => setStrokeColor(e.target.value)} className="size-8 rounded cursor-pointer opacity-0 absolute inset-0" />
                        <div className="size-8 rounded-lg border-2 border-white/30" style={{ backgroundColor: strokeColor }} />
                    </div>
                </div>

                {/* Canvas */}
                <div className="flex-1 bg-[#2a2d31] overflow-auto flex items-center justify-center p-8">
                    <svg
                        ref={canvasRef}
                        width={canvasWidth * zoom}
                        height={canvasHeight * zoom}
                        viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
                        className="bg-white shadow-2xl"
                        style={{ transform: `translate(${pan.x}px, ${pan.y}px)` }}
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onMouseUp={handleMouseUp}
                        onDoubleClick={handleDoubleClick}
                    >
                        {showGrid && (
                            <g opacity="0.15">
                                {Array.from({ length: canvasWidth / 10 + 1 }, (_, i) => <line key={`v${i}`} x1={i * 10} y1={0} x2={i * 10} y2={canvasHeight} stroke="#999" strokeWidth="0.5" />)}
                                {Array.from({ length: canvasHeight / 10 + 1 }, (_, i) => <line key={`h${i}`} x1={0} y1={i * 10} x2={canvasWidth} y2={i * 10} stroke="#999" strokeWidth="0.5" />)}
                            </g>
                        )}
                        {showMirror && <line x1={canvasWidth / 2} y1={0} x2={canvasWidth / 2} y2={canvasHeight} stroke="#1fad96" strokeWidth="0.5" strokeDasharray="5,5" />}
                        <g opacity="0.1" transform="translate(200, 50)">
                            <ellipse cx="100" cy="30" rx="25" ry="35" fill="#000" />
                            <path d="M 60 80 Q 40 120 50 200 L 70 700 L 130 700 L 150 200 Q 160 120 140 80 L 100 70 L 60 80" fill="#000" />
                        </g>
                        {elements.map(renderElement)}
                    </svg>
                </div>

                {/* Painel de Partes de Roupa */}
                {tool === 'parts' && (
                    <div className="w-72 bg-[#23262a] border-l border-white/10 overflow-y-auto">
                        <div className="p-3 border-b border-white/10">
                            <h3 className="font-bold text-sm">Partes de Roupa</h3>
                            <p className="text-[10px] text-gray-500">Clique no canvas para adicionar</p>
                        </div>
                        <div className="flex flex-wrap gap-1 p-2">
                            {Object.keys(PARTS_BY_CATEGORY).map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setActivePartsCategory(cat)}
                                    className={`px-2 py-1 rounded text-xs ${activePartsCategory === cat ? 'bg-[#1fad96] text-white' : 'bg-white/10 hover:bg-white/20'}`}
                                >
                                    {CATEGORY_LABELS_PARTS[cat]}
                                </button>
                            ))}
                        </div>
                        <div className="grid grid-cols-2 gap-2 p-2">
                            {(PARTS_BY_CATEGORY[activePartsCategory as keyof typeof PARTS_BY_CATEGORY] as GarmentPart[])?.map((part: GarmentPart) => (
                                <button
                                    key={part.id}
                                    onClick={() => setSelectedPart(part)}
                                    className={`aspect-square rounded-lg border-2 p-2 flex flex-col items-center justify-center bg-white ${selectedPart?.id === part.id ? 'border-[#1fad96]' : 'border-transparent hover:border-gray-300'}`}
                                    title={part.namePt}
                                >
                                    <div className="w-full h-3/4 text-gray-800 flex items-center justify-center" dangerouslySetInnerHTML={{ __html: part.svg }} />
                                    <span className="text-[9px] text-gray-600 mt-1 truncate w-full text-center">{part.namePt}</span>
                                </button>
                            ))}
                        </div>
                        {selectedPart && (
                            <div className="p-3 bg-[#1fad96]/10 border-t border-[#1fad96]/30 m-2 rounded-lg">
                                <p className="font-medium text-sm text-[#1fad96]">{selectedPart.namePt}</p>
                                <p className="text-xs text-gray-400">{selectedPart.width}×{selectedPart.height}px</p>
                            </div>
                        )}
                    </div>
                )}

                {/* Painel de Aviamentos */}
                {tool === 'trim' && (
                    <div className="w-64 bg-[#23262a] border-l border-white/10 overflow-y-auto">
                        <div className="p-3 border-b border-white/10">
                            <h3 className="font-bold text-sm">Aviamentos</h3>
                        </div>
                        <div className="flex flex-wrap gap-1 p-2">
                            {Object.keys(TRIM_BY_CATEGORY).filter(c => c !== 'stitches').map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveTrimCategory(cat)}
                                    className={`px-2 py-1 rounded text-xs ${activeTrimCategory === cat ? 'bg-[#1fad96] text-white' : 'bg-white/10 hover:bg-white/20'}`}
                                >
                                    {CATEGORY_LABELS[cat]}
                                </button>
                            ))}
                        </div>
                        <div className="grid grid-cols-3 gap-2 p-2">
                            {(TRIM_BY_CATEGORY[activeTrimCategory as keyof typeof TRIM_BY_CATEGORY] as TrimItem[])?.map((trim: TrimItem) => (
                                <button
                                    key={trim.id}
                                    onClick={() => setSelectedTrim(trim)}
                                    className={`aspect-square rounded-lg border-2 p-2 flex items-center justify-center bg-white ${selectedTrim?.id === trim.id ? 'border-[#1fad96]' : 'border-transparent hover:border-gray-300'}`}
                                    title={trim.namePt}
                                >
                                    <div className="w-full h-full text-gray-800" dangerouslySetInnerHTML={{ __html: trim.svg }} />
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Painel de Costuras */}
                {tool === 'stitch' && (
                    <div className="w-64 bg-[#23262a] border-l border-white/10 overflow-y-auto">
                        <div className="p-3 border-b border-white/10">
                            <h3 className="font-bold text-sm">Tipos de Costura</h3>
                        </div>
                        <div className="p-2 space-y-2">
                            {STITCH_TYPES.map(stitch => (
                                <button
                                    key={stitch.id}
                                    onClick={() => setSelectedStitch(stitch.id)}
                                    className={`w-full p-3 rounded-lg border-2 flex items-center gap-3 ${selectedStitch === stitch.id ? 'border-[#1fad96] bg-[#1fad96]/10' : 'border-white/10 hover:border-white/30'}`}
                                >
                                    <svg width="40" height="20" viewBox="0 0 40 20" className="bg-white rounded">
                                        <path d={stitch.pattern} transform="translate(5,10)" fill="none" stroke="#000" strokeWidth="1" />
                                    </svg>
                                    <span className="text-sm">{stitch.namePt}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TechDrawing;
