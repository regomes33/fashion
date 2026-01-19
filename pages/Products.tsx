import React, { useState } from 'react';
import { View, Product } from '../types';
import { IMAGES } from '../constants';

interface ProductsProps {
    onNavigate: (view: View) => void;
}

export const Products: React.FC<ProductsProps> = ({ onNavigate }) => {
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    const products: Product[] = [
        {
            id: '1',
            sku: 'BS-2024-001',
            name: 'Blusa Seda Fluida',
            description: 'Blusa em seda natural com decote V',
            collectionId: '1',
            category: 'TOPS',
            status: 'APPROVED',
            cost: 45.50,
            price: 189.90,
            margin: 76,
            images: [IMAGES.fabric_silk],
            createdAt: new Date()
        },
        {
            id: '2',
            sku: 'VT-2024-002',
            name: 'Vestido Midi Floral',
            description: 'Vestido midi com estampa floral exclusiva',
            collectionId: '1',
            category: 'DRESSES',
            status: 'IN_PRODUCTION',
            cost: 68.00,
            price: 299.90,
            margin: 77,
            images: [IMAGES.print_floral],
            createdAt: new Date()
        },
        {
            id: '3',
            sku: 'JQ-2024-003',
            name: 'Jaqueta Tech Shell',
            description: 'Jaqueta impermeável com tecnologia respirável',
            collectionId: '1',
            category: 'OUTERWEAR',
            status: 'DRAFT',
            cost: 120.00,
            price: 459.90,
            margin: 74,
            images: [IMAGES.jacket_sketch],
            createdAt: new Date()
        },
        {
            id: '4',
            sku: 'CL-2024-004',
            name: 'Calça Linho Premium',
            description: 'Calça pantalona em linho premium',
            collectionId: '1',
            category: 'BOTTOMS',
            status: 'COMPLETED',
            cost: 52.00,
            price: 229.90,
            margin: 77,
            images: [IMAGES.fabric_linen],
            createdAt: new Date()
        },
        {
            id: '5',
            sku: 'TC-2024-005',
            name: 'Trench Coat Clássico',
            description: 'Trench coat em gabardine impermeável',
            collectionId: '1',
            category: 'OUTERWEAR',
            status: 'APPROVED',
            cost: 145.00,
            price: 599.90,
            margin: 76,
            images: [IMAGES.tech_trench],
            createdAt: new Date()
        },
        {
            id: '6',
            sku: 'JN-2024-006',
            name: 'Jaqueta Jeans Oversized',
            description: 'Jaqueta jeans oversized com lavagem especial',
            collectionId: '2',
            category: 'OUTERWEAR',
            status: 'IN_PRODUCTION',
            cost: 85.00,
            price: 349.90,
            margin: 76,
            images: [IMAGES.denim_jacket],
            createdAt: new Date()
        }
    ];

    const statusLabels: Record<string, { label: string; color: string }> = {
        'DRAFT': { label: 'Rascunho', color: 'bg-gray-500/20 text-gray-500' },
        'APPROVED': { label: 'Aprovado', color: 'bg-blue-500/20 text-blue-500' },
        'IN_PRODUCTION': { label: 'Em Produção', color: 'bg-purple-500/20 text-purple-500' },
        'COMPLETED': { label: 'Concluído', color: 'bg-green-500/20 text-green-500' }
    };

    const categoryLabels: Record<string, string> = {
        'TOPS': 'Blusas',
        'BOTTOMS': 'Calças',
        'DRESSES': 'Vestidos',
        'OUTERWEAR': 'Casacos',
        'ACCESSORIES': 'Acessórios'
    };

    return (
        <div className="flex-1 pb-24 lg:pb-8 bg-[#fafaf9] text-[#0f1a18]">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-[#fafaf9]/80 backdrop-blur-md border-b border-gray-100 p-4 lg:px-8">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="font-display text-2xl font-bold">Produtos</h1>
                        <p className="text-sm text-gray-500 mt-1">{products.length} produtos cadastrados</p>
                    </div>
                    <div className="flex items-center gap-2">
                        {/* Toggle View */}
                        <div className="flex bg-gray-100 rounded-lg p-1">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'}`}
                            >
                                <span className="material-symbols-outlined text-xl">grid_view</span>
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'}`}
                            >
                                <span className="material-symbols-outlined text-xl">view_list</span>
                            </button>
                        </div>
                        <button className="flex items-center gap-2 bg-[#1fad96] hover:bg-[#18957f] text-white px-4 py-2.5 rounded-xl font-bold transition-colors shadow-lg shadow-[#1fad96]/30">
                            <span className="material-symbols-outlined">add</span>
                            <span className="hidden sm:inline">Novo Produto</span>
                        </button>
                    </div>
                </div>

                {/* Busca e Filtros */}
                <div className="flex gap-3">
                    <div className="flex-1 relative">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                        <input
                            type="text"
                            placeholder="Buscar por nome, SKU..."
                            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#1fad96]"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium hover:border-[#1fad96]">
                        <span className="material-symbols-outlined text-lg">filter_list</span>
                        <span className="hidden sm:inline">Filtrar</span>
                    </button>
                </div>
            </div>

            {/* Conteúdo */}
            <div className="p-4 lg:px-8">
                {viewMode === 'grid' ? (
                    /* Grid View */
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group"
                                onClick={() => onNavigate(View.DESIGN)}
                            >
                                {/* Imagem */}
                                <div className="relative h-48 bg-gray-100 overflow-hidden">
                                    <img
                                        src={product.images[0]}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-3 left-3">
                                        <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded ${statusLabels[product.status].color}`}>
                                            {statusLabels[product.status].label}
                                        </span>
                                    </div>
                                    <div className="absolute top-3 right-3">
                                        <span className="text-[10px] font-bold uppercase px-2 py-1 rounded bg-black/50 text-white">
                                            {categoryLabels[product.category]}
                                        </span>
                                    </div>
                                </div>

                                {/* Info */}
                                <div className="p-4">
                                    <p className="text-[10px] font-mono text-gray-400 mb-1">{product.sku}</p>
                                    <h3 className="font-bold text-base leading-tight mb-2">{product.name}</h3>

                                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                        <div>
                                            <p className="text-[10px] text-gray-400 uppercase font-bold">Preço</p>
                                            <p className="text-lg font-bold text-[#1fad96]">
                                                R$ {product.price.toFixed(2).replace('.', ',')}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] text-gray-400 uppercase font-bold">Margem</p>
                                            <p className="text-lg font-bold text-green-600">{product.margin}%</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    /* List View */
                    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b border-gray-100">
                                <tr>
                                    <th className="text-left text-[10px] uppercase font-bold text-gray-500 px-4 py-3">Produto</th>
                                    <th className="text-left text-[10px] uppercase font-bold text-gray-500 px-4 py-3 hidden sm:table-cell">Categoria</th>
                                    <th className="text-left text-[10px] uppercase font-bold text-gray-500 px-4 py-3 hidden md:table-cell">Status</th>
                                    <th className="text-right text-[10px] uppercase font-bold text-gray-500 px-4 py-3">Preço</th>
                                    <th className="text-right text-[10px] uppercase font-bold text-gray-500 px-4 py-3 hidden lg:table-cell">Margem</th>
                                    <th className="px-4 py-3"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map((product) => (
                                    <tr
                                        key={product.id}
                                        className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors"
                                        onClick={() => onNavigate(View.DESIGN)}
                                    >
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-3">
                                                <div className="size-12 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                                                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-sm">{product.name}</p>
                                                    <p className="text-[10px] font-mono text-gray-400">{product.sku}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 hidden sm:table-cell">
                                            <span className="text-sm text-gray-600">{categoryLabels[product.category]}</span>
                                        </td>
                                        <td className="px-4 py-3 hidden md:table-cell">
                                            <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded ${statusLabels[product.status].color}`}>
                                                {statusLabels[product.status].label}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <span className="font-bold text-[#1fad96]">R$ {product.price.toFixed(2).replace('.', ',')}</span>
                                        </td>
                                        <td className="px-4 py-3 text-right hidden lg:table-cell">
                                            <span className="font-bold text-green-600">{product.margin}%</span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <button className="p-2 hover:bg-gray-100 rounded-lg">
                                                <span className="material-symbols-outlined text-gray-400">more_vert</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};
