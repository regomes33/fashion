import React, { useEffect, useCallback } from 'react';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
    children: React.ReactNode;
    footer?: React.ReactNode;
    closeOnOverlay?: boolean;
    closeOnEsc?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
    isOpen,
    onClose,
    title,
    size = 'md',
    children,
    footer,
    closeOnOverlay = true,
    closeOnEsc = true
}) => {
    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (e.key === 'Escape' && closeOnEsc) {
            onClose();
        }
    }, [onClose, closeOnEsc]);

    useEffect(() => {
        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [isOpen, handleKeyDown]);

    if (!isOpen) return null;

    const sizeClasses = {
        sm: 'max-w-md',
        md: 'max-w-lg',
        lg: 'max-w-2xl',
        xl: 'max-w-4xl',
        full: 'max-w-[95vw] max-h-[95vh]'
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fadeIn"
                onClick={closeOnOverlay ? onClose : undefined}
            />

            {/* Modal */}
            <div className={`
        relative bg-white rounded-2xl shadow-2xl w-full mx-4 animate-scaleIn
        ${sizeClasses[size]}
        flex flex-col max-h-[90vh]
      `}>
                {/* Header */}
                {title && (
                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                        <h2 className="text-xl font-bold text-gray-800">{title}</h2>
                        <button
                            onClick={onClose}
                            className="size-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
                        >
                            <span className="material-symbols-outlined text-gray-500">close</span>
                        </button>
                    </div>
                )}

                {/* Botão fechar se não tiver título */}
                {!title && (
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 size-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors z-10"
                    >
                        <span className="material-symbols-outlined text-gray-500">close</span>
                    </button>
                )}

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    {children}
                </div>

                {/* Footer */}
                {footer && (
                    <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 rounded-b-2xl">
                        {footer}
                    </div>
                )}
            </div>

            <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { 
            opacity: 0; 
            transform: scale(0.95) translateY(10px); 
          }
          to { 
            opacity: 1; 
            transform: scale(1) translateY(0); 
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
      `}</style>
        </div>
    );
};

// Componentes auxiliares para footer
export const ModalFooter: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="flex items-center justify-end gap-3">
        {children}
    </div>
);

export const ModalButton: React.FC<{
    children: React.ReactNode;
    onClick: () => void;
    variant?: 'primary' | 'secondary' | 'danger';
    disabled?: boolean;
    loading?: boolean;
}> = ({ children, onClick, variant = 'primary', disabled, loading }) => {
    const variants = {
        primary: 'bg-[#1fad96] hover:bg-[#18957f] text-white',
        secondary: 'bg-gray-100 hover:bg-gray-200 text-gray-700',
        danger: 'bg-red-500 hover:bg-red-600 text-white'
    };

    return (
        <button
            onClick={onClick}
            disabled={disabled || loading}
            className={`
        px-6 py-2.5 rounded-xl font-medium transition-colors
        ${variants[variant]}
        ${(disabled || loading) ? 'opacity-50 cursor-not-allowed' : ''}
        flex items-center gap-2
      `}
        >
            {loading && (
                <span className="material-symbols-outlined animate-spin text-lg">sync</span>
            )}
            {children}
        </button>
    );
};

export default Modal;
