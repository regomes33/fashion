import React from 'react';

export const Reports: React.FC = () => {
    const stats = {
        totalRevenue: 48135,
        monthlyGrowth: 12.5,
        totalOrders: 156,
        avgTicket: 308.56,
        productionEfficiency: 88.4,
        inventoryTurnover: 4.2,
        topProducts: [
            { name: 'Blusa Seda Fluida', sold: 245, revenue: 46460.50 },
            { name: 'Vestido Midi Floral', sold: 189, revenue: 56680.10 },
            { name: 'Calça Linho Premium', sold: 167, revenue: 38392.30 },
            { name: 'Jaqueta Tech Shell', sold: 89, revenue: 40931.10 },
            { name: 'Trench Coat Clássico', sold: 54, revenue: 32394.60 }
        ],
        revenueByMonth: [
            { month: 'Jan', value: 32000 },
            { month: 'Fev', value: 28500 },
            { month: 'Mar', value: 35200 },
            { month: 'Abr', value: 41800 },
            { month: 'Mai', value: 38600 },
            { month: 'Jun', value: 48135 }
        ],
        costBreakdown: [
            { category: 'Tecidos', value: 55, color: '#1d9ec9' },
            { category: 'Mão de Obra', value: 25, color: '#8b5cf6' },
            { category: 'Aviamentos', value: 15, color: '#2E8B57' },
            { category: 'Outros', value: 5, color: '#64748b' }
        ]
    };

    const maxRevenue = Math.max(...stats.revenueByMonth.map(m => m.value));

    return (
        <div className="flex-1 pb-24 lg:pb-8 bg-[#fafaf9] text-[#0f1a18]">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-[#fafaf9]/80 backdrop-blur-md border-b border-gray-100 p-4 lg:px-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="font-display text-2xl font-bold">Dashboard</h1>
                        <p className="text-sm text-gray-500 mt-1">Visão geral do negócio</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl font-medium hover:border-[#1fad96] transition-colors">
                            <span className="material-symbols-outlined text-lg">date_range</span>
                            <span className="hidden sm:inline">Últimos 30 dias</span>
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl font-medium hover:border-[#1fad96] transition-colors">
                            <span className="material-symbols-outlined text-lg">download</span>
                            <span className="hidden sm:inline">Exportar</span>
                        </button>
                    </div>
                </div>
            </div>

            <div className="p-4 lg:px-8 space-y-6">
                {/* KPIs */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-3">
                            <span className="material-symbols-outlined text-[#1fad96] text-2xl">payments</span>
                            <span className="text-xs font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded">
                                +{stats.monthlyGrowth}%
                            </span>
                        </div>
                        <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Faturamento</p>
                        <p className="text-2xl font-bold">R$ {(stats.totalRevenue / 1000).toFixed(1)}k</p>
                    </div>

                    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-3">
                            <span className="material-symbols-outlined text-blue-500 text-2xl">shopping_cart</span>
                        </div>
                        <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Total Pedidos</p>
                        <p className="text-2xl font-bold">{stats.totalOrders}</p>
                    </div>

                    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-3">
                            <span className="material-symbols-outlined text-purple-500 text-2xl">receipt_long</span>
                        </div>
                        <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Ticket Médio</p>
                        <p className="text-2xl font-bold">R$ {stats.avgTicket.toFixed(0)}</p>
                    </div>

                    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-3">
                            <span className="material-symbols-outlined text-orange-500 text-2xl">precision_manufacturing</span>
                        </div>
                        <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Eficiência Produção</p>
                        <p className="text-2xl font-bold">{stats.productionEfficiency}%</p>
                    </div>
                </div>

                {/* Gráficos */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Faturamento por Mês */}
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                        <h3 className="font-bold text-lg mb-6">Faturamento Mensal</h3>
                        <div className="flex items-end justify-between h-48 gap-2">
                            {stats.revenueByMonth.map((month) => (
                                <div key={month.month} className="flex-1 flex flex-col items-center gap-2">
                                    <div
                                        className="w-full bg-gradient-to-t from-[#1fad96] to-[#0f6b8a] rounded-t-lg transition-all hover:from-[#18957f] hover:to-[#0a5a75]"
                                        style={{ height: `${(month.value / maxRevenue) * 100}%` }}
                                    />
                                    <span className="text-[10px] font-bold text-gray-400">{month.month}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Composição de Custos */}
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                        <h3 className="font-bold text-lg mb-6">Composição de Custos</h3>
                        <div className="flex items-center justify-center mb-6">
                            <div className="relative size-40">
                                <svg viewBox="0 0 36 36" className="size-full">
                                    {/* Donut chart */}
                                    {(() => {
                                        let offset = 0;
                                        return stats.costBreakdown.map((item) => {
                                            const dashArray = `${item.value} ${100 - item.value}`;
                                            const dashOffset = 100 - offset + 25;
                                            offset += item.value;
                                            return (
                                                <circle
                                                    key={item.category}
                                                    cx="18"
                                                    cy="18"
                                                    r="15.915"
                                                    fill="transparent"
                                                    stroke={item.color}
                                                    strokeWidth="3"
                                                    strokeDasharray={dashArray}
                                                    strokeDashoffset={dashOffset}
                                                    className="transition-all duration-500"
                                                />
                                            );
                                        });
                                    })()}
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-2xl font-bold">100%</span>
                                    <span className="text-[10px] text-gray-400">Total</span>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            {stats.costBreakdown.map((item) => (
                                <div key={item.category} className="flex items-center gap-2">
                                    <div className="size-3 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span className="text-sm text-gray-600">{item.category}</span>
                                    <span className="text-sm font-bold ml-auto">{item.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Top Produtos */}
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-lg">Produtos Mais Vendidos</h3>
                        <button className="text-sm text-[#1fad96] font-medium hover:underline">Ver Todos</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="text-left text-[10px] uppercase font-bold text-gray-400 pb-3">Produto</th>
                                    <th className="text-right text-[10px] uppercase font-bold text-gray-400 pb-3">Vendidos</th>
                                    <th className="text-right text-[10px] uppercase font-bold text-gray-400 pb-3">Faturamento</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stats.topProducts.map((product, index) => (
                                    <tr key={product.name} className="border-b border-gray-50 last:border-0">
                                        <td className="py-3">
                                            <div className="flex items-center gap-3">
                                                <span className="size-8 rounded-lg bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-500">
                                                    {index + 1}
                                                </span>
                                                <span className="font-medium">{product.name}</span>
                                            </div>
                                        </td>
                                        <td className="py-3 text-right font-mono">{product.sold}</td>
                                        <td className="py-3 text-right font-bold text-[#1fad96]">
                                            R$ {product.revenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};
