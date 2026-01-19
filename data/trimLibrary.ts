// Biblioteca de Aviamentos para Desenho Técnico
// Contém SVGs de botões, zíperes, costuras e outros elementos

export interface TrimItem {
    id: string;
    name: string;
    namePt: string;
    category: 'buttons' | 'zippers' | 'stitches' | 'closures' | 'labels' | 'decorative';
    svg: string;
    width: number;
    height: number;
    defaultCost?: number;
}

export interface StitchType {
    id: string;
    name: string;
    namePt: string;
    pattern: string; // SVG pattern
    width: number;
}

// Tipos de costura
export const STITCH_TYPES: StitchType[] = [
    {
        id: 'straight',
        name: 'Straight stitch',
        namePt: 'Costura Reta',
        pattern: 'M 0 0 L 10 0',
        width: 1
    },
    {
        id: 'dashed',
        name: 'Dashed stitch',
        namePt: 'Costura Tracejada',
        pattern: 'M 0 0 L 3 0 M 5 0 L 8 0',
        width: 1
    },
    {
        id: 'zigzag',
        name: 'Zigzag stitch',
        namePt: 'Costura Ziguezague',
        pattern: 'M 0 1 L 2 0 L 4 1 L 6 0 L 8 1 L 10 0',
        width: 2
    },
    {
        id: 'overlock',
        name: 'Overlock stitch',
        namePt: 'Costura Overloque',
        pattern: 'M 0 0 L 2 2 L 0 2 M 2 0 L 4 2 L 2 2 M 4 0 L 6 2 L 4 2',
        width: 3
    },
    {
        id: 'topstitch',
        name: 'Top stitch',
        namePt: 'Pesponto',
        pattern: 'M 0 0 L 10 0 M 0 2 L 10 2',
        width: 2
    },
    {
        id: 'blind',
        name: 'Blind hem',
        namePt: 'Bainha Invisível',
        pattern: 'M 0 0 L 5 0 L 5 1 L 10 1',
        width: 1
    }
];

// Botões
export const BUTTONS: TrimItem[] = [
    {
        id: 'button-2hole',
        name: '2-Hole Button',
        namePt: 'Botão 2 Furos',
        category: 'buttons',
        width: 12,
        height: 12,
        defaultCost: 0.50,
        svg: `<svg viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
      <circle cx="6" cy="6" r="5" fill="none" stroke="currentColor" stroke-width="0.5"/>
      <circle cx="4" cy="6" r="0.8" fill="currentColor"/>
      <circle cx="8" cy="6" r="0.8" fill="currentColor"/>
    </svg>`
    },
    {
        id: 'button-4hole',
        name: '4-Hole Button',
        namePt: 'Botão 4 Furos',
        category: 'buttons',
        width: 12,
        height: 12,
        defaultCost: 0.60,
        svg: `<svg viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
      <circle cx="6" cy="6" r="5" fill="none" stroke="currentColor" stroke-width="0.5"/>
      <circle cx="4" cy="4" r="0.7" fill="currentColor"/>
      <circle cx="8" cy="4" r="0.7" fill="currentColor"/>
      <circle cx="4" cy="8" r="0.7" fill="currentColor"/>
      <circle cx="8" cy="8" r="0.7" fill="currentColor"/>
    </svg>`
    },
    {
        id: 'button-shank',
        name: 'Shank Button',
        namePt: 'Botão Pé de Galinha',
        category: 'buttons',
        width: 14,
        height: 14,
        defaultCost: 1.20,
        svg: `<svg viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
      <circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" stroke-width="0.5"/>
      <ellipse cx="7" cy="10" rx="1.5" ry="1" fill="currentColor"/>
    </svg>`
    },
    {
        id: 'snap-button',
        name: 'Snap Button',
        namePt: 'Botão de Pressão',
        category: 'buttons',
        width: 10,
        height: 10,
        defaultCost: 0.80,
        svg: `<svg viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
      <circle cx="5" cy="5" r="4" fill="none" stroke="currentColor" stroke-width="0.5"/>
      <circle cx="5" cy="5" r="2" fill="none" stroke="currentColor" stroke-width="0.3"/>
      <circle cx="5" cy="5" r="0.8" fill="currentColor"/>
    </svg>`
    }
];

// Zíperes
export const ZIPPERS: TrimItem[] = [
    {
        id: 'zipper-metal',
        name: 'Metal Zipper',
        namePt: 'Zíper Metal',
        category: 'zippers',
        width: 8,
        height: 40,
        defaultCost: 8.00,
        svg: `<svg viewBox="0 0 8 40" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="8" height="40" fill="none" stroke="currentColor" stroke-width="0.3"/>
      <line x1="4" y1="0" x2="4" y2="40" stroke="currentColor" stroke-width="0.3"/>
      <g fill="currentColor">
        ${Array.from({ length: 20 }, (_, i) => `
          <rect x="1" y="${i * 2}" width="2" height="1.5" rx="0.2"/>
          <rect x="5" y="${i * 2}" width="2" height="1.5" rx="0.2"/>
        `).join('')}
      </g>
      <rect x="2" y="2" width="4" height="3" fill="currentColor" rx="0.5"/>
    </svg>`
    },
    {
        id: 'zipper-invisible',
        name: 'Invisible Zipper',
        namePt: 'Zíper Invisível',
        category: 'zippers',
        width: 4,
        height: 40,
        defaultCost: 6.00,
        svg: `<svg viewBox="0 0 4 40" xmlns="http://www.w3.org/2000/svg">
      <line x1="2" y1="0" x2="2" y2="40" stroke="currentColor" stroke-width="0.3" stroke-dasharray="1,1"/>
      <rect x="0.5" y="2" width="3" height="2" fill="currentColor" rx="0.3"/>
    </svg>`
    },
    {
        id: 'zipper-coil',
        name: 'Coil Zipper',
        namePt: 'Zíper Nylon',
        category: 'zippers',
        width: 6,
        height: 40,
        defaultCost: 4.00,
        svg: `<svg viewBox="0 0 6 40" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="6" height="40" fill="none" stroke="currentColor" stroke-width="0.3"/>
      <path d="M 1 0 Q 3 1 3 2 Q 3 3 1 4 Q 3 5 3 6 Q 3 7 1 8 Q 3 9 3 10 Q 3 11 1 12 Q 3 13 3 14 Q 3 15 1 16 Q 3 17 3 18 Q 3 19 1 20 Q 3 21 3 22 Q 3 23 1 24 Q 3 25 3 26 Q 3 27 1 28 Q 3 29 3 30 Q 3 31 1 32 Q 3 33 3 34 Q 3 35 1 36 Q 3 37 3 38 Q 3 39 1 40" fill="none" stroke="currentColor" stroke-width="0.4"/>
      <rect x="1.5" y="2" width="3" height="2.5" fill="currentColor" rx="0.3"/>
    </svg>`
    }
];

// Fechos e aviamentos
export const CLOSURES: TrimItem[] = [
    {
        id: 'hook-eye',
        name: 'Hook and Eye',
        namePt: 'Colchete',
        category: 'closures',
        width: 16,
        height: 6,
        defaultCost: 0.30,
        svg: `<svg viewBox="0 0 16 6" xmlns="http://www.w3.org/2000/svg">
      <path d="M 1 3 L 4 3 Q 5 3 5 2 L 5 1 Q 5 0.5 4.5 0.5 Q 4 0.5 4 1 L 4 2" fill="none" stroke="currentColor" stroke-width="0.4"/>
      <circle cx="12" cy="3" r="2" fill="none" stroke="currentColor" stroke-width="0.4"/>
    </svg>`
    },
    {
        id: 'velcro',
        name: 'Velcro Strip',
        namePt: 'Velcro',
        category: 'closures',
        width: 20,
        height: 6,
        defaultCost: 2.00,
        svg: `<svg viewBox="0 0 20 6" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="20" height="6" fill="none" stroke="currentColor" stroke-width="0.3"/>
      <g fill="currentColor" opacity="0.3">
        ${Array.from({ length: 10 }, (_, i) => `<circle cx="${i * 2 + 1}" cy="3" r="0.4"/>`).join('')}
      </g>
    </svg>`
    },
    {
        id: 'buckle',
        name: 'Belt Buckle',
        namePt: 'Fivela',
        category: 'closures',
        width: 14,
        height: 10,
        defaultCost: 3.50,
        svg: `<svg viewBox="0 0 14 10" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="12" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="0.5"/>
      <line x1="5" y1="1" x2="5" y2="9" stroke="currentColor" stroke-width="0.4"/>
      <circle cx="3" cy="5" r="0.8" fill="currentColor"/>
    </svg>`
    },
    {
        id: 'drawstring',
        name: 'Drawstring',
        namePt: 'Cordão',
        category: 'closures',
        width: 30,
        height: 4,
        defaultCost: 1.50,
        svg: `<svg viewBox="0 0 30 4" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 2 Q 5 0 10 2 Q 15 4 20 2 Q 25 0 30 2" fill="none" stroke="currentColor" stroke-width="0.5"/>
      <circle cx="28" cy="2" r="1.5" fill="currentColor"/>
    </svg>`
    }
];

// Etiquetas
export const LABELS: TrimItem[] = [
    {
        id: 'woven-label',
        name: 'Woven Label',
        namePt: 'Etiqueta Tecida',
        category: 'labels',
        width: 20,
        height: 8,
        defaultCost: 0.80,
        svg: `<svg viewBox="0 0 20 8" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="20" height="8" fill="none" stroke="currentColor" stroke-width="0.3"/>
      <text x="10" y="5.5" text-anchor="middle" font-size="3" fill="currentColor">BRAND</text>
    </svg>`
    },
    {
        id: 'care-label',
        name: 'Care Label',
        namePt: 'Etiqueta Composição',
        category: 'labels',
        width: 15,
        height: 25,
        defaultCost: 0.50,
        svg: `<svg viewBox="0 0 15 25" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="15" height="25" fill="none" stroke="currentColor" stroke-width="0.3"/>
      <text x="7.5" y="6" text-anchor="middle" font-size="2" fill="currentColor">100%</text>
      <text x="7.5" y="9" text-anchor="middle" font-size="2" fill="currentColor">COTTON</text>
      <line x1="2" y1="12" x2="13" y2="12" stroke="currentColor" stroke-width="0.2"/>
      <circle cx="4" cy="16" r="1.5" fill="none" stroke="currentColor" stroke-width="0.3"/>
      <circle cx="7.5" cy="16" r="1.5" fill="none" stroke="currentColor" stroke-width="0.3"/>
      <rect x="10" y="14.5" width="3" height="3" fill="none" stroke="currentColor" stroke-width="0.3"/>
    </svg>`
    },
    {
        id: 'size-label',
        name: 'Size Label',
        namePt: 'Etiqueta Tamanho',
        category: 'labels',
        width: 12,
        height: 12,
        defaultCost: 0.30,
        svg: `<svg viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="12" height="12" fill="none" stroke="currentColor" stroke-width="0.3"/>
      <text x="6" y="8" text-anchor="middle" font-size="5" font-weight="bold" fill="currentColor">M</text>
    </svg>`
    }
];

// Elementos decorativos
export const DECORATIVE: TrimItem[] = [
    {
        id: 'ribbon-bow',
        name: 'Ribbon Bow',
        namePt: 'Laço de Fita',
        category: 'decorative',
        width: 24,
        height: 16,
        defaultCost: 2.00,
        svg: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="6" cy="8" rx="5" ry="4" fill="none" stroke="currentColor" stroke-width="0.4"/>
      <ellipse cx="18" cy="8" rx="5" ry="4" fill="none" stroke="currentColor" stroke-width="0.4"/>
      <circle cx="12" cy="8" r="2" fill="currentColor"/>
      <path d="M 10 10 L 8 16" stroke="currentColor" stroke-width="0.4"/>
      <path d="M 14 10 L 16 16" stroke="currentColor" stroke-width="0.4"/>
    </svg>`
    },
    {
        id: 'ruffle',
        name: 'Ruffle',
        namePt: 'Babado',
        category: 'decorative',
        width: 40,
        height: 8,
        defaultCost: 0,
        svg: `<svg viewBox="0 0 40 8" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 2 Q 2 0 4 2 Q 6 4 8 2 Q 10 0 12 2 Q 14 4 16 2 Q 18 0 20 2 Q 22 4 24 2 Q 26 0 28 2 Q 30 4 32 2 Q 34 0 36 2 Q 38 4 40 2" fill="none" stroke="currentColor" stroke-width="0.4"/>
      <path d="M 0 6 Q 2 4 4 6 Q 6 8 8 6 Q 10 4 12 6 Q 14 8 16 6 Q 18 4 20 6 Q 22 8 24 6 Q 26 4 28 6 Q 30 8 32 6 Q 34 4 36 6 Q 38 8 40 6" fill="none" stroke="currentColor" stroke-width="0.4"/>
    </svg>`
    },
    {
        id: 'pleat',
        name: 'Pleat',
        namePt: 'Prega',
        category: 'decorative',
        width: 20,
        height: 30,
        defaultCost: 0,
        svg: `<svg viewBox="0 0 20 30" xmlns="http://www.w3.org/2000/svg">
      <path d="M 5 0 L 5 30" stroke="currentColor" stroke-width="0.3"/>
      <path d="M 10 0 L 10 30" stroke="currentColor" stroke-width="0.3" stroke-dasharray="2,1"/>
      <path d="M 15 0 L 15 30" stroke="currentColor" stroke-width="0.3"/>
    </svg>`
    },
    {
        id: 'pocket',
        name: 'Patch Pocket',
        namePt: 'Bolso Chapado',
        category: 'decorative',
        width: 30,
        height: 35,
        defaultCost: 0,
        svg: `<svg viewBox="0 0 30 35" xmlns="http://www.w3.org/2000/svg">
      <path d="M 2 5 L 2 33 Q 2 35 4 35 L 26 35 Q 28 35 28 33 L 28 5" fill="none" stroke="currentColor" stroke-width="0.5"/>
      <line x1="2" y1="5" x2="0" y2="0" stroke="currentColor" stroke-width="0.3"/>
      <line x1="28" y1="5" x2="30" y2="0" stroke="currentColor" stroke-width="0.3"/>
      <path d="M 4 7 L 4 31 L 26 31 L 26 7" fill="none" stroke="currentColor" stroke-width="0.3" stroke-dasharray="1,1"/>
    </svg>`
    }
];

// Catálogo completo
export const TRIM_LIBRARY: TrimItem[] = [
    ...BUTTONS,
    ...ZIPPERS,
    ...CLOSURES,
    ...LABELS,
    ...DECORATIVE
];

// Agrupar por categoria
export const TRIM_BY_CATEGORY = {
    buttons: BUTTONS,
    zippers: ZIPPERS,
    closures: CLOSURES,
    labels: LABELS,
    decorative: DECORATIVE,
    stitches: STITCH_TYPES
};

// Labels traduzidos
export const CATEGORY_LABELS: Record<string, string> = {
    buttons: 'Botões',
    zippers: 'Zíperes',
    closures: 'Fechos',
    labels: 'Etiquetas',
    decorative: 'Decorativos',
    stitches: 'Costuras'
};

export default TRIM_LIBRARY;
