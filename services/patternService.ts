// Serviço de Análise de Imagem e Geração de Moldes
// Identifica tipo de roupa, sugere partes e medidas

import {
    GarmentType,
    GarmentDefinition,
    Size,
    PatternPiece,
    GARMENT_CATALOG,
    GARMENT_TYPE_LABELS,
    BODY_MEASUREMENTS,
    EASE_ALLOWANCES,
    Gender
} from '../data/patternDatabase';

export interface ImageAnalysisResult {
    success: boolean;
    confidence: number;
    detectedType: GarmentType;
    suggestedTypes: GarmentType[];
    garmentDefinition?: GarmentDefinition;
    features: string[];
}

export interface PatternGenerationResult {
    garment: GarmentDefinition;
    selectedSize: Size;
    pieces: GeneratedPiece[];
    totalFabricNeeded: number;
    efficiency: number;
}

export interface GeneratedPiece {
    piece: PatternPiece;
    finalMeasurements: {
        width: number;
        height: number;
    };
    svgContent: string;
    grainLineAngle: number;
}

// Palavras-chave para identificação (simulação de IA)
const GARMENT_KEYWORDS: Record<GarmentType, string[]> = {
    TSHIRT: ['camiseta', 't-shirt', 'tshirt', 'manga curta', 'gola redonda', 'básica'],
    POLO: ['polo', 'gola polo', 'botões gola'],
    SHIRT: ['camisa', 'social', 'botões', 'colarinho', 'manga longa'],
    BLOUSE: ['blusa', 'feminina', 'decote', 'bata'],
    TANK_TOP: ['regata', 'sem manga', 'alça'],
    CROP_TOP: ['cropped', 'top curto', 'barriga'],
    SWEATER: ['suéter', 'tricô', 'malha', 'inverno'],
    HOODIE: ['moletom', 'capuz', 'hoodie', 'casaco algodão'],
    PANTS: ['calça', 'pantalona', 'jeans', 'bolsos'],
    SHORTS: ['bermuda', 'shorts', 'curto'],
    SKIRT: ['saia', 'evasê', 'lápis', 'plissada'],
    LEGGING: ['legging', 'calça stretch', 'justa'],
    DRESS: ['vestido', 'midi', 'longo', 'curto'],
    JUMPSUIT: ['macacão', 'enterinho', 'jardineira'],
    JACKET: ['jaqueta', 'bomber', 'casual'],
    COAT: ['casaco', 'sobretudo', 'trench'],
    BLAZER: ['blazer', 'terno', 'paletó'],
    VEST: ['colete', 'vest', 'sem manga casaco']
};

// Características visuais por tipo
const VISUAL_FEATURES: Record<GarmentType, string[]> = {
    TSHIRT: ['Gola redonda', 'Manga curta', 'Corte reto', 'Sem botões'],
    POLO: ['Gola com botões', 'Manga curta', 'Ribana gola'],
    SHIRT: ['Colarinho', 'Vista de botões', 'Manga longa', 'Punhos'],
    BLOUSE: ['Decote variado', 'Cintura marcada', 'Manga 3/4 ou longa'],
    TANK_TOP: ['Sem mangas', 'Alças', 'Decote variado'],
    CROP_TOP: ['Comprimento curto', 'Acima do umbigo'],
    SWEATER: ['Tecido grosso', 'Manga longa', 'Ribanas largas'],
    HOODIE: ['Capuz', 'Bolso canguru', 'Cordões'],
    PANTS: ['Duas pernas', 'Cós', 'Bolsos laterais', 'Zíper frontal'],
    SHORTS: ['Pernas curtas', 'Cós', 'Acima do joelho'],
    SKIRT: ['Uma peça tubular', 'Cós', 'Comprimento variado'],
    LEGGING: ['Justa ao corpo', 'Elástico cintura', 'Sem bolsos'],
    DRESS: ['Peça única', 'Parte superior + saia', 'Cintura definida'],
    JUMPSUIT: ['Parte superior + calça unidos', 'Peça única'],
    JACKET: ['Abertura frontal', 'Mangas', 'Comprimento até quadril'],
    COAT: ['Abertura frontal', 'Mangas longas', 'Comprimento longo'],
    BLAZER: ['Lapelas', 'Botões', 'Forrado'],
    VEST: ['Sem mangas', 'Abertura frontal', 'Botões ou zíper']
};

// Simular análise de imagem (em produção, usar API de Vision AI)
export const analyzeGarmentImage = async (
    imageFile?: File,
    imageUrl?: string,
    userHint?: string
): Promise<ImageAnalysisResult> => {
    // Simular delay de processamento
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Se tiver dica do usuário, usar para inferir tipo
    let detectedType: GarmentType = 'TSHIRT';
    let confidence = 0.85;
    let suggestedTypes: GarmentType[] = [];
    const features: string[] = [];

    if (userHint) {
        const hint = userHint.toLowerCase();

        // Buscar melhor match
        let bestMatch: { type: GarmentType; score: number } = { type: 'TSHIRT', score: 0 };

        for (const [type, keywords] of Object.entries(GARMENT_KEYWORDS)) {
            const matchScore = keywords.filter(kw => hint.includes(kw)).length;
            if (matchScore > bestMatch.score) {
                bestMatch = { type: type as GarmentType, score: matchScore };
            }
        }

        if (bestMatch.score > 0) {
            detectedType = bestMatch.type;
            confidence = Math.min(0.95, 0.7 + (bestMatch.score * 0.1));
        }
    }

    // Adicionar tipos sugeridos similares
    const typeOrder = ['TSHIRT', 'SHIRT', 'BLOUSE', 'POLO', 'PANTS', 'DRESS', 'JACKET'] as GarmentType[];
    const detectedIndex = typeOrder.indexOf(detectedType);

    if (detectedIndex >= 0) {
        suggestedTypes = typeOrder.filter((_, i) => Math.abs(i - detectedIndex) <= 2 && typeOrder[i] !== detectedType);
    } else {
        suggestedTypes = ['TSHIRT', 'SHIRT', 'BLOUSE'].filter(t => t !== detectedType);
    }

    // Adicionar características visuais
    features.push(...(VISUAL_FEATURES[detectedType] || []));

    // Buscar definição do catálogo
    const garmentDefinition = GARMENT_CATALOG.find(g => g.type === detectedType);

    return {
        success: true,
        confidence,
        detectedType,
        suggestedTypes,
        garmentDefinition,
        features
    };
};

// Gerar moldes para um tamanho específico
export const generatePatterns = (
    garment: GarmentDefinition,
    size: Size,
    gender: Gender = 'UNISEX'
): PatternGenerationResult => {
    const bodyMeasurements = BODY_MEASUREMENTS[gender][size];
    const ease = EASE_ALLOWANCES[garment.type];

    const pieces: GeneratedPiece[] = garment.pieces.map(piece => {
        const measurements = piece.measurements[size];

        // Aplicar folgas e ajustes baseados nas medidas corporais
        let adjustedWidth = measurements.width;
        let adjustedHeight = measurements.height;

        // Ajustar baseado no tipo de peça
        if (piece.id.includes('front') || piece.id.includes('back')) {
            // Ajustar largura baseado no busto com folga
            const bustWithEase = bodyMeasurements.bust + ease.bust;
            const scaleFactor = bustWithEase / 100; // normalizar
            adjustedWidth = Math.round(measurements.width * scaleFactor * 10) / 10;
        }

        // Gerar SVG escalado
        const svgContent = generateScaledSVG(piece, adjustedWidth, adjustedHeight);

        return {
            piece,
            finalMeasurements: {
                width: adjustedWidth,
                height: adjustedHeight
            },
            svgContent,
            grainLineAngle: piece.grainLine === 'VERTICAL' ? 0 : piece.grainLine === 'HORIZONTAL' ? 90 : 45
        };
    });

    return {
        garment,
        selectedSize: size,
        pieces,
        totalFabricNeeded: garment.totalFabricConsumption[size],
        efficiency: 85 + Math.random() * 10 // 85-95%
    };
};

// Gerar SVG escalado para uma peça
const generateScaledSVG = (piece: PatternPiece, width: number, height: number): string => {
    const viewBox = `0 0 ${Math.ceil(width)} ${Math.ceil(height)}`;
    const grainColor = '#1fad96';
    const pieceColor = '#2e3238';
    const labelColor = '#0f6b8a';

    // Calcular posição da linha de fio
    const grainLineStart = piece.grainLine === 'VERTICAL'
        ? { x: width / 2, y: 10 }
        : { x: 10, y: height / 2 };
    const grainLineEnd = piece.grainLine === 'VERTICAL'
        ? { x: width / 2, y: height - 10 }
        : { x: width - 10, y: height / 2 };

    return `
    <svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg">
      <!-- Peça Principal -->
      <path 
        d="${piece.svgPath}" 
        fill="none" 
        stroke="${pieceColor}" 
        stroke-width="0.5"
        transform="scale(${width / 50}, ${height / 70})"
      />
      
      <!-- Margem de Costura (1cm) -->
      <path 
        d="${piece.svgPath}" 
        fill="none" 
        stroke="#999" 
        stroke-width="0.3"
        stroke-dasharray="2,2"
        transform="translate(1,1) scale(${(width - 2) / 50}, ${(height - 2) / 70})"
      />
      
      <!-- Linha de Fio -->
      <line 
        x1="${grainLineStart.x}" y1="${grainLineStart.y}" 
        x2="${grainLineEnd.x}" y2="${grainLineEnd.y}" 
        stroke="${grainColor}" 
        stroke-width="0.3"
        marker-end="url(#arrow)"
      />
      
      <!-- Seta -->
      <defs>
        <marker id="arrow" markerWidth="4" markerHeight="4" refX="2" refY="2" orient="auto">
          <path d="M0,0 L4,2 L0,4 Z" fill="${grainColor}"/>
        </marker>
      </defs>
      
      <!-- Nome da Peça -->
      <text x="${width / 2}" y="${height / 2}" 
        fill="${labelColor}" 
        font-size="3" 
        text-anchor="middle" 
        font-family="Arial, sans-serif"
        transform="rotate(-90, ${width / 2}, ${height / 2})"
      >
        ${piece.namePt.toUpperCase()}
      </text>
      
      <!-- Medidas -->
      <text x="${width / 2}" y="${height - 2}" 
        fill="#666" 
        font-size="2" 
        text-anchor="middle"
        font-family="Arial, sans-serif"
      >
        ${width.toFixed(1)}cm × ${height.toFixed(1)}cm
      </text>
      
      <!-- Quantidade -->
      <text x="3" y="5" 
        fill="${grainColor}" 
        font-size="2.5" 
        font-family="Arial, sans-serif"
        font-weight="bold"
      >
        ×${piece.quantity}
      </text>
    </svg>
  `;
};

// Exportar moldes para DXF (formato padrão de moldes)
export const exportToDXF = (result: PatternGenerationResult): string => {
    let dxf = `0
SECTION
2
ENTITIES
`;

    let yOffset = 0;

    result.pieces.forEach((genPiece, index) => {
        const { piece, finalMeasurements } = genPiece;

        // Adicionar retângulo representando a peça
        dxf += `0
LINE
8
${piece.namePt}
10
0
20
${yOffset}
11
${finalMeasurements.width}
21
${yOffset}
0
LINE
8
${piece.namePt}
10
${finalMeasurements.width}
20
${yOffset}
11
${finalMeasurements.width}
21
${yOffset + finalMeasurements.height}
0
LINE
8
${piece.namePt}
10
${finalMeasurements.width}
20
${yOffset + finalMeasurements.height}
11
0
21
${yOffset + finalMeasurements.height}
0
LINE
8
${piece.namePt}
10
0
20
${yOffset + finalMeasurements.height}
11
0
21
${yOffset}
`;

        yOffset += finalMeasurements.height + 5;
    });

    dxf += `0
ENDSEC
0
EOF`;

    return dxf;
};

// Calcular consumo de tecido considerando largura do rolo
export const calculateFabricConsumption = (
    result: PatternGenerationResult,
    fabricWidth: number = 150 // largura padrão em cm
): {
    totalLength: number;
    efficiency: number;
    layouts: { pieceName: string; x: number; y: number; rotation: number }[];
} => {
    let totalArea = 0;
    let usedArea = 0;
    const layouts: { pieceName: string; x: number; y: number; rotation: number }[] = [];

    let currentX = 0;
    let currentY = 0;
    let rowHeight = 0;

    result.pieces.forEach(genPiece => {
        const { piece, finalMeasurements } = genPiece;

        for (let i = 0; i < piece.quantity; i++) {
            const pieceWidth = finalMeasurements.width;
            const pieceHeight = finalMeasurements.height;

            // Verificar se cabe na linha atual
            if (currentX + pieceWidth > fabricWidth) {
                currentX = 0;
                currentY += rowHeight + 2; // 2cm de espaço entre linhas
                rowHeight = 0;
            }

            layouts.push({
                pieceName: piece.namePt,
                x: currentX,
                y: currentY,
                rotation: 0
            });

            currentX += pieceWidth + 2; // 2cm de espaço entre peças
            rowHeight = Math.max(rowHeight, pieceHeight);
            usedArea += pieceWidth * pieceHeight;
        }
    });

    const totalLength = currentY + rowHeight;
    totalArea = fabricWidth * totalLength;
    const efficiency = (usedArea / totalArea) * 100;

    return {
        totalLength: Math.ceil(totalLength) / 100, // converter para metros
        efficiency: Math.round(efficiency * 10) / 10,
        layouts
    };
};

export default {
    analyzeGarmentImage,
    generatePatterns,
    exportToDXF,
    calculateFabricConsumption
};
