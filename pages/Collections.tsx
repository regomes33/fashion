import React from 'react';
import { View, Collection } from '../types';
import { IMAGES } from '../constants';

interface CollectionsProps {
    onNavigate: (view: View) => void;
}

export const Collections: React.FC<CollectionsProps> = ({ onNavigate }) => {
    const collections: Collection[] = [
        {
            id: '1',
            name: 'Aura Outono/Inverno',
            season: 'FW',
            year: 2024,
            status: 'DEVELOPMENT',
            progress: 75,
            productCount: 24,
            createdAt: new Date('2024-03-15'),
            image: IMAGES.tech_trench
        },
        {
            id: '2',
            name: 'Essência Verão',
            season: 'SS',
            year: 2025,
            status: 'PLANNING',
            progress: 20,
            productCount: 8,
            createdAt: new Date('2024-06-01'),
            image: IMAGES.print_floral
        },
        {
            id: '3',
            name: 'Urbano Resort',
            season: 'RESORT',
            year: 2024,
            status: 'COMPLETED',
            progress: 100,
            productCount: 32,
            createdAt: new Date('2023-11-10'),
            image: IMAGES.fabric_linen
        },
        {
            id: '4',
            name: 'Clássicos Atemporais',
            season: 'CRUISE',
            year: 2024,
            status: 'PRODUCTION',
            progress: 60,
            productCount: 15,
            createdAt: new Date('2024-01-20'),
            image: IMAGES.denim_jacket
        }
    ];

    const statusLabels: Record<string, { label: string; color: string }> = {
        'PLANNING': { label: 'Planejamento', color: 'bg-blue-500/20 text-blue-400' },
        'DEVELOPMENT': { label: 'Desenvolvimento', color: 'bg-yellow-500/20 text-yellow-400' },
        'PRODUCTION': { label: 'Em Produção', color: 'bg-purple-500/20 text-purple-400' },
        'COMPLETED': { label: 'Concluída', color: 'bg-green-500/20 text-green-400' }
    };

    const seasonLabels: Record<string, string> = {
        'SS': 'Primavera/Verão',
        'FW': 'Outono/Inverno',
        'RESORT': 'Resort',
        'CRUISE': 'Cruise'
    };

    return (
        <div className="flex-1 pb-24 lg:pb-8 bg-[#fafaf9] text-[#0f1a18]">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-[#fafaf9]/80 backdrop-blur-md border-b border-gray-100 p-4 lg:px-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="font-display text-2xl font-bold">Coleções</h1>
                        <p className="text-sm text-gray-500 mt-1">{collections.length} coleções cadastradas</p>
                    </div>
                    <button className="flex items-center gap-2 bg-[#1fad96] hover:bg-[#18957f] text-white px-4 py-2.5 rounded-xl font-bold transition-colors shadow-lg shadow-[#1fad96]/30">
                        <span className="material-symbols-outlined">add</span>
                        <span className="hidden sm:inline">Nova Coleção</span>
                    </button>
                </div>

                {/* Filtros */}
                <div className="flex gap-2 mt-4 overflow-x-auto hide-scrollbar">
                    <button className="flex items-center gap-2 px-3 py-2 bg-[#1fad96] text-white rounded-lg text-sm font-medium">
                        <span>Todas</span>
                        <span className="bg-white/20 px-1.5 py-0.5 rounded text-xs">{collections.length}</span>
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:border-[#1fad96]">
                        <span>Em Desenvolvimento</span>
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:border-[#1fad96]">
                        <span>Em Produção</span>
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:border-[#1fad96]">
                        <span>Concluídas</span>
                    </button>
                </div>
            </div>

            {/* Grid de Coleções */}
            <div className="p-4 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {collections.map((collection) => (
                        <div
                            key={collection.id}
                            className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group"
                            onClick={() => onNavigate(View.PRODUCTS)}
                        >
                            {/* Imagem */}
                            <div className="relative h-40 bg-gray-100 overflow-hidden">
                                <img
                                    src={collection.image}
                                    alt={collection.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <div className="absolute bottom-3 left-3 right-3">
                                    <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded ${statusLabels[collection.status].color}`}>
                                        {statusLabels[collection.status].label}
                                    </span>
                                </div>
                            </div>

                            {/* Info */}
                            <div className="p-4">
                                <h3 className="font-bold text-lg leading-tight mb-1">{collection.name}</h3>
                                <p className="text-sm text-gray-500 mb-3">
                                    {seasonLabels[collection.season]} {collection.year}
                                </p>

                                {/* Progresso */}
                                <div className="mb-3">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-[10px] uppercase font-bold text-gray-400">Progresso</span>
                                        <span className="text-sm font-bold text-[#1fad96]">{collection.progress}%</span>
                                    </div>
                                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-[#1fad96] to-[#0f6b8a] rounded-full transition-all"
                                            style={{ width: `${collection.progress}%` }}
                                        />
                                    </div>
                                </div>

                                {/* Stats */}
                                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                    <div className="flex items-center gap-1.5 text-gray-500">
                                        <span className="material-symbols-outlined text-lg">checkroom</span>
                                        <span className="text-sm font-medium">{collection.productCount} produtos</span>
                                    </div>
                                    <span className="material-symbols-outlined text-gray-400 group-hover:text-[#1fad96] transition-colors">
                                        arrow_forward
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Card Adicionar */}
                    <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center p-8 cursor-pointer hover:border-[#1fad96] hover:bg-[#1fad96]/5 transition-all duration-300 min-h-[320px]">
                        <div className="size-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                            <span className="material-symbols-outlined text-3xl text-gray-400">add</span>
                        </div>
                        <h3 className="font-bold text-lg text-gray-600 mb-1">Nova Coleção</h3>
                        <p className="text-sm text-gray-400 text-center">Clique para criar uma nova coleção</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
