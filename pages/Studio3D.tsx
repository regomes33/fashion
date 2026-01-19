import React, { useState, useRef } from 'react';

interface ColorVariant {
    id: string;
    name: string;
    hex: string;
}

interface FabricTexture {
    id: string;
    name: string;
    image: string;
    type: string;
}

export const Studio3D: React.FC = () => {
    const [selectedPart, setSelectedPart] = useState<string | null>(null);
    const [selectedColor, setSelectedColor] = useState<ColorVariant>({ id: 'navy', name: 'Azul Marinho', hex: '#1e3a5f' });
    const [selectedTexture, setSelectedTexture] = useState<string | null>(null);
    const [rotation, setRotation] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [lastPosition, setLastPosition] = useState({ x: 0, y: 0 });
    const [view, setView] = useState<'front' | 'back' | '3d'>('front');
    const [showGravity, setShowGravity] = useState(true);
    const [patternScale, setPatternScale] = useState(100);
    const containerRef = useRef<HTMLDivElement>(null);

    // Paleta de cores
    const colorPalette: ColorVariant[] = [
        { id: 'black', name: 'Preto', hex: '#1a1a1a' },
        { id: 'white', name: 'Branco', hex: '#f5f5f5' },
        { id: 'navy', name: 'Azul Marinho', hex: '#1e3a5f' },
        { id: 'red', name: 'Vermelho', hex: '#c41e3a' },
        { id: 'green', name: 'Verde Esmeralda', hex: '#046307' },
        { id: 'nude', name: 'Nude', hex: '#e8cfc4' },
        { id: 'burgundy', name: 'Borgonha', hex: '#722f37' },
        { id: 'mustard', name: 'Mostarda', hex: '#d4a017' }
    ];

    // Texturas de tecido
    const textures: FabricTexture[] = [
        { id: 'plain', name: 'Liso', image: '', type: 'Algodão' },
        { id: 'stripe', name: 'Listras', image: 'repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(255,255,255,0.3) 10px, rgba(255,255,255,0.3) 20px)', type: 'Algodão' },
        { id: 'check', name: 'Xadrez', image: 'repeating-conic-gradient(#00000010 0% 25%, transparent 0% 50%) 0 0 / 20px 20px', type: 'Flanela' },
        { id: 'floral', name: 'Floral', image: 'radial-gradient(circle at 30% 30%, rgba(255,100,150,0.4) 0%, transparent 15%), radial-gradient(circle at 70% 60%, rgba(255,200,100,0.4) 0%, transparent 10%)', type: 'Viscose' },
        { id: 'denim', name: 'Jeans', image: 'linear-gradient(45deg, #1e4d6b 25%, transparent 25%), linear-gradient(-45deg, #1e4d6b 25%, transparent 25%)', type: 'Denim' }
    ];

    // Partes da peça
    const garmentParts = [
        { id: 'body-front', name: 'Corpo Frente' },
        { id: 'body-back', name: 'Corpo Costas' },
        { id: 'sleeve-left', name: 'Manga Esquerda' },
        { id: 'sleeve-right', name: 'Manga Direita' },
        { id: 'collar', name: 'Gola' },
        { id: 'cuff-left', name: 'Punho Esquerdo' },
        { id: 'cuff-right', name: 'Punho Direito' }
    ];

    // Handler de rotação 3D
    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        setLastPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging) return;
        const deltaX = e.clientX - lastPosition.x;
        const deltaY = e.clientY - lastPosition.y;
        setRotation(prev => ({
            x: Math.max(-30, Math.min(30, prev.x + deltaY * 0.5)),
            y: prev.y + deltaX * 0.5
        }));
        setLastPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    // Aplicar textura
    const getTextureStyle = () => {
        const texture = textures.find(t => t.id === selectedTexture);
        if (!texture || !texture.image) return {};
        return {
            backgroundImage: texture.image,
            backgroundSize: `${patternScale}%`
        };
    };

    return (
        <div className="flex-1 flex flex-col bg-gradient-to-br from-[#1a1d21] to-[#0d0f12] text-white pb-24 lg:pb-0 min-h-screen">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-black/30 backdrop-blur-xl border-b border-white/10 p-4 lg:px-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="size-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                            <span className="material-symbols-outlined">view_in_ar</span>
                        </div>
                        <div>
                            <h1 className="font-bold text-xl">Studio 3D</h1>
                            <p className="text-xs text-cyan-300">Visualização e Modelagem</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        {/* Vista */}
                        <div className="flex bg-white/10 rounded-lg p-1">
                            {[
                                { id: 'front', label: 'Frente', icon: 'person' },
                                { id: 'back', label: 'Costas', icon: 'person_outline' },
                                { id: '3d', label: '3D', icon: 'view_in_ar' }
                            ].map(v => (
                                <button
                                    key={v.id}
                                    onClick={() => setView(v.id as any)}
                                    className={`px-3 py-1.5 rounded-md text-sm flex items-center gap-1 transition-colors ${view === v.id ? 'bg-white/20 text-white' : 'text-white/60 hover:text-white'
                                        }`}
                                >
                                    <span className="material-symbols-outlined text-base">{v.icon}</span>
                                    <span className="hidden sm:inline">{v.label}</span>
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={() => setShowGravity(!showGravity)}
                            className={`p-2 rounded-lg transition-colors ${showGravity ? 'bg-cyan-500/30 text-cyan-400' : 'bg-white/10'}`}
                            title="Simulação de Gravidade"
                        >
                            <span className="material-symbols-outlined">waves</span>
                        </button>

                        <button className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-medium text-sm flex items-center gap-2">
                            <span className="material-symbols-outlined text-lg">save</span>
                            Salvar
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex-1 flex overflow-hidden">
                {/* Painel Esquerdo - Cores e Texturas */}
                <div className="w-72 bg-black/30 border-r border-white/10 overflow-y-auto p-4 space-y-6">
                    {/* Cores */}
                    <div>
                        <h3 className="font-bold text-sm uppercase text-white/50 mb-3">Cores</h3>
                        <div className="grid grid-cols-4 gap-2">
                            {colorPalette.map(color => (
                                <button
                                    key={color.id}
                                    onClick={() => setSelectedColor(color)}
                                    className={`aspect-square rounded-lg border-2 transition-all ${selectedColor.id === color.id
                                            ? 'border-cyan-400 scale-110'
                                            : 'border-transparent hover:border-white/30'
                                        }`}
                                    style={{ backgroundColor: color.hex }}
                                    title={color.name}
                                />
                            ))}
                        </div>
                        <p className="text-xs text-white/50 mt-2">Selecionado: {selectedColor.name}</p>
                    </div>

                    {/* Texturas */}
                    <div>
                        <h3 className="font-bold text-sm uppercase text-white/50 mb-3">Texturas</h3>
                        <div className="grid grid-cols-2 gap-2">
                            {textures.map(texture => (
                                <button
                                    key={texture.id}
                                    onClick={() => setSelectedTexture(texture.id === selectedTexture ? null : texture.id)}
                                    className={`aspect-video rounded-lg border-2 relative overflow-hidden transition-all ${selectedTexture === texture.id
                                            ? 'border-cyan-400'
                                            : 'border-white/20 hover:border-white/40'
                                        }`}
                                    style={{
                                        backgroundColor: selectedColor.hex,
                                        backgroundImage: texture.image
                                    }}
                                >
                                    <span className="absolute bottom-1 left-1 text-[10px] bg-black/50 px-1 rounded">
                                        {texture.name}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Escala do Padrão */}
                    {selectedTexture && (
                        <div>
                            <h3 className="font-bold text-sm uppercase text-white/50 mb-3">Escala do Padrão</h3>
                            <input
                                type="range"
                                min="50"
                                max="200"
                                value={patternScale}
                                onChange={(e) => setPatternScale(Number(e.target.value))}
                                className="w-full accent-cyan-500"
                            />
                            <p className="text-xs text-white/50 mt-1">{patternScale}%</p>
                        </div>
                    )}

                    {/* Partes da Peça */}
                    <div>
                        <h3 className="font-bold text-sm uppercase text-white/50 mb-3">Partes da Peça</h3>
                        <div className="space-y-1">
                            {garmentParts.map(part => (
                                <button
                                    key={part.id}
                                    onClick={() => setSelectedPart(part.id === selectedPart ? null : part.id)}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedPart === part.id
                                            ? 'bg-cyan-500/30 text-cyan-400'
                                            : 'bg-white/5 hover:bg-white/10'
                                        }`}
                                >
                                    {part.name}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Área do Visualizador 3D */}
                <div
                    ref={containerRef}
                    className="flex-1 flex items-center justify-center relative cursor-grab active:cursor-grabbing"
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                >
                    {/* Plano de fundo com gradiente */}
                    <div className="absolute inset-0 bg-gradient-radial from-cyan-900/20 via-transparent to-transparent" />

                    {/* Visualização SVG da peça */}
                    <div
                        className="relative transition-transform duration-100"
                        style={{
                            transform: view === '3d'
                                ? `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`
                                : view === 'back' ? 'rotateY(180deg)' : 'none'
                        }}
                    >
                        <svg width="400" height="600" viewBox="0 0 400 600" className="drop-shadow-2xl">
                            {/* Corpo da peça */}
                            <g filter={showGravity ? 'url(#drape)' : undefined}>
                                {/* Corpo principal */}
                                <path
                                    d="M 100 120 
                     Q 80 130 70 200 
                     Q 60 300 70 450 
                     L 90 580 
                     L 310 580 
                     L 330 450 
                     Q 340 300 330 200 
                     Q 320 130 300 120
                     L 260 100
                     Q 230 90 200 95
                     Q 170 90 140 100
                     Z"
                                    fill={selectedColor.hex}
                                    stroke="rgba(0,0,0,0.2)"
                                    strokeWidth="1"
                                    style={getTextureStyle()}
                                    className={selectedPart === 'body-front' ? 'stroke-cyan-400 stroke-2' : ''}
                                />

                                {/* Decote */}
                                <path
                                    d="M 140 100 Q 170 120 200 125 Q 230 120 260 100"
                                    fill={selectedColor.hex}
                                    stroke="rgba(0,0,0,0.3)"
                                    strokeWidth="1"
                                    filter="brightness(0.9)"
                                />

                                {/* Manga esquerda */}
                                <path
                                    d="M 70 200 
                     Q 40 190 20 220 
                     Q 10 280 30 340 
                     Q 50 360 70 350 
                     L 70 200"
                                    fill={selectedColor.hex}
                                    stroke="rgba(0,0,0,0.2)"
                                    strokeWidth="1"
                                    style={getTextureStyle()}
                                    className={selectedPart === 'sleeve-left' ? 'stroke-cyan-400 stroke-2' : ''}
                                />

                                {/* Manga direita */}
                                <path
                                    d="M 330 200 
                     Q 360 190 380 220 
                     Q 390 280 370 340 
                     Q 350 360 330 350 
                     L 330 200"
                                    fill={selectedColor.hex}
                                    stroke="rgba(0,0,0,0.2)"
                                    strokeWidth="1"
                                    style={getTextureStyle()}
                                    className={selectedPart === 'sleeve-right' ? 'stroke-cyan-400 stroke-2' : ''}
                                />

                                {/* Gola */}
                                <path
                                    d="M 130 95 Q 165 80 200 75 Q 235 80 270 95 L 260 100 Q 230 90 200 95 Q 170 90 140 100 Z"
                                    fill={selectedColor.hex}
                                    stroke="rgba(0,0,0,0.3)"
                                    strokeWidth="1"
                                    filter="brightness(1.1)"
                                    className={selectedPart === 'collar' ? 'stroke-cyan-400 stroke-2' : ''}
                                />

                                {/* Punhos */}
                                <rect x="20" y="330" width="50" height="15" rx="3" fill={selectedColor.hex} filter="brightness(0.9)"
                                    className={selectedPart === 'cuff-left' ? 'stroke-cyan-400 stroke-2' : ''} />
                                <rect x="330" y="330" width="50" height="15" rx="3" fill={selectedColor.hex} filter="brightness(0.9)"
                                    className={selectedPart === 'cuff-right' ? 'stroke-cyan-400 stroke-2' : ''} />
                            </g>

                            {/* Sombras e detalhes */}
                            <g opacity="0.1">
                                <path d="M 200 125 L 200 570" stroke="#000" strokeWidth="0.5" />
                                <path d="M 90 200 L 90 560" stroke="#000" strokeWidth="0.5" strokeDasharray="5,5" />
                                <path d="M 310 200 L 310 560" stroke="#000" strokeWidth="0.5" strokeDasharray="5,5" />
                            </g>

                            {/* Filtro de drapeado */}
                            <defs>
                                <filter id="drape" x="-20%" y="-20%" width="140%" height="140%">
                                    <feTurbulence type="turbulence" baseFrequency="0.01" numOctaves="2" result="noise" />
                                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" />
                                </filter>
                            </defs>
                        </svg>

                        {/* Indicador de rotação */}
                        {view === '3d' && (
                            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-xs text-white/50">
                                Arraste para rotacionar
                            </div>
                        )}
                    </div>

                    {/* Instruções */}
                    <div className="absolute bottom-4 left-4 text-xs text-white/40">
                        <p>• Clique em uma parte para selecioná-la</p>
                        <p>• Escolha cores e texturas no painel</p>
                        <p>• Use a vista 3D para rotacionar</p>
                    </div>
                </div>

                {/* Painel Direito - Ferramentas */}
                <div className="w-64 bg-black/30 border-l border-white/10 overflow-y-auto p-4 space-y-4">
                    {/* Ferramentas de Corte */}
                    <div>
                        <h3 className="font-bold text-sm uppercase text-white/50 mb-3">Ferramentas de Corte</h3>
                        <div className="grid grid-cols-2 gap-2">
                            {[
                                { id: 'v-neck', icon: 'arrow_drop_down', label: 'Decote V' },
                                { id: 'round', icon: 'radio_button_unchecked', label: 'Decote Redondo' },
                                { id: 'square', icon: 'crop_square', label: 'Decote Quadrado' },
                                { id: 'boat', icon: 'horizontal_rule', label: 'Decote Canoa' }
                            ].map(tool => (
                                <button
                                    key={tool.id}
                                    className="flex flex-col items-center gap-1 p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
                                >
                                    <span className="material-symbols-outlined text-xl">{tool.icon}</span>
                                    <span className="text-[10px]">{tool.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Comprimento */}
                    <div>
                        <h3 className="font-bold text-sm uppercase text-white/50 mb-3">Comprimento</h3>
                        <div className="space-y-2">
                            {['Cropped', 'Regular', 'Alongado', 'Longo'].map(len => (
                                <button
                                    key={len}
                                    className="w-full text-left px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm transition-colors"
                                >
                                    {len}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Ações */}
                    <div className="pt-4 border-t border-white/10 space-y-2">
                        <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-lg font-medium text-sm flex items-center justify-center gap-2">
                            <span className="material-symbols-outlined">flip</span>
                            Espelhar
                        </button>
                        <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-lg font-medium text-sm flex items-center justify-center gap-2">
                            <span className="material-symbols-outlined">undo</span>
                            Desfazer
                        </button>
                        <button className="w-full py-3 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-medium text-sm flex items-center justify-center gap-2">
                            <span className="material-symbols-outlined">arrow_forward</span>
                            Exportar para Desenho Técnico
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Studio3D;
