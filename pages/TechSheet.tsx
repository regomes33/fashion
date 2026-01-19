import React, { useState } from 'react';
import { FabricItem, TrimItem, SizeGridItem } from '../types';
import { FileUpload } from '../components/FileUpload';
import exportService, { downloadFile } from '../services/exportService';

export const TechSheet: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'visual' | 'materials' | 'sizes' | 'costs'>('materials');
    const [saving, setSaving] = useState(false);

    // Estado do produto
    const [product] = useState({
        sku: 'JQ-2024-003',
        name: 'Jaqueta Tech Shell v2',
        status: 'DRAFT',
        category: 'OUTERWEAR'
    });

    // Estado dos materiais
    const [fabrics, setFabrics] = useState<FabricItem[]>([
        { id: '1', name: 'Gore-Tex 3L Pro', supplier: 'Tecelagem A', composition: '100% Poliéster', width: 150, pricePerMeter: 85.00, color: 'Preto Obsidiana', consumption: 1.85 },
        { id: '2', name: 'Forro Mesh', supplier: 'Tecelagem B', composition: '100% Poliéster', width: 140, pricePerMeter: 15.00, color: 'Preto', consumption: 1.60 }
    ]);

    const [trims, setTrims] = useState<TrimItem[]>([
        { id: '1', name: 'Zíper YKK Aquaguard 60cm', supplier: 'YKK Brasil', unit: 'un', pricePerUnit: 18.50, quantity: 2 },
        { id: '2', name: 'Velcro 50mm', supplier: 'Velfix', unit: 'metro', pricePerUnit: 8.00, quantity: 0.4 },
        { id: '3', name: 'Elástico 30mm', supplier: 'Elastec', unit: 'metro', pricePerUnit: 3.50, quantity: 0.8 },
        { id: '4', name: 'Botão de Pressão', supplier: 'Ritas', unit: 'un', pricePerUnit: 1.20, quantity: 6 },
        { id: '5', name: 'Etiqueta Tecida', supplier: 'LabelTag', unit: 'un', pricePerUnit: 0.80, quantity: 2 }
    ]);

    const [sizeGrid, setSizeGrid] = useState<SizeGridItem[]>([
        { size: 'PP', quantity: 50 },
        { size: 'P', quantity: 100 },
        { size: 'M', quantity: 150 },
        { size: 'G', quantity: 100 },
        { size: 'GG', quantity: 50 }
    ]);

    // Cálculos
    const totalFabricCost = fabrics.reduce((acc, f) => acc + (f.consumption * f.pricePerMeter), 0);
    const totalTrimCost = trims.reduce((acc, t) => acc + (t.quantity * t.pricePerUnit), 0);
    const laborCost = 35.00; // Mão de obra fixa por enquanto
    const totalCost = totalFabricCost + totalTrimCost + laborCost;
    const totalUnits = sizeGrid.reduce((acc, s) => acc + s.quantity, 0);
    const efficiency = 88.4; // Mock

    const handleSave = async () => {
        setSaving(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setSaving(false);
        alert('Ficha técnica salva com sucesso!');
    };

    const handleExportPDF = async () => {
        const result = await exportService.pdf.generateTechSheet(product, {
            fabrics,
            trims,
            consumption: fabrics.reduce((acc, f) => acc + f.consumption, 0),
            efficiency,
            waste: 100 - efficiency
        });
        downloadFile(result);
    };

    return (
        <div className="flex flex-col h-full bg-[#17191c] text-gray-100 font-sans pb-24 lg:pb-8">
            {/* Header */}
            <nav className="sticky top-0 z-40 flex items-center bg-[#17191c] border-b border-[#2e3238] p-4 justify-between">
                <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#0f6b8a] cursor-pointer hover:text-[#1fad96] transition-colors">arrow_back</span>
                    <div>
                        <h1 className="font-mono text-lg font-bold leading-tight uppercase tracking-wider">{product.name}</h1>
                        <p className="text-[10px] text-slate-500 font-medium">
                            SKU: {product.sku} • <span className="text-[#14EB14]">{product.status === 'DRAFT' ? 'RASCUNHO' : 'APROVADO'}</span>
                        </p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={handleExportPDF}
                        className="p-2 bg-[#2e3238] hover:bg-[#3e4248] text-white rounded-lg transition-colors"
                    >
                        <span className="material-symbols-outlined">picture_as_pdf</span>
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="px-4 py-2 bg-[#1fad96] hover:bg-[#18957f] text-white font-bold rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50"
                    >
                        {saving ? (
                            <span className="material-symbols-outlined animate-spin">sync</span>
                        ) : (
                            <span className="material-symbols-outlined">save</span>
                        )}
                        Salvar
                    </button>
                </div>
            </nav>

            {/* Tabs */}
            <div className="bg-[#17191c] border-b border-[#2e3238] overflow-x-auto hide-scrollbar">
                <div className="flex px-4 gap-1 min-w-max">
                    {[
                        { id: 'visual', label: 'Visual', icon: 'image' },
                        { id: 'materials', label: 'Materiais', icon: 'inventory_2' },
                        { id: 'sizes', label: 'Grade', icon: 'straighten' },
                        { id: 'costs', label: 'Custos', icon: 'calculate' }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${activeTab === tab.id
                                    ? 'border-[#0f6b8a] text-[#0f6b8a]'
                                    : 'border-transparent text-slate-500 hover:text-slate-300'
                                }`}
                        >
                            <span className="material-symbols-outlined text-lg">{tab.icon}</span>
                            <span className="text-xs font-bold uppercase tracking-widest">{tab.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Content */}
            <main className="flex-1 overflow-y-auto p-4 lg:p-6">
                {activeTab === 'visual' && (
                    <div className="space-y-6">
                        <div className="bg-[#23262a] rounded-2xl border border-[#2e3238] p-6">
                            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                                <span className="material-symbols-outlined text-[#0f6b8a]">image</span>
                                Imagens do Produto
                            </h3>
                            <FileUpload
                                onUpload={(files) => console.log('Uploaded:', files)}
                                allowedTypes={['image']}
                                multiple
                                label="Arraste imagens ou clique para selecionar"
                                hint="Croquis, desenhos técnicos, fotos de referência"
                            />
                        </div>

                        <div className="bg-[#23262a] rounded-2xl border border-[#2e3238] p-6">
                            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                                <span className="material-symbols-outlined text-[#0f6b8a]">polyline</span>
                                Moldes
                            </h3>
                            <FileUpload
                                onUpload={(files) => console.log('Patterns:', files)}
                                allowedTypes={['pattern']}
                                multiple
                                label="Arraste arquivos de molde"
                                hint="Formatos: DXF, ASTM, AAMA"
                            />
                        </div>
                    </div>
                )}

                {activeTab === 'materials' && (
                    <div className="space-y-6">
                        {/* Tecidos */}
                        <div className="bg-[#23262a] rounded-2xl border border-[#2e3238] p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-bold text-lg flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[#0f6b8a]">texture</span>
                                    Tecidos
                                </h3>
                                <button className="flex items-center gap-2 px-3 py-1.5 bg-[#0f6b8a] hover:bg-[#0d5a75] text-white text-sm font-medium rounded-lg transition-colors">
                                    <span className="material-symbols-outlined text-lg">add</span>
                                    Adicionar
                                </button>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="text-left text-[10px] uppercase text-slate-500 border-b border-[#2e3238]">
                                            <th className="pb-3 font-bold">Material</th>
                                            <th className="pb-3 font-bold">Fornecedor</th>
                                            <th className="pb-3 font-bold">Composição</th>
                                            <th className="pb-3 font-bold text-right">Consumo</th>
                                            <th className="pb-3 font-bold text-right">Preço/m</th>
                                            <th className="pb-3 font-bold text-right">Total</th>
                                            <th className="pb-3"></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {fabrics.map(fabric => (
                                            <tr key={fabric.id} className="border-b border-[#2e3238]/50">
                                                <td className="py-3">
                                                    <div>
                                                        <p className="font-medium">{fabric.name}</p>
                                                        <p className="text-xs text-slate-500">{fabric.color}</p>
                                                    </div>
                                                </td>
                                                <td className="py-3 text-sm text-slate-400">{fabric.supplier}</td>
                                                <td className="py-3 text-sm text-slate-400">{fabric.composition}</td>
                                                <td className="py-3 text-right font-mono">{fabric.consumption}m</td>
                                                <td className="py-3 text-right font-mono">R$ {fabric.pricePerMeter.toFixed(2)}</td>
                                                <td className="py-3 text-right font-mono text-[#1fad96]">R$ {(fabric.consumption * fabric.pricePerMeter).toFixed(2)}</td>
                                                <td className="py-3">
                                                    <button className="p-1.5 hover:bg-[#2e3238] rounded-lg transition-colors">
                                                        <span className="material-symbols-outlined text-slate-500 text-lg">more_vert</span>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                    <tfoot>
                                        <tr className="border-t border-[#2e3238]">
                                            <td colSpan={5} className="py-3 text-right font-bold text-sm">Subtotal Tecidos:</td>
                                            <td className="py-3 text-right font-mono font-bold text-[#1fad96]">R$ {totalFabricCost.toFixed(2)}</td>
                                            <td></td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                        </div>

                        {/* Aviamentos */}
                        <div className="bg-[#23262a] rounded-2xl border border-[#2e3238] p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-bold text-lg flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[#0f6b8a]">hardware</span>
                                    Aviamentos
                                </h3>
                                <button className="flex items-center gap-2 px-3 py-1.5 bg-[#0f6b8a] hover:bg-[#0d5a75] text-white text-sm font-medium rounded-lg transition-colors">
                                    <span className="material-symbols-outlined text-lg">add</span>
                                    Adicionar
                                </button>
                            </div>

                            <div className="space-y-2">
                                {trims.map(trim => (
                                    <div key={trim.id} className="flex items-center justify-between py-3 border-b border-[#2e3238]/50 last:border-0">
                                        <div className="flex-1">
                                            <p className="font-medium">{trim.name}</p>
                                            <p className="text-xs text-slate-500">{trim.supplier}</p>
                                        </div>
                                        <div className="flex items-center gap-6 text-sm">
                                            <span className="font-mono">{trim.quantity} {trim.unit}</span>
                                            <span className="font-mono text-slate-400">R$ {trim.pricePerUnit.toFixed(2)}/{trim.unit}</span>
                                            <span className="font-mono text-[#1fad96] w-24 text-right">R$ {(trim.quantity * trim.pricePerUnit).toFixed(2)}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="flex justify-end pt-4 border-t border-[#2e3238] mt-4">
                                <div className="text-right">
                                    <span className="text-sm font-bold mr-4">Subtotal Aviamentos:</span>
                                    <span className="font-mono font-bold text-[#1fad96]">R$ {totalTrimCost.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'sizes' && (
                    <div className="bg-[#23262a] rounded-2xl border border-[#2e3238] p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-lg flex items-center gap-2">
                                <span className="material-symbols-outlined text-[#0f6b8a]">straighten</span>
                                Grade de Tamanhos
                            </h3>
                            <span className="text-sm text-slate-400">Total: <strong className="text-white">{totalUnits} unidades</strong></span>
                        </div>

                        <div className="grid grid-cols-5 gap-4">
                            {sizeGrid.map((item, index) => (
                                <div key={item.size} className="bg-[#17191c] rounded-xl p-4 border border-[#2e3238] text-center">
                                    <p className="text-2xl font-bold text-[#1fad96] mb-2">{item.size}</p>
                                    <input
                                        type="number"
                                        value={item.quantity}
                                        onChange={(e) => {
                                            const newGrid = [...sizeGrid];
                                            newGrid[index].quantity = parseInt(e.target.value) || 0;
                                            setSizeGrid(newGrid);
                                        }}
                                        className="w-full text-center bg-[#23262a] border border-[#2e3238] rounded-lg py-2 text-white font-mono focus:outline-none focus:border-[#0f6b8a]"
                                    />
                                    <p className="text-[10px] text-slate-500 mt-2 uppercase">unidades</p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 p-4 bg-[#17191c] rounded-xl border border-[#2e3238]">
                            <h4 className="font-bold text-sm mb-3">Encaixe e Aproveitamento</h4>
                            <div className="grid grid-cols-3 gap-4">
                                <div className="text-center">
                                    <p className="text-[10px] uppercase text-slate-500 mb-1">Eficiência</p>
                                    <p className="text-xl font-mono font-bold text-[#14EB14]">{efficiency}%</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-[10px] uppercase text-slate-500 mb-1">Desperdício</p>
                                    <p className="text-xl font-mono font-bold text-red-400">{(100 - efficiency).toFixed(1)}%</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-[10px] uppercase text-slate-500 mb-1">Consumo Total</p>
                                    <p className="text-xl font-mono font-bold">{fabrics.reduce((acc, f) => acc + f.consumption, 0).toFixed(2)}m</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'costs' && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="bg-[#23262a] rounded-2xl border border-[#2e3238] p-6 text-center">
                                <span className="material-symbols-outlined text-3xl text-blue-400 mb-2">texture</span>
                                <p className="text-[10px] uppercase text-slate-500 mb-1">Tecidos</p>
                                <p className="text-2xl font-mono font-bold">R$ {totalFabricCost.toFixed(2)}</p>
                            </div>
                            <div className="bg-[#23262a] rounded-2xl border border-[#2e3238] p-6 text-center">
                                <span className="material-symbols-outlined text-3xl text-purple-400 mb-2">hardware</span>
                                <p className="text-[10px] uppercase text-slate-500 mb-1">Aviamentos</p>
                                <p className="text-2xl font-mono font-bold">R$ {totalTrimCost.toFixed(2)}</p>
                            </div>
                            <div className="bg-[#23262a] rounded-2xl border border-[#2e3238] p-6 text-center">
                                <span className="material-symbols-outlined text-3xl text-orange-400 mb-2">engineering</span>
                                <p className="text-[10px] uppercase text-slate-500 mb-1">Mão de Obra</p>
                                <p className="text-2xl font-mono font-bold">R$ {laborCost.toFixed(2)}</p>
                            </div>
                        </div>

                        <div className="bg-gradient-to-r from-[#1fad96] to-[#0f6b8a] rounded-2xl p-6 text-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm opacity-80 uppercase font-bold">Custo Total por Unidade</p>
                                    <p className="text-4xl font-mono font-bold mt-2">R$ {totalCost.toFixed(2)}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm opacity-80">Preço Sugerido (2.5x)</p>
                                    <p className="text-2xl font-mono font-bold">R$ {(totalCost * 2.5).toFixed(2)}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default TechSheet;
