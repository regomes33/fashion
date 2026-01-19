import React, { useState } from 'react';
import exportService, { downloadFile, printContent } from '../services/exportService';

interface ExportButtonProps {
    data: any[];
    type: 'products' | 'inventory' | 'orders' | 'custom';
    columns?: { key: string; header: string }[];
    filename?: string;
    className?: string;
}

export const ExportButton: React.FC<ExportButtonProps> = ({
    data,
    type,
    columns,
    filename,
    className = ''
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleExport = async (format: 'excel' | 'pdf') => {
        setLoading(true);
        try {
            let result;

            if (format === 'excel') {
                switch (type) {
                    case 'products':
                        result = await exportService.excel.exportProducts(data);
                        break;
                    case 'inventory':
                        result = await exportService.excel.exportInventory(data);
                        break;
                    case 'orders':
                        result = await exportService.excel.exportOrders(data);
                        break;
                    case 'custom':
                        if (columns) {
                            result = await exportService.excel.generate(data, columns, { filename });
                        }
                        break;
                }
            } else {
                // PDF  - gerar relatório simples
                const title = type === 'products' ? 'Relatório de Produtos' :
                    type === 'inventory' ? 'Relatório de Estoque' :
                        type === 'orders' ? 'Relatório de Pedidos' : 'Relatório';

                // Criar tabela HTML dos dados
                const headers = columns || Object.keys(data[0] || {}).map(k => ({ key: k, header: k }));
                const tableHtml = `
          <table>
            <tr>${headers.map(h => `<th>${h.header}</th>`).join('')}</tr>
            ${data.map(row => `
              <tr>${headers.map(h => `<td>${row[h.key] ?? ''}</td>`).join('')}</tr>
            `).join('')}
          </table>
        `;

                result = await exportService.pdf.generateReport(title, tableHtml, { filename });
            }

            if (result) {
                downloadFile(result);
            }
        } catch (error) {
            console.error('Erro ao exportar:', error);
        } finally {
            setLoading(false);
            setIsOpen(false);
        }
    };

    return (
        <div className={`relative ${className}`}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                disabled={loading || data.length === 0}
                className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl font-medium hover:border-[#1fad96] transition-colors disabled:opacity-50"
            >
                {loading ? (
                    <span className="material-symbols-outlined animate-spin text-lg">sync</span>
                ) : (
                    <span className="material-symbols-outlined text-lg">download</span>
                )}
                <span className="hidden sm:inline">Exportar</span>
            </button>

            {/* Dropdown */}
            {isOpen && !loading && (
                <>
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 z-50 overflow-hidden">
                        <button
                            onClick={() => handleExport('excel')}
                            className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors"
                        >
                            <span className="material-symbols-outlined text-green-600">table_chart</span>
                            <div>
                                <p className="font-medium text-sm">Excel / CSV</p>
                                <p className="text-xs text-gray-500">Planilha editável</p>
                            </div>
                        </button>
                        <button
                            onClick={() => handleExport('pdf')}
                            className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors border-t border-gray-50"
                        >
                            <span className="material-symbols-outlined text-red-600">picture_as_pdf</span>
                            <div>
                                <p className="font-medium text-sm">PDF</p>
                                <p className="text-xs text-gray-500">Relatório formatado</p>
                            </div>
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

// Botão de impressão
export const PrintButton: React.FC<{
    title: string;
    content: string;
    className?: string;
}> = ({ title, content, className = '' }) => {
    const [loading, setLoading] = useState(false);

    const handlePrint = async () => {
        setLoading(true);
        try {
            const result = await exportService.pdf.generateReport(title, content);
            printContent(result);
        } catch (error) {
            console.error('Erro ao imprimir:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            onClick={handlePrint}
            disabled={loading}
            className={`flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl font-medium hover:border-[#1fad96] transition-colors disabled:opacity-50 ${className}`}
        >
            {loading ? (
                <span className="material-symbols-outlined animate-spin text-lg">sync</span>
            ) : (
                <span className="material-symbols-outlined text-lg">print</span>
            )}
            <span className="hidden sm:inline">Imprimir</span>
        </button>
    );
};

export default ExportButton;
