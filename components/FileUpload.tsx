import React, { useCallback, useState, useRef } from 'react';
import uploadService, { UploadedFile, UploadProgress, FileType } from '../services/uploadService';

interface FileUploadProps {
    onUpload: (files: UploadedFile[]) => void;
    onError?: (error: string) => void;
    allowedTypes?: FileType[];
    multiple?: boolean;
    maxFiles?: number;
    label?: string;
    hint?: string;
    className?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({
    onUpload,
    onError,
    allowedTypes = ['image', 'pdf'],
    multiple = false,
    maxFiles = 10,
    label = 'Arraste arquivos aqui ou clique para selecionar',
    hint,
    className = ''
}) => {
    const [isDragging, setIsDragging] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState<Record<number, UploadProgress>>({});
    const [previews, setPreviews] = useState<{ file: File; url: string }[]>([]);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const files = Array.from(e.dataTransfer.files);
        handleFiles(files);
    }, []);

    const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            handleFiles(files);
        }
    }, []);

    const handleFiles = async (files: File[]) => {
        // Limitar quantidade
        const filesToUpload = files.slice(0, maxFiles);

        // Validar arquivos
        for (const file of filesToUpload) {
            const validation = uploadService.validateFile(file, allowedTypes);
            if (!validation.valid) {
                onError?.(validation.error || 'Arquivo inválido');
                return;
            }
        }

        // Gerar previews
        const newPreviews = filesToUpload.map(file => ({
            file,
            url: uploadService.getPreviewUrl(file)
        }));
        setPreviews(newPreviews);

        // Upload
        setUploading(true);
        try {
            const uploaded = await uploadService.uploadMultiple(filesToUpload, {
                allowedTypes,
                onProgress: (index, prog) => {
                    setProgress(prev => ({ ...prev, [index]: prog }));
                }
            });
            onUpload(uploaded);
            setPreviews([]);
            setProgress({});
        } catch (error: any) {
            onError?.(error.message || 'Erro no upload');
        } finally {
            setUploading(false);
        }
    };

    const removePreview = (index: number) => {
        setPreviews(prev => {
            const newPreviews = [...prev];
            uploadService.revokePreviewUrl(newPreviews[index].url);
            newPreviews.splice(index, 1);
            return newPreviews;
        });
    };

    const getAcceptString = () => {
        const accepts: string[] = [];
        if (allowedTypes.includes('image')) accepts.push('image/*');
        if (allowedTypes.includes('pdf')) accepts.push('.pdf');
        if (allowedTypes.includes('pattern')) accepts.push('.dxf,.aama,.astm');
        if (allowedTypes.includes('spreadsheet')) accepts.push('.xlsx,.xls,.csv');
        return accepts.join(',');
    };

    return (
        <div className={`${className}`}>
            {/* Área de Drop */}
            <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => inputRef.current?.click()}
                className={`
          relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer
          transition-all duration-300
          ${isDragging
                        ? 'border-[#1fad96] bg-[#1fad96]/10'
                        : 'border-gray-300 hover:border-[#1fad96] hover:bg-gray-50'
                    }
          ${uploading ? 'pointer-events-none opacity-50' : ''}
        `}
            >
                <input
                    ref={inputRef}
                    type="file"
                    accept={getAcceptString()}
                    multiple={multiple}
                    onChange={handleFileSelect}
                    className="hidden"
                />

                <div className="flex flex-col items-center gap-4">
                    <div className={`size-16 rounded-full flex items-center justify-center ${isDragging ? 'bg-[#1fad96]/20' : 'bg-gray-100'}`}>
                        <span className={`material-symbols-outlined text-3xl ${isDragging ? 'text-[#1fad96]' : 'text-gray-400'}`}>
                            {uploading ? 'sync' : 'cloud_upload'}
                        </span>
                    </div>

                    <div>
                        <p className="text-base font-medium text-gray-700">{label}</p>
                        {hint && <p className="text-sm text-gray-500 mt-1">{hint}</p>}
                    </div>

                    <div className="flex flex-wrap gap-2 justify-center">
                        {allowedTypes.includes('image') && (
                            <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">Imagens</span>
                        )}
                        {allowedTypes.includes('pdf') && (
                            <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">PDF</span>
                        )}
                        {allowedTypes.includes('pattern') && (
                            <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded">DXF, ASTM, AAMA</span>
                        )}
                        {allowedTypes.includes('spreadsheet') && (
                            <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded">Excel, CSV</span>
                        )}
                    </div>
                </div>
            </div>

            {/* Previews */}
            {previews.length > 0 && (
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {previews.map((preview, index) => (
                        <div key={index} className="relative group">
                            <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
                                {preview.file.type.startsWith('image/') ? (
                                    <img src={preview.url} alt="" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex flex-col items-center justify-center p-4">
                                        <span className="material-symbols-outlined text-3xl text-gray-400 mb-2">description</span>
                                        <p className="text-xs text-gray-500 text-center truncate w-full">{preview.file.name}</p>
                                    </div>
                                )}
                            </div>

                            {/* Barra de progresso */}
                            {progress[index] && (
                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200 rounded-b-xl overflow-hidden">
                                    <div
                                        className="h-full bg-[#1fad96] transition-all"
                                        style={{ width: `${progress[index].percentage}%` }}
                                    />
                                </div>
                            )}

                            {/* Botão remover */}
                            {!uploading && (
                                <button
                                    onClick={(e) => { e.stopPropagation(); removePreview(index); }}
                                    className="absolute top-2 right-2 size-6 rounded-full bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                                >
                                    <span className="material-symbols-outlined text-sm">close</span>
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default FileUpload;
