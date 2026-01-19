// Enumeração das Views/Páginas do sistema
export enum View {
  HOME = 'HOME',
  PRODUCTION = 'PRODUCTION',
  DESIGN = 'DESIGN',
  COSTING = 'COSTING',
  ORDERS = 'ORDERS',
  EXPORTS = 'EXPORTS',
  // Novos módulos
  COLLECTIONS = 'COLLECTIONS',
  PRODUCTS = 'PRODUCTS',
  TECH_SHEET = 'TECH_SHEET',
  INVENTORY = 'INVENTORY',
  CUSTOMERS = 'CUSTOMERS',
  SALES = 'SALES',
  REPORTS = 'REPORTS',
  SETTINGS = 'SETTINGS',
  LOGIN = 'LOGIN',
  PATTERNS = 'PATTERNS',
  // Módulos de Criação Avançados
  AI_STUDIO = 'AI_STUDIO',
  STUDIO_3D = 'STUDIO_3D',
  TECH_DRAWING = 'TECH_DRAWING'
}

// Item do Kanban de produção
export interface KanbanItem {
  id: string;
  title: string;
  qty: number;
  priority: 'LOW' | 'MED' | 'HIGH';
  image: string;
  status: 'BACKLOG' | 'CUTTING' | 'SEWING' | 'FINISHING';
  progress?: number;
  issue?: string;
}

// Item de custo
export interface CostItem {
  id: string;
  name: string;
  cost: number;
  quantity: number;
  unit: string;
  type: 'FABRIC' | 'LABOR' | 'TRIMS' | 'OTHER';
}

// Etapa do timeline de pedido
export interface OrderTimelineStep {
  label: string;
  date: string;
  completed: boolean;
  active?: boolean;
  icon: string;
}

// Componente da Ficha Técnica
export interface TechPackComponent {
  id: string;
  name: string;
  desc: string;
  icon: string;
  color: string;
  active: boolean;
}

// Coleção
export interface Collection {
  id: string;
  name: string;
  season: 'SS' | 'FW' | 'RESORT' | 'CRUISE'; // Spring/Summer, Fall/Winter
  year: number;
  status: 'PLANNING' | 'DEVELOPMENT' | 'PRODUCTION' | 'COMPLETED';
  progress: number;
  productCount: number;
  createdAt: Date;
  image?: string;
}

// Produto
export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  collectionId: string;
  category: 'TOPS' | 'BOTTOMS' | 'DRESSES' | 'OUTERWEAR' | 'ACCESSORIES';
  status: 'DRAFT' | 'APPROVED' | 'IN_PRODUCTION' | 'COMPLETED';
  cost: number;
  price: number;
  margin: number;
  images: string[];
  createdAt: Date;
}

// Ficha Técnica
export interface TechSheet {
  id: string;
  productId: string;
  version: number;
  fabrics: FabricItem[];
  trims: TrimItem[];
  sizeGrid: SizeGridItem[];
  consumption: number; // metros de tecido
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

// Item de Tecido
export interface FabricItem {
  id: string;
  name: string;
  supplier: string;
  composition: string;
  width: number; // cm
  pricePerMeter: number;
  color: string;
  consumption: number; // metros por peça
}

// Item de Aviamento
export interface TrimItem {
  id: string;
  name: string;
  supplier: string;
  unit: string;
  pricePerUnit: number;
  quantity: number;
}

// Grade de Tamanhos
export interface SizeGridItem {
  size: string;
  quantity: number;
}

// Ordem de Produção
export interface ProductionOrder {
  id: string;
  code: string;
  productId: string;
  productName: string;
  collectionId: string;
  status: 'PLANNED' | 'CUTTING' | 'SEWING' | 'FINISHING' | 'COMPLETED';
  priority: 'LOW' | 'MED' | 'HIGH';
  quantity: number;
  completedQty: number;
  startDate: Date;
  dueDate: Date;
  contractor?: string; // facção
  notes?: string;
}

// Estoque
export interface InventoryItem {
  id: string;
  name: string;
  type: 'FABRIC' | 'TRIM' | 'FINISHED';
  sku: string;
  quantity: number;
  unit: string;
  minQuantity: number;
  location: string;
  lastMovement: Date;
}

// Movimentação de Estoque
export interface StockMovement {
  id: string;
  itemId: string;
  type: 'IN' | 'OUT';
  quantity: number;
  reason: string;
  orderId?: string;
  createdAt: Date;
  createdBy: string;
}

// Cliente
export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  cnpj?: string;
  address: Address;
  createdAt: Date;
}

// Endereço
export interface Address {
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
}

// Pedido de Venda
export interface SalesOrder {
  id: string;
  code: string;
  customerId: string;
  customerName: string;
  status: 'QUOTE' | 'CONFIRMED' | 'IN_PRODUCTION' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  items: SalesOrderItem[];
  subtotal: number;
  discount: number;
  total: number;
  createdAt: Date;
  deliveryDate?: Date;
  notes?: string;
}

// Item do Pedido
export interface SalesOrderItem {
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

// Usuário
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'STYLE' | 'ENGINEERING' | 'PRODUCTION' | 'FINANCIAL' | 'COMMERCIAL';
  avatar?: string;
  active: boolean;
  createdAt: Date;
}

// Dashboard Stats
export interface DashboardStats {
  activeProduction: number;
  pendingOrders: number;
  totalRevenue: number;
  averageMargin: number;
  lowStockItems: number;
  collectionsInProgress: number;
}

// Item do Menu Sidebar
export interface MenuItem {
  id: View;
  label: string;
  icon: string;
  badge?: number;
  children?: MenuItem[];
}
