import React from 'react';
import { SalesOrder } from '../types';

export const Sales: React.FC = () => {
    const orders: SalesOrder[] = [
        {
            id: '1',
            code: 'PV-2024-0001',
            customerId: '1',
            customerName: 'Boutique Elegance',
            status: 'DELIVERED',
            items: [],
            subtotal: 4500,
            discount: 225,
            total: 4275,
            createdAt: new Date('2024-06-01'),
            deliveryDate: new Date('2024-06-15')
        },
        {
            id: '2',
            code: 'PV-2024-0002',
            customerId: '2',
            customerName: 'JS Modas LTDA',
            status: 'IN_PRODUCTION',
            items: [],
            subtotal: 12800,
            discount: 640,
            total: 12160,
            createdAt: new Date('2024-06-10'),
            deliveryDate: new Date('2024-07-01')
        },
        {
            id: '3',
            code: 'PV-2024-0003',
            customerId: '3',
            customerName: 'Fashion Store BH',
            status: 'CONFIRMED',
            items: [],
            subtotal: 8500,
            discount: 0,
            total: 8500,
            createdAt: new Date('2024-06-18'),
            deliveryDate: new Date('2024-07-10')
        },
        {
            id: '4',
            code: 'PV-2024-0004',
            customerId: '4',
            customerName: 'Atacado SP Fashion',
            status: 'QUOTE',
            items: [],
            subtotal: 25000,
            discount: 2500,
            total: 22500,
            createdAt: new Date('2024-06-20')
        },
        {
            id: '5',
            code: 'PV-2024-0005',
            customerId: '5',
            customerName: 'Carla Mendes',
            status: 'SHIPPED',
            items: [],
            subtotal: 1200,
            discount: 0,
            total: 1200,
            createdAt: new Date('2024-06-22'),
            deliveryDate: new Date('2024-06-25')
        }
    ];

    const statusLabels: Record<string, { label: string; color: string; icon: string }> = {
        'QUOTE': { label: 'Orçamento', color: 'bg-gray-500/20 text-gray-600', icon: 'description' },
        'CONFIRMED': { label: 'Confirmado', color: 'bg-blue-500/20 text-blue-600', icon: 'check_circle' },
        'IN_PRODUCTION': { label: 'Em Produção', color: 'bg-purple-500/20 text-purple-600', icon: 'precision_manufacturing' },
        'SHIPPED': { label: 'Enviado', color: 'bg-orange-500/20 text-orange-600', icon: 'local_shipping' },
        'DELIVERED': { label: 'Entregue', color: 'bg-green-500/20 text-green-600', icon: 'done_all' },
        'CANCELLED': { label: 'Cancelado', color: 'bg-red-500/20 text-red-600', icon: 'cancel' }
    };

    const totalRevenue = orders.filter(o => o.status !== 'CANCELLED' && o.status !== 'QUOTE').reduce((acc, o) => acc + o.total, 0);
    const pendingOrders = orders.filter(o => ['QUOTE', 'CONFIRMED'].includes(o.status)).length;
    const inProductionOrders = orders.filter(o => o.status === 'IN_PRODUCTION').length;

    return (
        <div className="flex-1 pb-24 lg:pb-8 bg-[#fafaf9] text-[#0f1a18]">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-[#fafaf9]/80 backdrop-blur-md border-b border-gray-100 p-4 lg:px-8">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="font-display text-2xl font-bold">Pedidos de Venda</h1>
                        <p className="text-sm text-gray-500 mt-1">{orders.length} pedidos</p>
                    </div>
                    <button className="flex items-center gap-2 bg-[#1fad96] hover:bg-[#18957f] text-white px-4 py-2.5 rounded-xl font-bold transition-colors shadow-lg shadow-[#1fad96]/30">
                        <span className="material-symbols-outlined">add</span>
                        <span className="hidden sm:inline">Novo Pedido</span>
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3">
                    <div className="bg-white rounded-xl p-4 border border-gray-100">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="material-symbols-outlined text-[#1fad96]">payments</span>
                            <span className="text-[10px] uppercase font-bold text-gray-400">Faturamento</span>
                        </div>
                        <span className="text-xl font-bold text-[#1fad96]">R$ {(totalRevenue / 1000).toFixed(1)}k</span>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-gray-100">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="material-symbols-outlined text-blue-500">pending</span>
                            <span className="text-[10px] uppercase font-bold text-gray-400">Pendentes</span>
                        </div>
                        <span className="text-xl font-bold">{pendingOrders}</span>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-gray-100">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="material-symbols-outlined text-purple-500">precision_manufacturing</span>
                            <span className="text-[10px] uppercase font-bold text-gray-400">Produção</span>
                        </div>
                        <span className="text-xl font-bold">{inProductionOrders}</span>
                    </div>
                </div>
            </div>

            {/* Filtros */}
            <div className="px-4 lg:px-8 pt-4">
                <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-4">
                    <button className="flex items-center gap-2 px-4 py-2 bg-[#1fad96] text-white rounded-lg text-sm font-medium shrink-0">
                        <span>Todos</span>
                        <span className="bg-white/20 px-1.5 py-0.5 rounded text-xs">{orders.length}</span>
                    </button>
                    {Object.entries(statusLabels).map(([key, value]) => (
                        <button
                            key={key}
                            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:border-[#1fad96] shrink-0"
                        >
                            <span className="material-symbols-outlined text-lg">{value.icon}</span>
                            <span>{value.label}</span>
                        </button>
                    ))}
                </div>

                {/* Lista de Pedidos */}
                <div className="space-y-3">
                    {orders.map((order) => {
                        const status = statusLabels[order.status];

                        return (
                            <div
                                key={order.id}
                                className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-lg transition-all cursor-pointer"
                            >
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                        <span className={`size-10 rounded-xl ${status.color} flex items-center justify-center`}>
                                            <span className="material-symbols-outlined">{status.icon}</span>
                                        </span>
                                        <div>
                                            <h3 className="font-bold text-base">{order.code}</h3>
                                            <p className="text-sm text-gray-500">{order.customerName}</p>
                                        </div>
                                    </div>
                                    <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded ${status.color}`}>
                                        {status.label}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                    <div className="flex items-center gap-4">
                                        <div>
                                            <p className="text-[10px] uppercase font-bold text-gray-400">Data</p>
                                            <p className="text-sm font-medium">{order.createdAt.toLocaleDateString('pt-BR')}</p>
                                        </div>
                                        {order.deliveryDate && (
                                            <div>
                                                <p className="text-[10px] uppercase font-bold text-gray-400">Entrega</p>
                                                <p className="text-sm font-medium">{order.deliveryDate.toLocaleDateString('pt-BR')}</p>
                                            </div>
                                        )}
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] uppercase font-bold text-gray-400">Total</p>
                                        <p className="text-lg font-bold text-[#1fad96]">
                                            R$ {order.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                        </p>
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
