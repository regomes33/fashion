// Utilitários de formatação para o padrão brasileiro

// Formatar moeda (Real brasileiro)
export const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
};

// Formatar número com separadores brasileiros
export const formatNumber = (value: number, decimals: number = 2): string => {
    return new Intl.NumberFormat('pt-BR', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    }).format(value);
};

// Formatar porcentagem
export const formatPercent = (value: number, decimals: number = 1): string => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'percent',
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    }).format(value / 100);
};

// Formatar data brasileira
export const formatDate = (date: Date | string): string => {
    const d = typeof date === 'string' ? new Date(date) : date;
    return new Intl.DateTimeFormat('pt-BR').format(d);
};

// Formatar data e hora
export const formatDateTime = (date: Date | string): string => {
    const d = typeof date === 'string' ? new Date(date) : date;
    return new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(d);
};

// Formatar data relativa (ex: "há 2 dias")
export const formatRelativeDate = (date: Date | string): string => {
    const d = typeof date === 'string' ? new Date(date) : date;
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
        if (diffHours === 0) {
            const diffMins = Math.floor(diffMs / (1000 * 60));
            return diffMins <= 1 ? 'agora' : `há ${diffMins} minutos`;
        }
        return diffHours === 1 ? 'há 1 hora' : `há ${diffHours} horas`;
    }
    if (diffDays === 1) return 'ontem';
    if (diffDays < 7) return `há ${diffDays} dias`;
    if (diffDays < 30) return `há ${Math.floor(diffDays / 7)} semanas`;
    if (diffDays < 365) return `há ${Math.floor(diffDays / 30)} meses`;
    return `há ${Math.floor(diffDays / 365)} anos`;
};

// Formatar CPF
export const formatCPF = (cpf: string): string => {
    const cleaned = cpf.replace(/\D/g, '');
    return cleaned.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
};

// Formatar CNPJ
export const formatCNPJ = (cnpj: string): string => {
    const cleaned = cnpj.replace(/\D/g, '');
    return cleaned.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
};

// Formatar telefone
export const formatPhone = (phone: string): string => {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 11) {
        return cleaned.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
    return cleaned.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
};

// Formatar CEP
export const formatCEP = (cep: string): string => {
    const cleaned = cep.replace(/\D/g, '');
    return cleaned.replace(/(\d{5})(\d{3})/, '$1-$2');
};

// Formatar SKU
export const formatSKU = (sku: string): string => {
    return sku.toUpperCase().replace(/[^A-Z0-9-]/g, '');
};

// Formatar tamanho de arquivo
export const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// Capitalizar primeira letra
export const capitalize = (str: string): string => {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

// Capitalizar todas as palavras
export const capitalizeWords = (str: string): string => {
    return str.split(' ').map(word => capitalize(word)).join(' ');
};

// Truncar texto
export const truncate = (str: string, length: number, suffix: string = '...'): string => {
    if (str.length <= length) return str;
    return str.substring(0, length - suffix.length) + suffix;
};

// Gerar código único
export const generateCode = (prefix: string = ''): string => {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return prefix ? `${prefix}-${timestamp}${random}` : `${timestamp}${random}`;
};

// Validar email
export const isValidEmail = (email: string): boolean => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

// Validar CNPJ
export const isValidCNPJ = (cnpj: string): boolean => {
    const cleaned = cnpj.replace(/\D/g, '');
    if (cleaned.length !== 14) return false;
    // Verificação básica de dígitos repetidos
    if (/^(.)\1+$/.test(cleaned)) return false;
    return true; // Implementar validação completa se necessário
};

// Labels traduzidos
export const statusLabels: Record<string, string> = {
    'DRAFT': 'Rascunho',
    'APPROVED': 'Aprovado',
    'IN_PRODUCTION': 'Em Produção',
    'COMPLETED': 'Concluído',
    'CANCELLED': 'Cancelado',
    'PLANNING': 'Planejamento',
    'DEVELOPMENT': 'Desenvolvimento',
    'QUOTE': 'Orçamento',
    'CONFIRMED': 'Confirmado',
    'SHIPPED': 'Enviado',
    'DELIVERED': 'Entregue',
    'BACKLOG': 'Aguardando',
    'CUTTING': 'Corte',
    'SEWING': 'Costura',
    'FINISHING': 'Acabamento',
    'LOW': 'Baixa',
    'MED': 'Média',
    'HIGH': 'Alta'
};

export const categoryLabels: Record<string, string> = {
    'TOPS': 'Blusas',
    'BOTTOMS': 'Calças',
    'DRESSES': 'Vestidos',
    'OUTERWEAR': 'Casacos',
    'ACCESSORIES': 'Acessórios'
};

export const seasonLabels: Record<string, string> = {
    'SS': 'Primavera/Verão',
    'FW': 'Outono/Inverno',
    'RESORT': 'Resort',
    'CRUISE': 'Cruise'
};

export const roleLabels: Record<string, string> = {
    'ADMIN': 'Administrador',
    'STYLE': 'Estilo/Criação',
    'ENGINEERING': 'Engenharia',
    'PRODUCTION': 'Produção',
    'FINANCIAL': 'Financeiro',
    'COMMERCIAL': 'Comercial'
};
