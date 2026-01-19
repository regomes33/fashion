// Serviço de Upload de Arquivos
// Suporta: Imagens, PDFs, Moldes (DXF, ASTM, AAMA)

export interface UploadedFile {
    id: string;
    name: string;
    originalName: string;
    type: string;
    size: number;
    url: string;
    thumbnailUrl?: string;
    uploadedAt: Date;
}

export interface UploadProgress {
    loaded: number;
    total: number;
    percentage: number;
}

export type FileType = 'image' | 'pdf' | 'pattern' | 'spreadsheet' | 'other';

const ALLOWED_TYPES: Record<FileType, string[]> = {
    image: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
    pdf: ['application/pdf'],
    pattern: ['.dxf', '.aama', '.astm'], // Moldes
    spreadsheet: ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel', 'text/csv'],
    other: ['*']
};

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

// Simular upload local (para testes sem backend)
const mockUpload = async (
    file: File,
    onProgress?: (progress: UploadProgress) => void
): Promise<UploadedFile> => {
    return new Promise((resolve) => {
        let loaded = 0;
        const total = file.size;
        const chunkSize = total / 10;

        const interval = setInterval(() => {
            loaded = Math.min(loaded + chunkSize, total);
            const progress: UploadProgress = {
                loaded,
                total,
                percentage: Math.round((loaded / total) * 100)
            };
            onProgress?.(progress);

            if (loaded >= total) {
                clearInterval(interval);

                // Criar URL local para preview
                const url = URL.createObjectURL(file);

                resolve({
                    id: 'file-' + Date.now(),
                    name: file.name.replace(/\.[^/.]+$/, ''),
                    originalName: file.name,
                    type: file.type,
                    size: file.size,
                    url,
                    thumbnailUrl: file.type.startsWith('image/') ? url : undefined,
                    uploadedAt: new Date()
                });
            }
        }, 100);
    });
};

export const uploadService = {
    // Validar arquivo
    validateFile(file: File, allowedTypes: FileType[] = ['image', 'pdf']): { valid: boolean; error?: string } {
        // Verificar tamanho
        if (file.size > MAX_FILE_SIZE) {
            return { valid: false, error: `Arquivo muito grande. Máximo: ${MAX_FILE_SIZE / (1024 * 1024)}MB` };
        }

        // Verificar tipo
        const allowedMimes = allowedTypes.flatMap(t => ALLOWED_TYPES[t]);
        if (!allowedMimes.includes('*') && !allowedMimes.includes(file.type)) {
            // Verificar extensão para tipos especiais (moldes)
            const ext = '.' + file.name.split('.').pop()?.toLowerCase();
            if (!allowedMimes.includes(ext)) {
                return { valid: false, error: 'Tipo de arquivo não permitido' };
            }
        }

        return { valid: true };
    },

    // Upload de arquivo único
    async upload(
        file: File,
        options?: {
            allowedTypes?: FileType[];
            onProgress?: (progress: UploadProgress) => void;
        }
    ): Promise<UploadedFile> {
        const validation = this.validateFile(file, options?.allowedTypes);
        if (!validation.valid) {
            throw new Error(validation.error);
        }

        // Por enquanto, usar mock. Substituir por fetch real quando backend estiver pronto
        return mockUpload(file, options?.onProgress);
    },

    // Upload múltiplo
    async uploadMultiple(
        files: File[],
        options?: {
            allowedTypes?: FileType[];
            onProgress?: (fileIndex: number, progress: UploadProgress) => void;
        }
    ): Promise<UploadedFile[]> {
        const results: UploadedFile[] = [];

        for (let i = 0; i < files.length; i++) {
            const uploaded = await this.upload(files[i], {
                allowedTypes: options?.allowedTypes,
                onProgress: (progress) => options?.onProgress?.(i, progress)
            });
            results.push(uploaded);
        }

        return results;
    },

    // Upload de molde (DXF, ASTM, AAMA)
    async uploadPattern(file: File, onProgress?: (progress: UploadProgress) => void): Promise<UploadedFile> {
        return this.upload(file, { allowedTypes: ['pattern'], onProgress });
    },

    // Upload de imagem com redimensionamento
    async uploadImage(
        file: File,
        options?: {
            maxWidth?: number;
            maxHeight?: number;
            onProgress?: (progress: UploadProgress) => void;
        }
    ): Promise<UploadedFile> {
        // Redimensionar se necessário (implementação futura)
        return this.upload(file, { allowedTypes: ['image'], onProgress: options?.onProgress });
    },

    // Obter URL de preview
    getPreviewUrl(file: File): string {
        return URL.createObjectURL(file);
    },

    // Limpar URL de preview
    revokePreviewUrl(url: string): void {
        URL.revokeObjectURL(url);
    },

    // Formatar tamanho do arquivo
    formatFileSize(bytes: number): string {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
};

export default uploadService;
