// Serviço de Exportação - PDF e Excel
// Gera relatórios e fichas técnicas para download

export interface ExportOptions {
    filename?: string;
    title?: string;
    orientation?: 'portrait' | 'landscape';
    pageSize?: 'A4' | 'A3' | 'Letter';
}

export interface ExportResult {
    success: boolean;
    filename: string;
    blob: Blob;
    downloadUrl: string;
}

// ==================== EXPORTAÇÃO EXCEL ====================

export const excelExport = {
    // Gerar Excel a partir de dados tabulares
    async generate(
        data: Record<string, any>[],
        columns: { key: string; header: string; width?: number }[],
        options?: ExportOptions
    ): Promise<ExportResult> {
        // Criar conteúdo CSV (compatível com Excel)
        const headers = columns.map(c => c.header).join(',');
        const rows = data.map(row =>
            columns.map(col => {
                const value = row[col.key];
                // Escapar valores com vírgula ou aspas
                if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
                    return `"${value.replace(/"/g, '""')}"`;
                }
                return value ?? '';
            }).join(',')
        );

        const csvContent = [headers, ...rows].join('\n');
        const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8' });
        const filename = (options?.filename || 'export') + '.csv';

        return {
            success: true,
            filename,
            blob,
            downloadUrl: URL.createObjectURL(blob)
        };
    },

    // Exportar lista de produtos
    async exportProducts(products: any[]): Promise<ExportResult> {
        return this.generate(products, [
            { key: 'sku', header: 'SKU' },
            { key: 'name', header: 'Nome' },
            { key: 'category', header: 'Categoria' },
            { key: 'cost', header: 'Custo (R$)' },
            { key: 'price', header: 'Preço (R$)' },
            { key: 'margin', header: 'Margem (%)' },
            { key: 'status', header: 'Status' }
        ], { filename: 'produtos_' + new Date().toISOString().split('T')[0] });
    },

    // Exportar relatório de estoque
    async exportInventory(items: any[]): Promise<ExportResult> {
        return this.generate(items, [
            { key: 'sku', header: 'SKU' },
            { key: 'name', header: 'Item' },
            { key: 'type', header: 'Tipo' },
            { key: 'quantity', header: 'Quantidade' },
            { key: 'unit', header: 'Unidade' },
            { key: 'minQuantity', header: 'Mínimo' },
            { key: 'location', header: 'Localização' }
        ], { filename: 'estoque_' + new Date().toISOString().split('T')[0] });
    },

    // Exportar pedidos de venda
    async exportOrders(orders: any[]): Promise<ExportResult> {
        return this.generate(orders, [
            { key: 'code', header: 'Código' },
            { key: 'customerName', header: 'Cliente' },
            { key: 'status', header: 'Status' },
            { key: 'total', header: 'Total (R$)' },
            { key: 'createdAt', header: 'Data' }
        ], { filename: 'pedidos_' + new Date().toISOString().split('T')[0] });
    }
};

// ==================== EXPORTAÇÃO PDF ====================

export const pdfExport = {
    // Gerar PDF simples (relatório ou lista)
    async generateReport(
        title: string,
        content: string,
        options?: ExportOptions
    ): Promise<ExportResult> {
        // Criar HTML formatado
        const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${title}</title>
  <style>
    @page { size: ${options?.pageSize || 'A4'} ${options?.orientation || 'portrait'}; margin: 2cm; }
    body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #333; }
    h1 { color: #1fad96; border-bottom: 2px solid #1fad96; padding-bottom: 10px; }
    h2 { color: #0f6b8a; margin-top: 20px; }
    table { width: 100%; border-collapse: collapse; margin: 15px 0; }
    th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
    th { background: #1fad96; color: white; }
    tr:nth-child(even) { background: #f9f9f9; }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; }
    .logo { font-size: 24px; font-weight: bold; color: #1fad96; }
    .date { color: #666; font-size: 12px; }
    .footer { margin-top: 30px; padding-top: 15px; border-top: 1px solid #ddd; font-size: 11px; color: #666; text-align: center; }
  </style>
</head>
<body>
  <div class="header">
    <div class="logo">Fashion360</div>
    <div class="date">${new Date().toLocaleDateString('pt-BR')}</div>
  </div>
  <h1>${title}</h1>
  ${content}
  <div class="footer">
    Fashion360 Platform - Relatório gerado automaticamente
  </div>
</body>
</html>`;

        const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
        const filename = (options?.filename || 'relatorio') + '.html';

        return {
            success: true,
            filename,
            blob,
            downloadUrl: URL.createObjectURL(blob)
        };
    },

    // Gerar Ficha Técnica PDF
    async generateTechSheet(product: any, techSheet: any): Promise<ExportResult> {
        const fabricsHtml = techSheet.fabrics?.map((f: any) => `
      <tr>
        <td>${f.name}</td>
        <td>${f.supplier}</td>
        <td>${f.composition}</td>
        <td>${f.consumption}m</td>
        <td>R$ ${f.pricePerMeter?.toFixed(2)}</td>
      </tr>
    `).join('') || '';

        const trimsHtml = techSheet.trims?.map((t: any) => `
      <tr>
        <td>${t.name}</td>
        <td>${t.supplier}</td>
        <td>${t.quantity} ${t.unit}</td>
        <td>R$ ${t.pricePerUnit?.toFixed(2)}</td>
      </tr>
    `).join('') || '';

        const content = `
    <h2>Informações do Produto</h2>
    <table>
      <tr><th>SKU</th><td>${product.sku}</td><th>Nome</th><td>${product.name}</td></tr>
      <tr><th>Categoria</th><td>${product.category}</td><th>Status</th><td>${product.status}</td></tr>
      <tr><th>Custo</th><td>R$ ${product.cost?.toFixed(2)}</td><th>Preço</th><td>R$ ${product.price?.toFixed(2)}</td></tr>
    </table>

    <h2>Tecidos</h2>
    <table>
      <tr><th>Material</th><th>Fornecedor</th><th>Composição</th><th>Consumo</th><th>Preço/m</th></tr>
      ${fabricsHtml || '<tr><td colspan="5">Nenhum tecido cadastrado</td></tr>'}
    </table>

    <h2>Aviamentos</h2>
    <table>
      <tr><th>Item</th><th>Fornecedor</th><th>Quantidade</th><th>Preço/un</th></tr>
      ${trimsHtml || '<tr><td colspan="4">Nenhum aviamento cadastrado</td></tr>'}
    </table>

    <h2>Encaixe e Aproveitamento</h2>
    <table>
      <tr><th>Consumo Total</th><td>${techSheet.consumption || '-'}m</td></tr>
      <tr><th>Eficiência</th><td>${techSheet.efficiency || '-'}%</td></tr>
      <tr><th>Desperdício</th><td>${techSheet.waste || '-'}%</td></tr>
    </table>
    `;

        return this.generateReport(
            `Ficha Técnica - ${product.name}`,
            content,
            { filename: `ficha_tecnica_${product.sku}`, orientation: 'portrait' }
        );
    },

    // Gerar Ordem de Produção PDF
    async generateProductionOrder(order: any): Promise<ExportResult> {
        const content = `
    <h2>Ordem de Produção: ${order.code}</h2>
    <table>
      <tr><th>Produto</th><td>${order.productName}</td></tr>
      <tr><th>Quantidade</th><td>${order.quantity} unidades</td></tr>
      <tr><th>Status</th><td>${order.status}</td></tr>
      <tr><th>Prioridade</th><td>${order.priority}</td></tr>
      <tr><th>Início</th><td>${new Date(order.startDate).toLocaleDateString('pt-BR')}</td></tr>
      <tr><th>Previsão</th><td>${new Date(order.dueDate).toLocaleDateString('pt-BR')}</td></tr>
      ${order.contractor ? `<tr><th>Facção</th><td>${order.contractor}</td></tr>` : ''}
    </table>

    <h2>Grade de Tamanhos</h2>
    <table>
      <tr><th>Tamanho</th><th>Quantidade</th></tr>
      ${order.sizes?.map((s: any) => `<tr><td>${s.size}</td><td>${s.quantity}</td></tr>`).join('') || ''}
    </table>

    ${order.notes ? `<h2>Observações</h2><p>${order.notes}</p>` : ''}
    `;

        return this.generateReport(
            `OP ${order.code}`,
            content,
            { filename: `op_${order.code}`, orientation: 'portrait' }
        );
    }
};

// ==================== DOWNLOAD ====================

export const downloadFile = (result: ExportResult): void => {
    const link = document.createElement('a');
    link.href = result.downloadUrl;
    link.download = result.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Limpar URL após download
    setTimeout(() => URL.revokeObjectURL(result.downloadUrl), 100);
};

// Exportar para impressão
export const printContent = (result: ExportResult): void => {
    const printWindow = window.open(result.downloadUrl, '_blank');
    if (printWindow) {
        printWindow.onload = () => {
            printWindow.print();
        };
    }
};

export default {
    excel: excelExport,
    pdf: pdfExport,
    download: downloadFile,
    print: printContent
};
