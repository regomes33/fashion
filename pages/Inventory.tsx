import React from 'react';
import { InventoryItem } from '../types';

export const Inventory: React.FC = () => {
    const inventoryItems: InventoryItem[] = [
        { id: '1', name: 'Seda Chiffon Esmeralda', type: 'FABRIC', sku: 'SC-2024-09', quantity: 12, unit: 'metros', minQuantity: 50, location: 'A1-01', lastMovement: new Date() },
        { id: '2', name: 'Linho Natural Cru', type: 'FABRIC', sku: 'LN-2024-03', quantity: 25, unit: 'metros', minQuantity: 30, location: 'A1-02', lastMovement: new Date() },
        { id: '3', name: 'Algodão Pima Branco', type: 'FABRIC', sku: 'AP-2024-01', quantity: 150, unit: 'metros', minQuantity: 40, location: 'A2-01', lastMovement: new Date() },
        { id: '4', name: 'Gabardine Impermeável', type: 'FABRIC', sku: 'GI-2024-05', quantity: 80, unit: 'metros', minQuantity: 25, location: 'A2-02', lastMovement: new Date() },
        { id: '5', name: 'Zíper Invisível 50cm Preto', type: 'TRIM', sku: 'ZI-50CM-PT', quantity: 15, unit: 'unidades', minQuantity: 100, location: 'B1-01', lastMovement: new Date() },
        { id: '6', name: 'Botão Madrepérola 12mm', type: 'TRIM', sku: 'BM-12MM', quantity: 500, unit: 'unidades', minQuantity: 200, location: 'B1-02', lastMovement: new Date() },
        { id: '7', name: 'Etiqueta Tecida Logo', type: 'TRIM', sku: 'ET-LOGO-01', quantity: 2000, unit: 'unidades', minQuantity: 500, location: 'B2-01', lastMovement: new Date() },
        { id: '8', name: 'Blusa Seda Fluida - P', type: 'FINISHED', sku: 'BS-2024-001-P', quantity: 25, unit: 'unidades', minQuantity: 10, location: 'C1-01', lastMovement: new Date() },
    ];

    const typeLabels: Record<string, { label: string; icon: string; color: string }> = {
        'FABRIC': { label: 'Tecido', icon: 'texture', color: 'bg-blue-500/20 text-blue-500' },
        'TRIM': { label: 'Aviamento', icon: 'hardware', color: 'bg-purple-500/20 text-purple-500' },
        'FINISHED': { label: 'Produto', icon: 'checkroom', color: 'bg-green-500/20 text-green-500' }
    };

    const getStockStatus = (item: InventoryItem) => {
        const ratio = item.quantity / item.minQuantity;
        if (ratio <= 0.3) return { label: 'Crítico', color: 'text-red-500 bg-red-500' };
        if (ratio <= 0.7) return { label: 'Baixo', color: 'text-orange-500 bg-orange-500' };
        return { label: 'OK', color: 'text-green-500 bg-green-500' };
    };

    const criticalItems = inventoryItems.filter(i => i.quantity / i.minQuantity <= 0.3);
    const lowItems = inventoryItems.filter(i => {
        const ratio = i.quantity / i.minQuantity;
        return ratio > 0.3 && ratio <= 0.7;
    });

    return (
        <div className="flex-1 pb-24 lg:pb-8 bg-[#fafaf9] text-[#0f1a18]">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-[#fafaf9]/80 backdrop-blur-md border-b border-gray-100 p-4 lg:px-8">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="font-display text-2xl font-bold">Estoque</h1>
                        <p className="text-sm text-gray-500 mt-1">{inventoryItems.length} itens cadastrados</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl font-medium hover:border-[#1fad96] transition-colors">
                            <span className="material-symbols-outlined text-lg">download</span>
                            <span className="hidden sm:inline">Entrada</span>
                        </button>
                        <button className="flex items-center gap-2 bg-[#1fad96] hover:bg-[#18957f] text-white px-4 py-2.5 rounded-xl font-bold transition-colors shadow-lg shadow-[#1fad96]/30">
                            <span className="material-symbols-outlined">add</span>
                            <span className="hidden sm:inline">Novo Item</span>
                        </button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-3 gap-3">
                    <div className="bg-white rounded-xl p-4 border border-gray-100">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="material-symbols-outlined text-red-500">warning</span>
                            <span className="text-[10px] uppercase font-bold text-gray-400">Críticos</span>
                        </div>
                        <span className="text-2xl font-bold text-red-500">{criticalItems.length}</span>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-gray-100">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="material-symbols-outlined text-orange-500">trending_down</span>
                            <span className="text-[10px] uppercase font-bold text-gray-400">Baixo</span>
                        </div>
                        <span className="text-2xl font-bold text-orange-500">{lowItems.length}</span>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-gray-100">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="material-symbols-outlined text-green-500">check_circle</span>
                            <span className="text-[10px] uppercase font-bold text-gray-400">OK</span>
                        </div>
                        <span className="text-2xl font-bold text-green-500">{inventoryItems.length - criticalItems.length - lowItems.length}</span>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="px-4 lg:px-8 pt-4">
                <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-4">
                    <button className="flex items-center gap-2 px-4 py-2 bg-[#1fad96] text-white rounded-lg text-sm font-medium">
                        <span className="material-symbols-outlined text-lg">inventory_2</span>
                        <span>Todos</span>
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:border-[#1fad96]">
                        <span className="material-symbols-outlined text-lg">texture</span>
                        <span>Tecidos</span>
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:border-[#1fad96]">
                        <span className="material-symbols-outlined text-lg">hardware</span>
                        <span>Aviamentos</span>
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:border-[#1fad96]">
                        <span className="material-symbols-outlined text-lg">checkroom</span>
                        <span>Produtos</span>
                    </button>
                </div>

                {/* Lista */}
                <div className="space-y-3">
                    {inventoryItems.map((item) => {
                        const status = getStockStatus(item);
                        const progressWidth = Math.min((item.quantity / item.minQuantity) * 100, 100);

                        return (
                            <div
                                key={item.id}
                                className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`size-12 rounded-xl ${typeLabels[item.type].color} flex items-center justify-center shrink-0`}>
                                        <span className="material-symbols-outlined">{typeLabels[item.type].icon}</span>
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between mb-1">
                                            <div>
                                                <h3 className="font-bold text-sm truncate">{item.name}</h3>
                                                <p className="text-[10px] font-mono text-gray-400">{item.sku} • {item.location}</p>
                                            </div>
                                            <div className="text-right shrink-0 ml-4">
                                                <p className={`text-lg font-bold ${status.color.split(' ')[0]}`}>
                                                    {item.quantity} <span className="text-xs font-normal text-gray-400">{item.unit}</span>
                                                </p>
                                                <p className="text-[10px] text-gray-400">Mínimo: {item.minQuantity}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 mt-2">
                                            <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full transition-all ${status.color.split(' ')[1]}`}
                                                    style={{ width: `${progressWidth}%` }}
                                                />
                                            </div>
                                            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${status.color.split(' ')[0]} ${status.color.split(' ')[1]}/20`}>
                                                {status.label}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
