// Serviço de API - Preparação para integração com backend
// Este arquivo contém funções mockadas que serão substituídas por chamadas reais ao backend

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// Tipos de resposta da API
interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

// Simulador de delay para testes
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// ==================== AUTENTICAÇÃO ====================

export const authService = {
    async login(email: string, password: string): Promise<ApiResponse<{ token: string; user: any }>> {
        await delay(800);
        // Mock de login
        if (email === 'admin@fashion360.com' && password === '123456') {
            return {
                success: true,
                data: {
                    token: 'mock-jwt-token-' + Date.now(),
                    user: {
                        id: '1',
                        name: 'Administrador',
                        email: email,
                        role: 'ADMIN'
                    }
                }
            };
        }
        return { success: false, error: 'Credenciais inválidas' };
    },

    async logout(): Promise<void> {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
    },

    getToken(): string | null {
        return localStorage.getItem('auth_token');
    },

    isAuthenticated(): boolean {
        return !!this.getToken();
    }
};

// ==================== COLEÇÕES ====================

export const collectionsService = {
    async getAll(): Promise<ApiResponse<any[]>> {
        await delay(500);
        return {
            success: true,
            data: [
                { id: '1', name: 'Aura Outono/Inverno', season: 'FW', year: 2024, status: 'DEVELOPMENT', progress: 75 },
                { id: '2', name: 'Essência Verão', season: 'SS', year: 2025, status: 'PLANNING', progress: 20 },
            ]
        };
    },

    async getById(id: string): Promise<ApiResponse<any>> {
        await delay(300);
        return { success: true, data: { id, name: 'Coleção Mock' } };
    },

    async create(data: any): Promise<ApiResponse<any>> {
        await delay(600);
        return { success: true, data: { ...data, id: 'new-' + Date.now() }, message: 'Coleção criada com sucesso!' };
    },

    async update(id: string, data: any): Promise<ApiResponse<any>> {
        await delay(400);
        return { success: true, data: { ...data, id }, message: 'Coleção atualizada!' };
    },

    async delete(id: string): Promise<ApiResponse<void>> {
        await delay(300);
        return { success: true, message: 'Coleção excluída!' };
    }
};

// ==================== PRODUTOS ====================

export const productsService = {
    async getAll(filters?: { collectionId?: string; category?: string; status?: string }): Promise<ApiResponse<any[]>> {
        await delay(500);
        return { success: true, data: [] };
    },

    async getById(id: string): Promise<ApiResponse<any>> {
        await delay(300);
        return { success: true, data: { id } };
    },

    async create(data: any): Promise<ApiResponse<any>> {
        await delay(600);
        return { success: true, data: { ...data, id: 'prod-' + Date.now() } };
    },

    async update(id: string, data: any): Promise<ApiResponse<any>> {
        await delay(400);
        return { success: true, data: { ...data, id } };
    },

    async delete(id: string): Promise<ApiResponse<void>> {
        await delay(300);
        return { success: true };
    },

    async duplicate(id: string): Promise<ApiResponse<any>> {
        await delay(500);
        return { success: true, data: { id: 'dup-' + Date.now() }, message: 'Produto duplicado!' };
    }
};

// ==================== FICHA TÉCNICA ====================

export const techSheetService = {
    async getByProductId(productId: string): Promise<ApiResponse<any>> {
        await delay(400);
        return { success: true, data: { productId, version: 1 } };
    },

    async save(data: any): Promise<ApiResponse<any>> {
        await delay(600);
        return { success: true, data, message: 'Ficha técnica salva!' };
    },

    async calculateConsumption(data: any): Promise<ApiResponse<{ consumption: number; efficiency: number }>> {
        await delay(300);
        return { success: true, data: { consumption: 1.85, efficiency: 88.4 } };
    }
};

// ==================== PRODUÇÃO ====================

export const productionService = {
    async getOrders(filters?: { status?: string; collectionId?: string }): Promise<ApiResponse<any[]>> {
        await delay(500);
        return { success: true, data: [] };
    },

    async createOrder(data: any): Promise<ApiResponse<any>> {
        await delay(600);
        return { success: true, data: { ...data, id: 'op-' + Date.now() }, message: 'OP criada!' };
    },

    async updateOrderStatus(id: string, status: string): Promise<ApiResponse<any>> {
        await delay(300);
        return { success: true, message: 'Status atualizado!' };
    },

    async getKanbanBoard(): Promise<ApiResponse<any>> {
        await delay(400);
        return { success: true, data: { columns: [] } };
    }
};

// ==================== ESTOQUE ====================

export const inventoryService = {
    async getAll(type?: 'FABRIC' | 'TRIM' | 'FINISHED'): Promise<ApiResponse<any[]>> {
        await delay(500);
        return { success: true, data: [] };
    },

    async addMovement(data: { itemId: string; type: 'IN' | 'OUT'; quantity: number; reason: string }): Promise<ApiResponse<any>> {
        await delay(400);
        return { success: true, message: 'Movimentação registrada!' };
    },

    async getLowStock(): Promise<ApiResponse<any[]>> {
        await delay(300);
        return { success: true, data: [] };
    }
};

// ==================== CLIENTES ====================

export const customersService = {
    async getAll(): Promise<ApiResponse<any[]>> {
        await delay(500);
        return { success: true, data: [] };
    },

    async create(data: any): Promise<ApiResponse<any>> {
        await delay(600);
        return { success: true, data: { ...data, id: 'cli-' + Date.now() } };
    },

    async update(id: string, data: any): Promise<ApiResponse<any>> {
        await delay(400);
        return { success: true, data: { ...data, id } };
    },

    async searchByCnpj(cnpj: string): Promise<ApiResponse<any>> {
        await delay(800);
        // Integração futura com ReceitaWS
        return { success: false, error: 'Serviço não disponível' };
    }
};

// ==================== PEDIDOS ====================

export const salesService = {
    async getAll(filters?: { status?: string; customerId?: string }): Promise<ApiResponse<any[]>> {
        await delay(500);
        return { success: true, data: [] };
    },

    async create(data: any): Promise<ApiResponse<any>> {
        await delay(600);
        return { success: true, data: { ...data, id: 'pv-' + Date.now(), code: 'PV-' + Date.now() } };
    },

    async updateStatus(id: string, status: string): Promise<ApiResponse<any>> {
        await delay(300);
        return { success: true, message: 'Status atualizado!' };
    }
};

// ==================== RELATÓRIOS ====================

export const reportsService = {
    async getDashboardStats(): Promise<ApiResponse<any>> {
        await delay(600);
        return {
            success: true,
            data: {
                totalRevenue: 48135,
                monthlyGrowth: 12.5,
                totalOrders: 156,
                avgTicket: 308.56,
                productionEfficiency: 88.4
            }
        };
    },

    async getRevenueByPeriod(startDate: Date, endDate: Date): Promise<ApiResponse<any[]>> {
        await delay(500);
        return { success: true, data: [] };
    },

    async getTopProducts(limit: number = 10): Promise<ApiResponse<any[]>> {
        await delay(400);
        return { success: true, data: [] };
    }
};

export default {
    auth: authService,
    collections: collectionsService,
    products: productsService,
    techSheet: techSheetService,
    production: productionService,
    inventory: inventoryService,
    customers: customersService,
    sales: salesService,
    reports: reportsService
};
