// Base de Dados de Moldes e Medidas Padrão da Indústria da Moda
// Este arquivo contém as definições de tipos de roupas, suas partes e medidas por tamanho

// ==================== TIPOS ====================

export type GarmentCategory = 'TOPS' | 'BOTTOMS' | 'DRESSES' | 'OUTERWEAR';
export type GarmentType =
    | 'TSHIRT' | 'POLO' | 'SHIRT' | 'BLOUSE' | 'TANK_TOP' | 'CROP_TOP' | 'SWEATER' | 'HOODIE'
    | 'PANTS' | 'SHORTS' | 'SKIRT' | 'LEGGING'
    | 'DRESS' | 'JUMPSUIT'
    | 'JACKET' | 'COAT' | 'BLAZER' | 'VEST';

export type Size = 'PP' | 'P' | 'M' | 'G' | 'GG' | 'XG' | 'XXG';
export type Gender = 'MALE' | 'FEMALE' | 'UNISEX';

export interface PatternPiece {
    id: string;
    name: string;
    namePt: string;
    quantity: number; // Quantas vezes cortar
    fabric: 'MAIN' | 'LINING' | 'INTERFACING';
    grainLine: 'VERTICAL' | 'HORIZONTAL' | 'BIAS';
    measurements: Record<Size, PieceMeasurements>;
    svgPath: string; // Path SVG do molde
}

export interface PieceMeasurements {
    width: number;  // Largura em cm
    height: number; // Altura em cm
    points: MeasurementPoint[];
}

export interface MeasurementPoint {
    name: string;
    value: number;
    unit: 'cm' | 'mm';
}

export interface GarmentDefinition {
    id: string;
    type: GarmentType;
    category: GarmentCategory;
    name: string;
    namePt: string;
    description: string;
    icon: string;
    gender: Gender;
    pieces: PatternPiece[];
    totalFabricConsumption: Record<Size, number>; // metros por tamanho
}

// ==================== TABELA DE MEDIDAS CORPORAIS PADRÃO ====================

export const BODY_MEASUREMENTS: Record<Gender, Record<Size, {
    bust: number;      // Busto/Tórax
    waist: number;     // Cintura
    hip: number;       // Quadril
    shoulder: number;  // Ombro
    armLength: number; // Comprimento do braço
    backLength: number; // Comprimento das costas
    inseam: number;    // Gancho
}>> = {
    FEMALE: {
        PP: { bust: 80, waist: 62, hip: 86, shoulder: 37, armLength: 56, backLength: 39, inseam: 76 },
        P: { bust: 84, waist: 66, hip: 90, shoulder: 38, armLength: 57, backLength: 40, inseam: 77 },
        M: { bust: 88, waist: 70, hip: 94, shoulder: 39, armLength: 58, backLength: 41, inseam: 78 },
        G: { bust: 94, waist: 76, hip: 100, shoulder: 40, armLength: 59, backLength: 42, inseam: 79 },
        GG: { bust: 100, waist: 82, hip: 106, shoulder: 42, armLength: 60, backLength: 43, inseam: 80 },
        XG: { bust: 108, waist: 90, hip: 114, shoulder: 44, armLength: 61, backLength: 44, inseam: 81 },
        XXG: { bust: 116, waist: 98, hip: 122, shoulder: 46, armLength: 62, backLength: 45, inseam: 82 }
    },
    MALE: {
        PP: { bust: 88, waist: 74, hip: 90, shoulder: 42, armLength: 60, backLength: 43, inseam: 80 },
        P: { bust: 92, waist: 78, hip: 94, shoulder: 44, armLength: 61, backLength: 44, inseam: 81 },
        M: { bust: 98, waist: 84, hip: 100, shoulder: 46, armLength: 62, backLength: 45, inseam: 82 },
        G: { bust: 104, waist: 90, hip: 106, shoulder: 48, armLength: 63, backLength: 46, inseam: 83 },
        GG: { bust: 112, waist: 98, hip: 114, shoulder: 50, armLength: 64, backLength: 47, inseam: 84 },
        XG: { bust: 120, waist: 106, hip: 122, shoulder: 52, armLength: 65, backLength: 48, inseam: 85 },
        XXG: { bust: 128, waist: 114, hip: 130, shoulder: 54, armLength: 66, backLength: 49, inseam: 86 }
    },
    UNISEX: {
        PP: { bust: 84, waist: 68, hip: 88, shoulder: 40, armLength: 58, backLength: 41, inseam: 78 },
        P: { bust: 88, waist: 72, hip: 92, shoulder: 41, armLength: 59, backLength: 42, inseam: 79 },
        M: { bust: 93, waist: 77, hip: 97, shoulder: 43, armLength: 60, backLength: 43, inseam: 80 },
        G: { bust: 99, waist: 83, hip: 103, shoulder: 44, armLength: 61, backLength: 44, inseam: 81 },
        GG: { bust: 106, waist: 90, hip: 110, shoulder: 46, armLength: 62, backLength: 45, inseam: 82 },
        XG: { bust: 114, waist: 98, hip: 118, shoulder: 48, armLength: 63, backLength: 46, inseam: 83 },
        XXG: { bust: 122, waist: 106, hip: 126, shoulder: 50, armLength: 64, backLength: 47, inseam: 84 }
    }
};

// ==================== FOLGAS PADRÃO ====================

export const EASE_ALLOWANCES: Record<GarmentType, {
    bust: number;
    waist: number;
    hip: number;
    description: string;
}> = {
    TSHIRT: { bust: 8, waist: 8, hip: 8, description: 'Folga confortável' },
    POLO: { bust: 8, waist: 8, hip: 8, description: 'Folga confortável' },
    SHIRT: { bust: 10, waist: 12, hip: 10, description: 'Folga para movimento' },
    BLOUSE: { bust: 6, waist: 4, hip: 6, description: 'Folga ajustada' },
    TANK_TOP: { bust: 4, waist: 4, hip: 4, description: 'Folga mínima' },
    CROP_TOP: { bust: 4, waist: 2, hip: 0, description: 'Folga justa' },
    SWEATER: { bust: 12, waist: 14, hip: 12, description: 'Folga ampla' },
    HOODIE: { bust: 14, waist: 16, hip: 14, description: 'Folga oversize' },
    PANTS: { bust: 0, waist: 4, hip: 6, description: 'Folga padrão calça' },
    SHORTS: { bust: 0, waist: 4, hip: 6, description: 'Folga padrão bermuda' },
    SKIRT: { bust: 0, waist: 2, hip: 4, description: 'Folga saia' },
    LEGGING: { bust: 0, waist: -2, hip: -4, description: 'Sem folga (stretch)' },
    DRESS: { bust: 6, waist: 4, hip: 6, description: 'Folga vestido' },
    JUMPSUIT: { bust: 8, waist: 6, hip: 8, description: 'Folga macacão' },
    JACKET: { bust: 12, waist: 14, hip: 12, description: 'Folga jaqueta' },
    COAT: { bust: 16, waist: 18, hip: 16, description: 'Folga casaco' },
    BLAZER: { bust: 10, waist: 12, hip: 10, description: 'Folga blazer' },
    VEST: { bust: 6, waist: 6, hip: 6, description: 'Folga colete' }
};

// ==================== MARGENS DE COSTURA ====================

export const SEAM_ALLOWANCES = {
    standard: 1.0, // 1cm
    hem: 2.5,      // Bainha
    neckline: 0.7, // Decote
    armhole: 1.0,  // Cava
    zipper: 1.5,   // Zíper
    waistband: 1.5 // Cós
};

// ==================== DEFINIÇÕES DE PEÇAS DE ROUPAS ====================

// Gerar medidas para uma peça baseado nos tamanhos
const generatePieceMeasurements = (
    baseWidth: number,
    baseHeight: number,
    scaleFactor: Record<Size, number>
): Record<Size, PieceMeasurements> => {
    const sizes: Size[] = ['PP', 'P', 'M', 'G', 'GG', 'XG', 'XXG'];
    const result: Record<Size, PieceMeasurements> = {} as any;

    sizes.forEach(size => {
        result[size] = {
            width: Math.round(baseWidth * scaleFactor[size] * 10) / 10,
            height: Math.round(baseHeight * scaleFactor[size] * 10) / 10,
            points: []
        };
    });

    return result;
};

const sizeScaleFactors: Record<Size, number> = {
    PP: 0.90,
    P: 0.95,
    M: 1.00,
    G: 1.06,
    GG: 1.12,
    XG: 1.20,
    XXG: 1.28
};

// ==================== CAMISETA BÁSICA ====================

export const TSHIRT_DEFINITION: GarmentDefinition = {
    id: 'tshirt-basic',
    type: 'TSHIRT',
    category: 'TOPS',
    name: 'Basic T-Shirt',
    namePt: 'Camiseta Básica',
    description: 'Camiseta básica com gola redonda e manga curta',
    icon: 'apparel',
    gender: 'UNISEX',
    pieces: [
        {
            id: 'front',
            name: 'Front Body',
            namePt: 'Frente',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(50, 70, sizeScaleFactors),
            svgPath: 'M 10 0 L 40 0 Q 50 0 50 10 L 50 15 Q 48 20 45 25 L 45 70 L 5 70 L 5 25 Q 2 20 0 15 L 0 10 Q 0 0 10 0 Z'
        },
        {
            id: 'back',
            name: 'Back Body',
            namePt: 'Costas',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(50, 72, sizeScaleFactors),
            svgPath: 'M 10 0 L 40 0 Q 50 0 50 5 L 50 15 Q 48 20 45 25 L 45 72 L 5 72 L 5 25 Q 2 20 0 15 L 0 5 Q 0 0 10 0 Z'
        },
        {
            id: 'sleeve',
            name: 'Sleeve',
            namePt: 'Manga',
            quantity: 2,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(22, 25, sizeScaleFactors),
            svgPath: 'M 0 5 Q 5 0 11 0 Q 17 0 22 5 L 22 25 Q 11 27 0 25 Z'
        },
        {
            id: 'neckband',
            name: 'Neckband',
            namePt: 'Ribana Gola',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'HORIZONTAL',
            measurements: generatePieceMeasurements(40, 3, sizeScaleFactors),
            svgPath: 'M 0 0 L 40 0 L 40 3 L 0 3 Z'
        }
    ],
    totalFabricConsumption: {
        PP: 1.10, P: 1.15, M: 1.20, G: 1.30, GG: 1.40, XG: 1.50, XXG: 1.65
    }
};

// ==================== CAMISA SOCIAL ====================

export const SHIRT_DEFINITION: GarmentDefinition = {
    id: 'shirt-classic',
    type: 'SHIRT',
    category: 'TOPS',
    name: 'Classic Shirt',
    namePt: 'Camisa Social',
    description: 'Camisa social clássica com botões e gola',
    icon: 'dry_cleaning',
    gender: 'UNISEX',
    pieces: [
        {
            id: 'front-left',
            name: 'Left Front',
            namePt: 'Frente Esquerda',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(28, 75, sizeScaleFactors),
            svgPath: 'M 5 0 L 28 0 L 28 75 L 0 75 L 0 25 Q 2 18 5 12 L 5 0 Z'
        },
        {
            id: 'front-right',
            name: 'Right Front',
            namePt: 'Frente Direita',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(28, 75, sizeScaleFactors),
            svgPath: 'M 0 0 L 23 0 L 23 12 Q 26 18 28 25 L 28 75 L 0 75 Z'
        },
        {
            id: 'back',
            name: 'Back',
            namePt: 'Costas',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(54, 77, sizeScaleFactors),
            svgPath: 'M 12 0 L 42 0 Q 50 5 54 15 L 54 25 L 50 28 L 50 77 L 4 77 L 4 28 L 0 25 L 0 15 Q 4 5 12 0 Z'
        },
        {
            id: 'sleeve',
            name: 'Long Sleeve',
            namePt: 'Manga Longa',
            quantity: 2,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(24, 62, sizeScaleFactors),
            svgPath: 'M 0 8 Q 6 0 12 0 Q 18 0 24 8 L 24 58 Q 18 62 12 62 Q 6 62 0 58 Z'
        },
        {
            id: 'collar',
            name: 'Collar',
            namePt: 'Gola',
            quantity: 2,
            fabric: 'MAIN',
            grainLine: 'HORIZONTAL',
            measurements: generatePieceMeasurements(42, 8, sizeScaleFactors),
            svgPath: 'M 0 4 Q 5 0 21 0 Q 37 0 42 4 L 42 8 L 0 8 Z'
        },
        {
            id: 'cuff',
            name: 'Cuff',
            namePt: 'Punho',
            quantity: 2,
            fabric: 'MAIN',
            grainLine: 'HORIZONTAL',
            measurements: generatePieceMeasurements(24, 7, sizeScaleFactors),
            svgPath: 'M 0 0 L 24 0 L 24 7 L 0 7 Z'
        },
        {
            id: 'placket',
            name: 'Button Placket',
            namePt: 'Vista Botões',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(4, 70, sizeScaleFactors),
            svgPath: 'M 0 0 L 4 0 L 4 70 L 0 70 Z'
        },
        {
            id: 'yoke',
            name: 'Back Yoke',
            namePt: 'Pala Costas',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'HORIZONTAL',
            measurements: generatePieceMeasurements(50, 10, sizeScaleFactors),
            svgPath: 'M 5 0 L 45 0 Q 50 3 50 10 L 0 10 Q 0 3 5 0 Z'
        }
    ],
    totalFabricConsumption: {
        PP: 1.80, P: 1.90, M: 2.00, G: 2.15, GG: 2.30, XG: 2.50, XXG: 2.70
    }
};

// ==================== BLUSA FEMININA ====================

export const BLOUSE_DEFINITION: GarmentDefinition = {
    id: 'blouse-feminine',
    type: 'BLOUSE',
    category: 'TOPS',
    name: 'Feminine Blouse',
    namePt: 'Blusa Feminina',
    description: 'Blusa feminina com decote e manga 3/4',
    icon: 'styler',
    gender: 'FEMALE',
    pieces: [
        {
            id: 'front',
            name: 'Front',
            namePt: 'Frente',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(48, 60, sizeScaleFactors),
            svgPath: 'M 15 0 Q 24 0 24 3 Q 24 0 33 0 L 45 10 Q 48 18 48 25 L 48 60 L 0 60 L 0 25 Q 0 18 3 10 Z'
        },
        {
            id: 'back',
            name: 'Back',
            namePt: 'Costas',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(48, 62, sizeScaleFactors),
            svgPath: 'M 12 0 L 36 0 L 45 10 Q 48 18 48 25 L 48 62 L 0 62 L 0 25 Q 0 18 3 10 Z'
        },
        {
            id: 'sleeve',
            name: '3/4 Sleeve',
            namePt: 'Manga 3/4',
            quantity: 2,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(20, 42, sizeScaleFactors),
            svgPath: 'M 0 6 Q 5 0 10 0 Q 15 0 20 6 L 20 42 Q 10 44 0 42 Z'
        },
        {
            id: 'neckline-facing',
            name: 'Neckline Facing',
            namePt: 'Vista Decote',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'HORIZONTAL',
            measurements: generatePieceMeasurements(44, 5, sizeScaleFactors),
            svgPath: 'M 0 2.5 Q 22 0 44 2.5 Q 22 5 0 2.5 Z'
        }
    ],
    totalFabricConsumption: {
        PP: 1.40, P: 1.50, M: 1.60, G: 1.75, GG: 1.90, XG: 2.10, XXG: 2.30
    }
};

// ==================== CALÇA ====================

export const PANTS_DEFINITION: GarmentDefinition = {
    id: 'pants-classic',
    type: 'PANTS',
    category: 'BOTTOMS',
    name: 'Classic Pants',
    namePt: 'Calça Clássica',
    description: 'Calça reta clássica com cós e bolsos',
    icon: 'checkroom',
    gender: 'UNISEX',
    pieces: [
        {
            id: 'front-leg',
            name: 'Front Leg',
            namePt: 'Perna Frente',
            quantity: 2,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(34, 105, sizeScaleFactors),
            svgPath: 'M 8 0 L 30 0 L 34 30 L 32 105 L 12 105 L 10 30 L 0 20 Q 0 10 8 0 Z'
        },
        {
            id: 'back-leg',
            name: 'Back Leg',
            namePt: 'Perna Costas',
            quantity: 2,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(38, 105, sizeScaleFactors),
            svgPath: 'M 4 0 L 34 0 Q 38 10 38 20 L 36 30 L 34 105 L 14 105 L 12 30 L 0 20 Q 0 8 4 0 Z'
        },
        {
            id: 'waistband',
            name: 'Waistband',
            namePt: 'Cós',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'HORIZONTAL',
            measurements: generatePieceMeasurements(80, 8, sizeScaleFactors),
            svgPath: 'M 0 0 L 80 0 L 80 8 L 0 8 Z'
        },
        {
            id: 'pocket-bag',
            name: 'Pocket Bag',
            namePt: 'Saco Bolso',
            quantity: 2,
            fabric: 'LINING',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(18, 22, sizeScaleFactors),
            svgPath: 'M 3 0 L 15 0 Q 18 3 18 8 L 18 22 L 0 22 L 0 8 Q 0 3 3 0 Z'
        },
        {
            id: 'fly-facing',
            name: 'Fly Facing',
            namePt: 'Vista Zíper',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(5, 18, sizeScaleFactors),
            svgPath: 'M 0 0 L 5 0 L 5 18 L 0 18 Z'
        }
    ],
    totalFabricConsumption: {
        PP: 1.50, P: 1.60, M: 1.70, G: 1.85, GG: 2.00, XG: 2.20, XXG: 2.40
    }
};

// ==================== VESTIDO ====================

export const DRESS_DEFINITION: GarmentDefinition = {
    id: 'dress-aline',
    type: 'DRESS',
    category: 'DRESSES',
    name: 'A-Line Dress',
    namePt: 'Vestido Evasê',
    description: 'Vestido evasê com cintura marcada',
    icon: 'woman',
    gender: 'FEMALE',
    pieces: [
        {
            id: 'bodice-front',
            name: 'Front Bodice',
            namePt: 'Corpete Frente',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(46, 42, sizeScaleFactors),
            svgPath: 'M 12 0 Q 23 0 23 5 Q 23 0 34 0 L 43 12 Q 46 20 46 30 L 46 42 L 0 42 L 0 30 Q 0 20 3 12 Z'
        },
        {
            id: 'bodice-back',
            name: 'Back Bodice',
            namePt: 'Corpete Costas',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(46, 44, sizeScaleFactors),
            svgPath: 'M 10 0 L 36 0 L 43 12 Q 46 20 46 30 L 46 44 L 0 44 L 0 30 Q 0 20 3 12 Z'
        },
        {
            id: 'skirt-front',
            name: 'Front Skirt',
            namePt: 'Saia Frente',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(55, 55, sizeScaleFactors),
            svgPath: 'M 5 0 L 50 0 L 55 55 L 0 55 Z'
        },
        {
            id: 'skirt-back',
            name: 'Back Skirt',
            namePt: 'Saia Costas',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(55, 55, sizeScaleFactors),
            svgPath: 'M 5 0 L 50 0 L 55 55 L 0 55 Z'
        }
    ],
    totalFabricConsumption: {
        PP: 1.80, P: 1.90, M: 2.00, G: 2.20, GG: 2.40, XG: 2.60, XXG: 2.80
    }
};

// ==================== JAQUETA ====================

export const JACKET_DEFINITION: GarmentDefinition = {
    id: 'jacket-bomber',
    type: 'JACKET',
    category: 'OUTERWEAR',
    name: 'Bomber Jacket',
    namePt: 'Jaqueta Bomber',
    description: 'Jaqueta bomber clássica com zíper frontal',
    icon: 'sports_jacket',
    gender: 'UNISEX',
    pieces: [
        {
            id: 'front-left',
            name: 'Left Front',
            namePt: 'Frente Esquerda',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(28, 65, sizeScaleFactors),
            svgPath: 'M 8 0 L 28 0 L 28 65 L 0 65 L 0 25 Q 2 15 8 0 Z'
        },
        {
            id: 'front-right',
            name: 'Right Front',
            namePt: 'Frente Direita',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(28, 65, sizeScaleFactors),
            svgPath: 'M 0 0 L 20 0 Q 26 15 28 25 L 28 65 L 0 65 Z'
        },
        {
            id: 'back',
            name: 'Back',
            namePt: 'Costas',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(56, 67, sizeScaleFactors),
            svgPath: 'M 10 0 L 46 0 Q 54 10 56 25 L 56 67 L 0 67 L 0 25 Q 2 10 10 0 Z'
        },
        {
            id: 'sleeve',
            name: 'Sleeve',
            namePt: 'Manga',
            quantity: 2,
            fabric: 'MAIN',
            grainLine: 'VERTICAL',
            measurements: generatePieceMeasurements(26, 60, sizeScaleFactors),
            svgPath: 'M 0 8 Q 6 0 13 0 Q 20 0 26 8 L 26 55 Q 20 60 13 60 Q 6 60 0 55 Z'
        },
        {
            id: 'collar-band',
            name: 'Collar Band',
            namePt: 'Ribana Gola',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'HORIZONTAL',
            measurements: generatePieceMeasurements(48, 8, sizeScaleFactors),
            svgPath: 'M 0 0 L 48 0 L 48 8 L 0 8 Z'
        },
        {
            id: 'waistband',
            name: 'Waistband',
            namePt: 'Ribana Cintura',
            quantity: 1,
            fabric: 'MAIN',
            grainLine: 'HORIZONTAL',
            measurements: generatePieceMeasurements(90, 8, sizeScaleFactors),
            svgPath: 'M 0 0 L 90 0 L 90 8 L 0 8 Z'
        },
        {
            id: 'cuff',
            name: 'Cuff',
            namePt: 'Ribana Punho',
            quantity: 2,
            fabric: 'MAIN',
            grainLine: 'HORIZONTAL',
            measurements: generatePieceMeasurements(22, 8, sizeScaleFactors),
            svgPath: 'M 0 0 L 22 0 L 22 8 L 0 8 Z'
        }
    ],
    totalFabricConsumption: {
        PP: 2.00, P: 2.15, M: 2.30, G: 2.50, GG: 2.70, XG: 2.95, XXG: 3.20
    }
};

// ==================== CATÁLOGO COMPLETO ====================

export const GARMENT_CATALOG: GarmentDefinition[] = [
    TSHIRT_DEFINITION,
    SHIRT_DEFINITION,
    BLOUSE_DEFINITION,
    PANTS_DEFINITION,
    DRESS_DEFINITION,
    JACKET_DEFINITION
];

// Função auxiliar para encontrar definição por tipo
export const getGarmentByType = (type: GarmentType): GarmentDefinition | undefined => {
    return GARMENT_CATALOG.find(g => g.type === type);
};

// Função auxiliar para encontrar definição por ID
export const getGarmentById = (id: string): GarmentDefinition | undefined => {
    return GARMENT_CATALOG.find(g => g.id === id);
};

// Labels traduzidos
export const GARMENT_TYPE_LABELS: Record<GarmentType, string> = {
    TSHIRT: 'Camiseta',
    POLO: 'Polo',
    SHIRT: 'Camisa',
    BLOUSE: 'Blusa',
    TANK_TOP: 'Regata',
    CROP_TOP: 'Cropped',
    SWEATER: 'Suéter',
    HOODIE: 'Moletom',
    PANTS: 'Calça',
    SHORTS: 'Bermuda',
    SKIRT: 'Saia',
    LEGGING: 'Legging',
    DRESS: 'Vestido',
    JUMPSUIT: 'Macacão',
    JACKET: 'Jaqueta',
    COAT: 'Casaco',
    BLAZER: 'Blazer',
    VEST: 'Colete'
};

export const SIZE_LABELS: Record<Size, string> = {
    PP: 'PP (XS)',
    P: 'P (S)',
    M: 'M (M)',
    G: 'G (L)',
    GG: 'GG (XL)',
    XG: 'XG (XXL)',
    XXG: 'XXG (3XL)'
};
