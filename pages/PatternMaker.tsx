import React, { useState, useEffect } from 'react';
import { FileUpload } from '../components/FileUpload';
import { Modal, ModalFooter, ModalButton } from '../components/Modal';
import {
    GarmentType,
    GarmentDefinition,
    Size,
    PatternPiece,
    GARMENT_CATALOG,
    GARMENT_TYPE_LABELS,
    SIZE_LABELS,
    BODY_MEASUREMENTS,
    SEAM_ALLOWANCES
} from '../data/patternDatabase';
import patternService, {
    ImageAnalysisResult,
    PatternGenerationResult,
    GeneratedPiece
} from '../services/patternService';

type Step = 'upload' | 'identify' | 'configure' | 'preview' | 'export';

export const PatternMaker: React.FC = () => {
    const [currentStep, setCurrentStep] = useState<Step>('upload');
    const [uploadedImage, setUploadedImage] = useState<string | null>(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<ImageAnalysisResult | null>(null);
    const [selectedGarment, setSelectedGarment] = useState<GarmentDefinition | null>(null);
    const [selectedSize, setSelectedSize] = useState<Size>('M');
    const [generatedPatterns, setGeneratedPatterns] = useState<PatternGenerationResult | null>(null);
    const [selectedPiece, setSelectedPiece] = useState<GeneratedPiece | null>(null);
    const [showMeasurementsModal, setShowMeasurementsModal] = useState(false);
    const [fabricWidth, setFabricWidth] = useState(150);

    // Analisar imagem quando upload
    const handleImageUpload = async (files: any[]) => {
        if (files.length > 0) {
            setUploadedImage(files[0].url);
            setCurrentStep('identify');
            setAnalyzing(true);

            try {
                // Simular análise com dica baseada no nome do arquivo
                const result = await patternService.analyzeGarmentImage(
                    undefined,
                    files[0].url,
                    files[0].originalName
                );
                setAnalysisResult(result);
                if (result.garmentDefinition) {
                    setSelectedGarment(result.garmentDefinition);
                }
            } catch (error) {
                console.error('Erro na análise:', error);
            } finally {
                setAnalyzing(false);
            }
        }
    };

    // Gerar moldes quando configuração mudar
    useEffect(() => {
        if (selectedGarment && currentStep === 'preview') {
            const result = patternService.generatePatterns(selectedGarment, selectedSize);
            setGeneratedPatterns(result);
        }
    }, [selectedGarment, selectedSize, currentStep]);

    // Calcular consumo de tecido
    const fabricConsumption = generatedPatterns
        ? patternService.calculateFabricConsumption(generatedPatterns, fabricWidth)
        : null;

    // Renderizar step atual
    const renderStep = () => {
        switch (currentStep) {
            case 'upload':
                return renderUploadStep();
            case 'identify':
                return renderIdentifyStep();
            case 'configure':
                return renderConfigureStep();
            case 'preview':
                return renderPreviewStep();
            case 'export':
                return renderExportStep();
            default:
                return null;
        }
    };

    // Step 1: Upload
    const renderUploadStep = () => (
        <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
                <div className="size-20 rounded-full bg-gradient-to-br from-[#1fad96] to-[#0f6b8a] flex items-center justify-center mx-auto mb-4">
                    <span className="material-symbols-outlined text-white text-4xl">design_services</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Criar Molde Inteligente</h2>
                <p className="text-gray-500">
                    Envie uma imagem de referência ou escolha um tipo de peça para gerar os moldes automaticamente
                </p>
            </div>

            <FileUpload
                onUpload={handleImageUpload}
                allowedTypes={['image']}
                label="Arraste uma imagem de referência"
                hint="Croqui, foto de produto ou desenho técnico"
            />

            <div className="mt-8">
                <p className="text-center text-sm font-bold text-gray-400 uppercase mb-4">
                    Ou escolha um tipo de peça
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {GARMENT_CATALOG.map(garment => (
                        <button
                            key={garment.id}
                            onClick={() => {
                                setSelectedGarment(garment);
                                setCurrentStep('configure');
                            }}
                            className="flex flex-col items-center gap-2 p-4 bg-white border border-gray-200 rounded-xl hover:border-[#1fad96] hover:bg-[#1fad96]/5 transition-all group"
                        >
                            <span className="material-symbols-outlined text-3xl text-gray-400 group-hover:text-[#1fad96]">
                                {garment.icon}
                            </span>
                            <span className="text-sm font-medium text-gray-700">{garment.namePt}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );

    // Step 2: Identificação
    const renderIdentifyStep = () => (
        <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Imagem */}
                <div className="bg-white rounded-2xl border border-gray-200 p-4 overflow-hidden">
                    <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden mb-4">
                        {uploadedImage && (
                            <img src={uploadedImage} alt="Referência" className="w-full h-full object-contain" />
                        )}
                    </div>
                    <button
                        onClick={() => { setUploadedImage(null); setCurrentStep('upload'); }}
                        className="w-full py-2 text-sm text-gray-500 hover:text-gray-700"
                    >
                        Trocar Imagem
                    </button>
                </div>

                {/* Resultado da Análise */}
                <div>
                    {analyzing ? (
                        <div className="flex flex-col items-center justify-center h-full">
                            <div className="size-16 rounded-full bg-[#1fad96]/20 flex items-center justify-center mb-4 animate-pulse">
                                <span className="material-symbols-outlined text-3xl text-[#1fad96] animate-spin">sync</span>
                            </div>
                            <p className="text-gray-500">Analisando imagem...</p>
                            <p className="text-sm text-gray-400 mt-1">Identificando tipo de peça e características</p>
                        </div>
                    ) : analysisResult ? (
                        <div className="space-y-4">
                            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="material-symbols-outlined text-green-600">check_circle</span>
                                    <span className="font-bold text-green-800">Peça Identificada</span>
                                    <span className="ml-auto text-sm text-green-600">{Math.round(analysisResult.confidence * 100)}% confiança</span>
                                </div>
                                <p className="text-2xl font-bold text-green-800">
                                    {GARMENT_TYPE_LABELS[analysisResult.detectedType]}
                                </p>
                            </div>

                            {/* Características detectadas */}
                            <div className="bg-white border border-gray-200 rounded-xl p-4">
                                <h4 className="font-bold text-sm text-gray-500 uppercase mb-3">Características</h4>
                                <div className="flex flex-wrap gap-2">
                                    {analysisResult.features.map((feature, i) => (
                                        <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                                            {feature}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Outras opções */}
                            <div className="bg-white border border-gray-200 rounded-xl p-4">
                                <h4 className="font-bold text-sm text-gray-500 uppercase mb-3">Não é isso? Outras opções:</h4>
                                <div className="flex flex-wrap gap-2">
                                    {analysisResult.suggestedTypes.map(type => (
                                        <button
                                            key={type}
                                            onClick={() => {
                                                const garment = GARMENT_CATALOG.find(g => g.type === type);
                                                if (garment) {
                                                    setSelectedGarment(garment);
                                                    setAnalysisResult({ ...analysisResult, detectedType: type, garmentDefinition: garment });
                                                }
                                            }}
                                            className="px-3 py-1 bg-white border border-gray-200 text-gray-600 rounded-full text-sm hover:border-[#1fad96] hover:text-[#1fad96]"
                                        >
                                            {GARMENT_TYPE_LABELS[type]}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button
                                onClick={() => setCurrentStep('configure')}
                                className="w-full py-3 bg-[#1fad96] hover:bg-[#18957f] text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
                            >
                                Continuar com {selectedGarment?.namePt}
                                <span className="material-symbols-outlined">arrow_forward</span>
                            </button>
                        </div>
                    ) : null}
                </div>
            </div>
        </div>
    );

    // Step 3: Configuração
    const renderConfigureStep = () => (
        <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Info da Peça */}
                <div className="lg:col-span-1 space-y-4">
                    <div className="bg-white rounded-2xl border border-gray-200 p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="material-symbols-outlined text-3xl text-[#1fad96]">
                                {selectedGarment?.icon}
                            </span>
                            <div>
                                <h3 className="font-bold text-lg">{selectedGarment?.namePt}</h3>
                                <p className="text-sm text-gray-500">{selectedGarment?.description}</p>
                            </div>
                        </div>

                        <div className="space-y-3 pt-4 border-t border-gray-100">
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-500">Peças do molde</span>
                                <span className="font-bold">{selectedGarment?.pieces.length} partes</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-500">Gênero</span>
                                <span className="font-bold">
                                    {selectedGarment?.gender === 'MALE' ? 'Masculino' :
                                        selectedGarment?.gender === 'FEMALE' ? 'Feminino' : 'Unissex'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Partes do Molde */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-4">
                        <h4 className="font-bold text-sm text-gray-500 uppercase mb-3">Partes do Molde</h4>
                        <div className="space-y-2">
                            {selectedGarment?.pieces.map(piece => (
                                <div key={piece.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                                    <span className="text-sm">{piece.namePt}</span>
                                    <span className="text-sm text-gray-500">×{piece.quantity}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Configuração de Tamanho */}
                <div className="lg:col-span-2 space-y-4">
                    {/* Seleção de Tamanho */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-6">
                        <h3 className="font-bold text-lg mb-4">Selecione o Tamanho Base</h3>
                        <div className="grid grid-cols-7 gap-2">
                            {(Object.keys(SIZE_LABELS) as Size[]).map(size => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`py-4 rounded-xl font-bold transition-all ${selectedSize === size
                                            ? 'bg-[#1fad96] text-white shadow-lg shadow-[#1fad96]/30'
                                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Medidas Corporais do Tamanho */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-bold text-lg">Medidas do Tamanho {selectedSize}</h3>
                            <button
                                onClick={() => setShowMeasurementsModal(true)}
                                className="text-sm text-[#1fad96] hover:underline flex items-center gap-1"
                            >
                                <span className="material-symbols-outlined text-sm">info</span>
                                Ver todas as medidas
                            </button>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { key: 'bust', label: 'Busto/Tórax', icon: 'straighten' },
                                { key: 'waist', label: 'Cintura', icon: 'straighten' },
                                { key: 'hip', label: 'Quadril', icon: 'straighten' },
                                { key: 'shoulder', label: 'Ombro', icon: 'straighten' }
                            ].map(measure => {
                                const gender = selectedGarment?.gender || 'UNISEX';
                                const value = BODY_MEASUREMENTS[gender][selectedSize][measure.key as keyof typeof BODY_MEASUREMENTS.FEMALE.M];
                                return (
                                    <div key={measure.key} className="bg-gray-50 rounded-xl p-4 text-center">
                                        <span className="material-symbols-outlined text-gray-400 mb-2">{measure.icon}</span>
                                        <p className="text-2xl font-mono font-bold text-[#1fad96]">{value}cm</p>
                                        <p className="text-xs text-gray-500 uppercase mt-1">{measure.label}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Configurações Adicionais */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-6">
                        <h3 className="font-bold text-lg mb-4">Configurações</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Largura do Tecido
                                </label>
                                <select
                                    value={fabricWidth}
                                    onChange={(e) => setFabricWidth(Number(e.target.value))}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#1fad96]"
                                >
                                    <option value={90}>90 cm</option>
                                    <option value={110}>110 cm</option>
                                    <option value={140}>140 cm</option>
                                    <option value={150}>150 cm (padrão)</option>
                                    <option value={160}>160 cm</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Margem de Costura
                                </label>
                                <select className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#1fad96]">
                                    <option value={1}>1,0 cm (padrão)</option>
                                    <option value={1.5}>1,5 cm</option>
                                    <option value={2}>2,0 cm</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={() => setCurrentStep('preview')}
                        className="w-full py-4 bg-[#1fad96] hover:bg-[#18957f] text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2 text-lg"
                    >
                        <span className="material-symbols-outlined">auto_fix</span>
                        Gerar Moldes
                    </button>
                </div>
            </div>
        </div>
    );

    // Step 4: Preview dos Moldes
    const renderPreviewStep = () => (
        <div className="space-y-6">
            {/* Header com Info */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                        Moldes: {selectedGarment?.namePt} - Tamanho {selectedSize}
                    </h2>
                    <p className="text-gray-500 mt-1">
                        {generatedPatterns?.pieces.length} peças • Consumo: {generatedPatterns?.totalFabricNeeded.toFixed(2)}m
                    </p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setCurrentStep('configure')}
                        className="px-4 py-2 bg-white border border-gray-200 rounded-xl font-medium hover:border-[#1fad96]"
                    >
                        <span className="material-symbols-outlined">tune</span>
                    </button>
                    <button
                        onClick={() => setCurrentStep('export')}
                        className="px-6 py-2 bg-[#1fad96] hover:bg-[#18957f] text-white font-bold rounded-xl flex items-center gap-2"
                    >
                        <span className="material-symbols-outlined">download</span>
                        Exportar
                    </button>
                </div>
            </div>

            {/* Grid de Moldes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {generatedPatterns?.pieces.map((genPiece, index) => (
                    <div
                        key={genPiece.piece.id + index}
                        onClick={() => setSelectedPiece(genPiece)}
                        className={`bg-white rounded-2xl border-2 p-4 cursor-pointer transition-all hover:shadow-lg ${selectedPiece?.piece.id === genPiece.piece.id
                                ? 'border-[#1fad96] shadow-lg'
                                : 'border-gray-200'
                            }`}
                    >
                        {/* SVG Preview */}
                        <div
                            className="aspect-[3/4] bg-gray-50 rounded-xl mb-4 flex items-center justify-center p-4"
                            dangerouslySetInnerHTML={{ __html: genPiece.svgContent }}
                        />

                        {/* Info */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <h4 className="font-bold">{genPiece.piece.namePt}</h4>
                                <span className="text-sm text-[#1fad96] font-bold">×{genPiece.piece.quantity}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm text-gray-500">
                                <span>{genPiece.finalMeasurements.width.toFixed(1)} × {genPiece.finalMeasurements.height.toFixed(1)} cm</span>
                                <span className="flex items-center gap-1">
                                    <span className="material-symbols-outlined text-sm">
                                        {genPiece.piece.grainLine === 'VERTICAL' ? 'swap_vert' : 'swap_horiz'}
                                    </span>
                                    Fio
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Resumo de Encaixe */}
            {fabricConsumption && (
                <div className="bg-gradient-to-r from-[#1fad96] to-[#0f6b8a] rounded-2xl p-6 text-white">
                    <h3 className="font-bold text-lg mb-4">Resumo do Encaixe</h3>
                    <div className="grid grid-cols-3 gap-6 text-center">
                        <div>
                            <p className="text-3xl font-mono font-bold">{fabricConsumption.totalLength.toFixed(2)}m</p>
                            <p className="text-sm opacity-80">Comprimento Total</p>
                        </div>
                        <div>
                            <p className="text-3xl font-mono font-bold">{fabricWidth}cm</p>
                            <p className="text-sm opacity-80">Largura do Tecido</p>
                        </div>
                        <div>
                            <p className="text-3xl font-mono font-bold">{fabricConsumption.efficiency.toFixed(1)}%</p>
                            <p className="text-sm opacity-80">Eficiência</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );

    // Step 5: Exportação
    const renderExportStep = () => (
        <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
                <div className="size-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <span className="material-symbols-outlined text-green-600 text-4xl">check_circle</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Moldes Prontos!</h2>
                <p className="text-gray-500">
                    Escolha o formato de exportação desejado
                </p>
            </div>

            <div className="space-y-4">
                {[
                    { format: 'DXF', icon: 'polyline', desc: 'Formato padrão para CAD/CAM', color: 'blue' },
                    { format: 'PDF', icon: 'picture_as_pdf', desc: 'Para impressão em plotters', color: 'red' },
                    { format: 'SVG', icon: 'interests', desc: 'Vetorial para edição', color: 'purple' },
                    { format: 'AI', icon: 'design_services', desc: 'Adobe Illustrator', color: 'orange' }
                ].map(opt => (
                    <button
                        key={opt.format}
                        onClick={() => {
                            if (generatedPatterns && opt.format === 'DXF') {
                                const dxf = patternService.exportToDXF(generatedPatterns);
                                const blob = new Blob([dxf], { type: 'application/dxf' });
                                const url = URL.createObjectURL(blob);
                                const a = document.createElement('a');
                                a.href = url;
                                a.download = `molde_${selectedGarment?.id}_${selectedSize}.dxf`;
                                a.click();
                            }
                        }}
                        className="w-full flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-xl hover:border-[#1fad96] hover:bg-gray-50 transition-all group"
                    >
                        <div className={`size-12 rounded-xl bg-${opt.color}-100 flex items-center justify-center`}>
                            <span className={`material-symbols-outlined text-${opt.color}-600 text-2xl`}>{opt.icon}</span>
                        </div>
                        <div className="flex-1 text-left">
                            <p className="font-bold text-lg text-gray-800">{opt.format}</p>
                            <p className="text-sm text-gray-500">{opt.desc}</p>
                        </div>
                        <span className="material-symbols-outlined text-gray-400 group-hover:text-[#1fad96]">download</span>
                    </button>
                ))}
            </div>

            <button
                onClick={() => setCurrentStep('preview')}
                className="w-full mt-6 py-3 text-gray-600 hover:text-gray-800 font-medium"
            >
                Voltar aos Moldes
            </button>
        </div>
    );

    return (
        <div className="flex-1 pb-24 lg:pb-8 bg-[#fafaf9] text-[#0f1a18]">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-[#fafaf9]/80 backdrop-blur-md border-b border-gray-100 p-4 lg:px-8">
                <div className="flex items-center justify-between">
                    <h1 className="font-display text-2xl font-bold">Gerador de Moldes</h1>

                    {/* Stepper */}
                    <div className="hidden sm:flex items-center gap-2">
                        {(['upload', 'identify', 'configure', 'preview', 'export'] as Step[]).map((step, i) => {
                            const stepLabels = { upload: 'Imagem', identify: 'Identificar', configure: 'Configurar', preview: 'Moldes', export: 'Exportar' };
                            const isActive = currentStep === step;
                            const isPast = ['upload', 'identify', 'configure', 'preview', 'export'].indexOf(currentStep) > i;

                            return (
                                <React.Fragment key={step}>
                                    {i > 0 && <div className={`w-8 h-0.5 ${isPast ? 'bg-[#1fad96]' : 'bg-gray-200'}`} />}
                                    <div
                                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${isActive ? 'bg-[#1fad96] text-white' :
                                                isPast ? 'bg-[#1fad96]/20 text-[#1fad96]' :
                                                    'bg-gray-100 text-gray-400'
                                            }`}
                                    >
                                        <span>{i + 1}</span>
                                        <span className="hidden md:inline">{stepLabels[step]}</span>
                                    </div>
                                </React.Fragment>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="p-4 lg:p-8">
                {renderStep()}
            </div>

            {/* Modal de Medidas */}
            <Modal
                isOpen={showMeasurementsModal}
                onClose={() => setShowMeasurementsModal(false)}
                title={`Tabela de Medidas - ${selectedGarment?.gender === 'FEMALE' ? 'Feminino' : selectedGarment?.gender === 'MALE' ? 'Masculino' : 'Unissex'}`}
                size="lg"
            >
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-100">
                                <th className="text-left py-3 px-4 text-xs uppercase font-bold text-gray-500">Medida</th>
                                {(Object.keys(SIZE_LABELS) as Size[]).map(size => (
                                    <th key={size} className={`text-center py-3 px-3 text-xs font-bold ${size === selectedSize ? 'text-[#1fad96]' : 'text-gray-500'}`}>
                                        {size}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                { key: 'bust', label: 'Busto/Tórax' },
                                { key: 'waist', label: 'Cintura' },
                                { key: 'hip', label: 'Quadril' },
                                { key: 'shoulder', label: 'Ombro' },
                                { key: 'armLength', label: 'Comp. Braço' },
                                { key: 'backLength', label: 'Comp. Costas' }
                            ].map(measure => (
                                <tr key={measure.key} className="border-b border-gray-50">
                                    <td className="py-3 px-4 text-sm font-medium">{measure.label}</td>
                                    {(Object.keys(SIZE_LABELS) as Size[]).map(size => {
                                        const gender = selectedGarment?.gender || 'UNISEX';
                                        const value = BODY_MEASUREMENTS[gender][size][measure.key as keyof typeof BODY_MEASUREMENTS.FEMALE.M];
                                        return (
                                            <td key={size} className={`py-3 px-3 text-center font-mono ${size === selectedSize ? 'bg-[#1fad96]/10 font-bold text-[#1fad96]' : ''}`}>
                                                {value}
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="text-xs text-gray-400 mt-4 text-center">
                    * Medidas em centímetros. Baseadas na tabela ABNT NBR 13377.
                </p>
            </Modal>
        </div>
    );
};

export default PatternMaker;
