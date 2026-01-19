import React, { useState } from 'react';
import { View, MenuItem } from '../types';

interface SidebarProps {
    currentView: View;
    onChange: (view: View) => void;
    isOpen: boolean;
    onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onChange, isOpen, onToggle }) => {
    const [expandedSections, setExpandedSections] = useState<string[]>(['criacao', 'producao']);

    const toggleSection = (section: string) => {
        setExpandedSections(prev =>
            prev.includes(section)
                ? prev.filter(s => s !== section)
                : [...prev, section]
        );
    };

    const menuSections = [
        {
            id: 'main',
            items: [
                { id: View.HOME, label: 'Início', icon: 'dashboard' },
            ]
        },
        {
            id: 'criacao',
            title: 'Criação',
            items: [
                { id: View.COLLECTIONS, label: 'Coleções', icon: 'collections_bookmark' },
                { id: View.PRODUCTS, label: 'Produtos', icon: 'checkroom' },
                { id: View.DESIGN, label: 'Design', icon: 'polyline' },
            ]
        },
        {
            id: 'criacao_avancada',
            title: 'Criação Avançada',
            items: [
                { id: View.AI_STUDIO, label: 'Sofia IA', icon: 'auto_awesome' },
                { id: View.STUDIO_3D, label: 'Studio 3D', icon: 'view_in_ar' },
                { id: View.TECH_DRAWING, label: 'Desenho Técnico', icon: 'architecture' },
            ]
        },
        {
            id: 'engenharia',
            title: 'Engenharia',
            items: [
                { id: View.TECH_SHEET, label: 'Ficha Técnica', icon: 'description' },
                { id: View.PATTERNS, label: 'Moldes', icon: 'design_services' },
            ]
        },
        {
            id: 'producao',
            title: 'Produção',
            items: [
                { id: View.PRODUCTION, label: 'Painel de Produção', icon: 'view_kanban' },
                { id: View.INVENTORY, label: 'Estoque', icon: 'inventory_2' },
            ]
        },
        {
            id: 'financeiro',
            title: 'Financeiro',
            items: [
                { id: View.COSTING, label: 'Precificação', icon: 'calculate' },
            ]
        },
        {
            id: 'comercial',
            title: 'Comercial',
            items: [
                { id: View.CUSTOMERS, label: 'Clientes', icon: 'group' },
                { id: View.SALES, label: 'Pedidos', icon: 'shopping_cart' },
            ]
        },
        {
            id: 'relatorios',
            title: 'Relatórios',
            items: [
                { id: View.REPORTS, label: 'Dashboard', icon: 'bar_chart' },
                { id: View.EXPORTS, label: 'Exportar', icon: 'ios_share' },
            ]
        },
    ];

    return (
        <>
            {/* Overlay para mobile */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={onToggle}
                />
            )}

            {/* Sidebar */}
            <aside className={`
        fixed top-0 left-0 h-full bg-[#0f1419] text-white z-50
        transition-transform duration-300 ease-in-out
        w-64 lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
                {/* Header do Sidebar */}
                <div className="flex items-center justify-between p-4 border-b border-white/10">
                    <div className="flex items-center gap-3">
                        <div className="size-10 rounded-xl bg-gradient-to-br from-[#1fad96] to-[#0f6b8a] flex items-center justify-center">
                            <span className="material-symbols-outlined text-white">auto_awesome</span>
                        </div>
                        <div>
                            <h1 className="font-bold text-lg leading-tight">Fashion360</h1>
                            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Plataforma</p>
                        </div>
                    </div>
                    <button
                        onClick={onToggle}
                        className="lg:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
                    >
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                {/* Menu */}
                <nav className="flex-1 overflow-y-auto py-4">
                    {menuSections.map((section) => (
                        <div key={section.id} className="mb-2">
                            {section.title && (
                                <button
                                    onClick={() => toggleSection(section.id)}
                                    className="w-full flex items-center justify-between px-4 py-2 text-[10px] uppercase tracking-widest text-gray-500 hover:text-gray-300 transition-colors"
                                >
                                    <span>{section.title}</span>
                                    <span className="material-symbols-outlined text-sm">
                                        {expandedSections.includes(section.id) ? 'expand_less' : 'expand_more'}
                                    </span>
                                </button>
                            )}

                            {(!section.title || expandedSections.includes(section.id)) && (
                                <div className="space-y-1 px-2">
                                    {section.items.map((item) => (
                                        <button
                                            key={item.id}
                                            onClick={() => {
                                                onChange(item.id);
                                                if (window.innerWidth < 1024) onToggle();
                                            }}
                                            className={`
                        w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
                        transition-all duration-200
                        ${currentView === item.id
                                                    ? 'bg-[#1fad96] text-white shadow-lg shadow-[#1fad96]/30'
                                                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                                }
                      `}
                                        >
                                            <span className="material-symbols-outlined text-xl">{item.icon}</span>
                                            <span className="text-sm font-medium">{item.label}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </nav>

                {/* Footer do Sidebar */}
                <div className="border-t border-white/10 p-4">
                    <button
                        onClick={() => onChange(View.SETTINGS)}
                        className={`
              w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
              transition-all duration-200
              ${currentView === View.SETTINGS
                                ? 'bg-white/10 text-white'
                                : 'text-gray-400 hover:bg-white/5 hover:text-white'
                            }
            `}
                    >
                        <span className="material-symbols-outlined text-xl">settings</span>
                        <span className="text-sm font-medium">Configurações</span>
                    </button>

                    <div className="flex items-center gap-3 mt-4 p-3 rounded-lg bg-white/5">
                        <div className="size-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                            U
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">Usuário</p>
                            <p className="text-[10px] text-gray-500 truncate">Administrador</p>
                        </div>
                        <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                            <span className="material-symbols-outlined text-gray-400 text-xl">logout</span>
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
};
