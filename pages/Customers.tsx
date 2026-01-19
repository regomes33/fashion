import React from 'react';
import { Customer } from '../types';

export const Customers: React.FC = () => {
    const customers: Customer[] = [
        {
            id: '1',
            name: 'Maria Silva',
            email: 'maria.silva@email.com',
            phone: '(11) 98765-4321',
            company: 'Boutique Elegance',
            cnpj: '12.345.678/0001-90',
            address: { street: 'Rua Oscar Freire', number: '123', neighborhood: 'Jardins', city: 'São Paulo', state: 'SP', zipCode: '01426-001' },
            createdAt: new Date('2024-01-15')
        },
        {
            id: '2',
            name: 'João Santos',
            email: 'joao.santos@modas.com',
            phone: '(21) 99876-5432',
            company: 'JS Modas LTDA',
            cnpj: '98.765.432/0001-10',
            address: { street: 'Av. Atlântica', number: '456', neighborhood: 'Copacabana', city: 'Rio de Janeiro', state: 'RJ', zipCode: '22021-001' },
            createdAt: new Date('2024-02-20')
        },
        {
            id: '3',
            name: 'Ana Costa',
            email: 'ana.costa@fashion.com.br',
            phone: '(31) 97654-3210',
            company: 'Fashion Store BH',
            cnpj: '45.678.901/0001-23',
            address: { street: 'Rua da Bahia', number: '789', neighborhood: 'Centro', city: 'Belo Horizonte', state: 'MG', zipCode: '30160-011' },
            createdAt: new Date('2024-03-10')
        },
        {
            id: '4',
            name: 'Pedro Oliveira',
            email: 'pedro@atacadosp.com',
            phone: '(11) 96543-2109',
            company: 'Atacado SP Fashion',
            cnpj: '67.890.123/0001-45',
            address: { street: 'Rua José Paulino', number: '1000', neighborhood: 'Bom Retiro', city: 'São Paulo', state: 'SP', zipCode: '01120-000' },
            createdAt: new Date('2024-04-05')
        },
        {
            id: '5',
            name: 'Carla Mendes',
            email: 'carla.mendes@gmail.com',
            phone: '(41) 95432-1098',
            address: { street: 'Rua XV de Novembro', number: '200', neighborhood: 'Centro', city: 'Curitiba', state: 'PR', zipCode: '80020-310' },
            createdAt: new Date('2024-05-12')
        }
    ];

    return (
        <div className="flex-1 pb-24 lg:pb-8 bg-[#fafaf9] text-[#0f1a18]">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-[#fafaf9]/80 backdrop-blur-md border-b border-gray-100 p-4 lg:px-8">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="font-display text-2xl font-bold">Clientes</h1>
                        <p className="text-sm text-gray-500 mt-1">{customers.length} clientes cadastrados</p>
                    </div>
                    <button className="flex items-center gap-2 bg-[#1fad96] hover:bg-[#18957f] text-white px-4 py-2.5 rounded-xl font-bold transition-colors shadow-lg shadow-[#1fad96]/30">
                        <span className="material-symbols-outlined">person_add</span>
                        <span className="hidden sm:inline">Novo Cliente</span>
                    </button>
                </div>

                {/* Busca */}
                <div className="flex gap-3">
                    <div className="flex-1 relative">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                        <input
                            type="text"
                            placeholder="Buscar por nome, empresa, email..."
                            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#1fad96]"
                        />
                    </div>
                </div>
            </div>

            {/* Lista de Clientes */}
            <div className="p-4 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {customers.map((customer) => (
                        <div
                            key={customer.id}
                            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                        >
                            <div className="flex items-start gap-4">
                                <div className="size-14 rounded-full bg-gradient-to-br from-[#1fad96] to-[#0f6b8a] flex items-center justify-center text-white text-xl font-bold shrink-0">
                                    {customer.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-bold text-lg truncate">{customer.name}</h3>
                                    {customer.company && (
                                        <p className="text-sm text-[#1fad96] font-medium truncate">{customer.company}</p>
                                    )}
                                </div>
                                <button className="p-2 hover:bg-gray-100 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="material-symbols-outlined text-gray-400">more_vert</span>
                                </button>
                            </div>

                            <div className="mt-4 space-y-2">
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <span className="material-symbols-outlined text-gray-400 text-lg">mail</span>
                                    <span className="truncate">{customer.email}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <span className="material-symbols-outlined text-gray-400 text-lg">phone</span>
                                    <span>{customer.phone}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <span className="material-symbols-outlined text-gray-400 text-lg">location_on</span>
                                    <span className="truncate">{customer.address.city}, {customer.address.state}</span>
                                </div>
                            </div>

                            {customer.cnpj && (
                                <div className="mt-4 pt-4 border-t border-gray-100">
                                    <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">CNPJ</p>
                                    <p className="text-sm font-mono text-gray-600">{customer.cnpj}</p>
                                </div>
                            )}

                            <div className="mt-4 flex gap-2">
                                <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-[#1fad96]/10 text-[#1fad96] rounded-lg font-medium text-sm hover:bg-[#1fad96]/20 transition-colors">
                                    <span className="material-symbols-outlined text-lg">shopping_cart</span>
                                    <span>Novo Pedido</span>
                                </button>
                                <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
                                    <span className="material-symbols-outlined">edit</span>
                                </button>
                            </div>
                        </div>
                    ))}

                    {/* Card Adicionar */}
                    <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center p-8 cursor-pointer hover:border-[#1fad96] hover:bg-[#1fad96]/5 transition-all duration-300 min-h-[280px]">
                        <div className="size-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                            <span className="material-symbols-outlined text-3xl text-gray-400">person_add</span>
                        </div>
                        <h3 className="font-bold text-lg text-gray-600 mb-1">Novo Cliente</h3>
                        <p className="text-sm text-gray-400 text-center">Clique para cadastrar um novo cliente</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
