// Biblioteca de Partes de Roupas para Desenho Técnico
// Componentes SVG pré-definidos para arrastar e compor

export interface GarmentPart {
  id: string;
  name: string;
  namePt: string;
  category: 'necklines' | 'sleeves' | 'collars' | 'pockets' | 'cuffs' | 'closures' | 'hems' | 'details' | 'bodice' | 'skirts' | 'silhouettes' | 'pants' | 'blouses' | 'dresses';
  svg: string;
  flatSvg?: string; // Representation for flat pattern view
  defaultSpecs?: Record<string, string>; // Default measurements/properties
  width: number;
  height: number;
  attachPoints?: { x: number; y: number; type: string }[];
}

// ==================== DECOTES ====================

export const NECKLINES: GarmentPart[] = [
  {
    id: 'neckline-v',
    name: 'V-Neck',
    namePt: 'Decote V',
    category: 'necklines',
    width: 100,
    height: 60,
    svg: `<svg viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 0 L 50 55 L 100 0" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'neckline-round',
    name: 'Round Neck',
    namePt: 'Decote Redondo',
    category: 'necklines',
    width: 100,
    height: 40,
    svg: `<svg viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 0 Q 50 45 100 0" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'neckline-square',
    name: 'Square Neck',
    namePt: 'Decote Quadrado',
    category: 'necklines',
    width: 100,
    height: 40,
    svg: `<svg viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 0 L 0 35 L 100 35 L 100 0" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'neckline-boat',
    name: 'Boat Neck',
    namePt: 'Decote Canoa',
    category: 'necklines',
    width: 120,
    height: 20,
    svg: `<svg viewBox="0 0 120 20" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 10 Q 60 0 120 10" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'neckline-sweetheart',
    name: 'Sweetheart',
    namePt: 'Coração',
    category: 'necklines',
    width: 100,
    height: 50,
    svg: `<svg viewBox="0 0 100 50" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 0 Q 0 30 25 40 Q 50 50 50 35 Q 50 50 75 40 Q 100 30 100 0" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'neckline-halter',
    name: 'Halter',
    namePt: 'Frente Única',
    category: 'necklines',
    width: 80,
    height: 80,
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 80 L 15 40 L 40 0 L 65 40 L 80 80" fill="none" stroke="currentColor" stroke-width="1"/>
      <line x1="40" y1="0" x2="40" y2="-20" stroke="currentColor" stroke-width="1"/>
    </svg>`
  }
];

// ==================== MANGAS ====================

export const SLEEVES: GarmentPart[] = [
  {
    id: 'sleeve-short',
    name: 'Short Sleeve',
    namePt: 'Manga Curta',
    category: 'sleeves',
    width: 60,
    height: 50,
    svg: `<svg viewBox="0 0 60 50" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 0 Q 10 -5 30 -5 Q 50 -5 60 0 L 55 45 Q 30 50 5 45 Z" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'sleeve-long',
    name: 'Long Sleeve',
    namePt: 'Manga Longa',
    category: 'sleeves',
    width: 50,
    height: 120,
    svg: `<svg viewBox="0 0 50 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 0 Q 10 -5 25 -5 Q 40 -5 50 0 L 45 115 Q 25 120 5 115 Z" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'sleeve-34',
    name: '3/4 Sleeve',
    namePt: 'Manga 3/4',
    category: 'sleeves',
    width: 50,
    height: 80,
    svg: `<svg viewBox="0 0 50 80" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 0 Q 10 -5 25 -5 Q 40 -5 50 0 L 45 75 Q 25 80 5 75 Z" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'sleeve-puff',
    name: 'Puff Sleeve',
    namePt: 'Manga Bufante',
    category: 'sleeves',
    width: 70,
    height: 60,
    svg: `<svg viewBox="0 0 70 60" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 0 Q -10 20 10 35 Q 35 50 35 55 Q 35 50 60 35 Q 80 20 70 0 Q 50 -5 35 -5 Q 20 -5 0 0" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'sleeve-bell',
    name: 'Bell Sleeve',
    namePt: 'Manga Sino',
    category: 'sleeves',
    width: 80,
    height: 100,
    svg: `<svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M 20 0 Q 30 -5 40 -5 Q 50 -5 60 0 L 80 95 Q 40 100 0 95 Z" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'sleeve-raglan',
    name: 'Raglan Sleeve',
    namePt: 'Manga Raglan',
    category: 'sleeves',
    width: 80,
    height: 120,
    svg: `<svg viewBox="0 0 80 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 30 L 30 0 Q 40 -3 50 0 L 80 30 L 75 115 Q 40 120 5 115 Z" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'sleeve-cap',
    name: 'Cap Sleeve',
    namePt: 'Manga Capa',
    category: 'sleeves',
    width: 50,
    height: 30,
    svg: `<svg viewBox="0 0 50 30" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 0 Q 25 -10 50 0 L 45 25 Q 25 30 5 25 Z" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`
  }
];

// ==================== GOLAS ====================

export const COLLARS: GarmentPart[] = [
  {
    id: 'collar-peter-pan',
    name: 'Peter Pan',
    namePt: 'Gola Peter Pan',
    category: 'collars',
    width: 120,
    height: 40,
    svg: `<svg viewBox="0 0 120 40" xmlns="http://www.w3.org/2000/svg">
      <path d="M 40 40 Q 0 35 0 20 Q 0 5 20 0 L 40 10" fill="none" stroke="currentColor" stroke-width="1"/>
      <path d="M 80 40 Q 120 35 120 20 Q 120 5 100 0 L 80 10" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'collar-shirt',
    name: 'Shirt Collar',
    namePt: 'Gola Social',
    category: 'collars',
    width: 100,
    height: 35,
    svg: `<svg viewBox="0 0 100 35" xmlns="http://www.w3.org/2000/svg">
      <path d="M 30 35 L 0 15 L 15 0 L 35 15 L 50 5 L 65 15 L 85 0 L 100 15 L 70 35" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'collar-mandarin',
    name: 'Mandarin',
    namePt: 'Gola Padre',
    category: 'collars',
    width: 100,
    height: 25,
    svg: `<svg viewBox="0 0 100 25" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="5" width="100" height="20" rx="3" fill="none" stroke="currentColor" stroke-width="1"/>
      <path d="M 45 5 L 45 0 L 55 0 L 55 5" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'collar-polo',
    name: 'Polo Collar',
    namePt: 'Gola Polo',
    category: 'collars',
    width: 100,
    height: 30,
    svg: `<svg viewBox="0 0 100 30" xmlns="http://www.w3.org/2000/svg">
      <path d="M 10 30 L 0 10 L 25 5 L 50 0 L 75 5 L 100 10 L 90 30" fill="none" stroke="currentColor" stroke-width="1"/>
      <line x1="50" y1="0" x2="50" y2="25" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,2"/>
    </svg>`
  },
  {
    id: 'collar-turtle',
    name: 'Turtleneck',
    namePt: 'Gola Alta',
    category: 'collars',
    width: 80,
    height: 40,
    svg: `<svg viewBox="0 0 80 40" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="80" height="40" rx="5" fill="none" stroke="currentColor" stroke-width="1"/>
      <line x1="0" y1="15" x2="80" y2="15" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,2"/>
      <line x1="0" y1="25" x2="80" y2="25" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,2"/>
    </svg>`
  },
  {
    id: 'collar-cowl',
    name: 'Cowl Neck',
    namePt: 'Gola Degagê',
    category: 'collars',
    width: 100,
    height: 50,
    svg: `<svg viewBox="0 0 100 50" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 0 Q 20 40 50 45 Q 80 40 100 0" fill="none" stroke="currentColor" stroke-width="1"/>
      <path d="M 10 5 Q 30 35 50 38 Q 70 35 90 5" fill="none" stroke="currentColor" stroke-width="0.5"/>
    </svg>`
  }
];

// ==================== BOLSOS ====================

export const POCKETS: GarmentPart[] = [
  {
    id: 'pocket-patch',
    name: 'Patch Pocket',
    namePt: 'Bolso Chapado',
    category: 'pockets',
    width: 50,
    height: 60,
    svg: `<svg viewBox="0 0 50 60" xmlns="http://www.w3.org/2000/svg">
      <path d="M 5 10 L 5 55 Q 5 60 10 60 L 40 60 Q 45 60 45 55 L 45 10" fill="none" stroke="currentColor" stroke-width="1"/>
      <line x1="5" y1="10" x2="0" y2="0" stroke="currentColor" stroke-width="0.5"/>
      <line x1="45" y1="10" x2="50" y2="0" stroke="currentColor" stroke-width="0.5"/>
    </svg>`
  },
  {
    id: 'pocket-welt',
    name: 'Welt Pocket',
    namePt: 'Bolso Embutido',
    category: 'pockets',
    width: 60,
    height: 15,
    svg: `<svg viewBox="0 0 60 15" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="60" height="15" fill="none" stroke="currentColor" stroke-width="1"/>
      <line x1="0" y1="7" x2="60" y2="7" stroke="currentColor" stroke-width="0.5"/>
    </svg>`
  },
  {
    id: 'pocket-flap',
    name: 'Flap Pocket',
    namePt: 'Bolso com Pala',
    category: 'pockets',
    width: 55,
    height: 70,
    svg: `<svg viewBox="0 0 55 70" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 15 L 55 15 L 55 65 Q 55 70 50 70 L 5 70 Q 0 70 0 65 Z" fill="none" stroke="currentColor" stroke-width="1"/>
      <path d="M 0 0 L 55 0 L 55 15 L 0 15 Z" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'pocket-cargo',
    name: 'Cargo Pocket',
    namePt: 'Bolso Cargo',
    category: 'pockets',
    width: 60,
    height: 70,
    svg: `<svg viewBox="0 0 60 70" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="60" height="70" fill="none" stroke="currentColor" stroke-width="1"/>
      <rect x="5" y="25" width="50" height="20" fill="none" stroke="currentColor" stroke-width="0.5"/>
      <circle cx="30" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="0.5"/>
    </svg>`
  },
  {
    id: 'pocket-kangaroo',
    name: 'Kangaroo Pocket',
    namePt: 'Bolso Canguru',
    category: 'pockets',
    width: 120,
    height: 60,
    svg: `<svg viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 0 L 0 55 Q 0 60 5 60 L 115 60 Q 120 60 120 55 L 120 0" fill="none" stroke="currentColor" stroke-width="1"/>
      <path d="M 55 0 L 55 55" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,2"/>
      <path d="M 65 0 L 65 55" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,2"/>
    </svg>`
  },
  {
    id: 'pocket-breast',
    name: 'Breast Pocket',
    namePt: 'Bolso Peito',
    category: 'pockets',
    width: 40,
    height: 45,
    svg: `<svg viewBox="0 0 40 45" xmlns="http://www.w3.org/2000/svg">
      <path d="M 5 8 L 5 40 Q 5 45 10 45 L 30 45 Q 35 45 35 40 L 35 8" fill="none" stroke="currentColor" stroke-width="1"/>
      <path d="M 5 8 L 0 0" stroke="currentColor" stroke-width="0.5"/>
      <path d="M 35 8 L 40 0" stroke="currentColor" stroke-width="0.5"/>
    </svg>`
  }
];

// ==================== PUNHOS ====================

export const CUFFS: GarmentPart[] = [
  {
    id: 'cuff-button',
    name: 'Button Cuff',
    namePt: 'Punho Botão',
    category: 'cuffs',
    width: 50,
    height: 20,
    svg: `<svg viewBox="0 0 50 20" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="50" height="20" fill="none" stroke="currentColor" stroke-width="1"/>
      <circle cx="8" cy="10" r="2" fill="none" stroke="currentColor" stroke-width="0.5"/>
    </svg>`
  },
  {
    id: 'cuff-french',
    name: 'French Cuff',
    namePt: 'Punho Duplo',
    category: 'cuffs',
    width: 50,
    height: 40,
    svg: `<svg viewBox="0 0 50 40" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="50" height="40" fill="none" stroke="currentColor" stroke-width="1"/>
      <line x1="0" y1="20" x2="50" y2="20" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,2"/>
      <circle cx="8" cy="10" r="2" fill="none" stroke="currentColor" stroke-width="0.5"/>
      <circle cx="8" cy="30" r="2" fill="none" stroke="currentColor" stroke-width="0.5"/>
    </svg>`
  },
  {
    id: 'cuff-ribbed',
    name: 'Ribbed Cuff',
    namePt: 'Punho Ribana',
    category: 'cuffs',
    width: 50,
    height: 25,
    svg: `<svg viewBox="0 0 50 25" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="50" height="25" fill="none" stroke="currentColor" stroke-width="1"/>
      <line x1="5" y1="0" x2="5" y2="25" stroke="currentColor" stroke-width="0.3"/>
      <line x1="10" y1="0" x2="10" y2="25" stroke="currentColor" stroke-width="0.3"/>
      <line x1="15" y1="0" x2="15" y2="25" stroke="currentColor" stroke-width="0.3"/>
      <line x1="20" y1="0" x2="20" y2="25" stroke="currentColor" stroke-width="0.3"/>
      <line x1="25" y1="0" x2="25" y2="25" stroke="currentColor" stroke-width="0.3"/>
      <line x1="30" y1="0" x2="30" y2="25" stroke="currentColor" stroke-width="0.3"/>
      <line x1="35" y1="0" x2="35" y2="25" stroke="currentColor" stroke-width="0.3"/>
      <line x1="40" y1="0" x2="40" y2="25" stroke="currentColor" stroke-width="0.3"/>
      <line x1="45" y1="0" x2="45" y2="25" stroke="currentColor" stroke-width="0.3"/>
    </svg>`
  }
];

// ==================== BAINHAS ====================

export const HEMS: GarmentPart[] = [
  {
    id: 'hem-straight',
    name: 'Straight Hem',
    namePt: 'Bainha Reta',
    category: 'hems',
    width: 120,
    height: 15,
    svg: `<svg viewBox="0 0 120 15" xmlns="http://www.w3.org/2000/svg">
      <line x1="0" y1="0" x2="120" y2="0" stroke="currentColor" stroke-width="1"/>
      <line x1="0" y1="10" x2="120" y2="10" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,2"/>
    </svg>`
  },
  {
    id: 'hem-curved',
    name: 'Curved Hem',
    namePt: 'Bainha Curva',
    category: 'hems',
    width: 120,
    height: 30,
    svg: `<svg viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 0 Q 60 30 120 0" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'hem-asymmetric',
    name: 'Asymmetric Hem',
    namePt: 'Bainha Assimétrica',
    category: 'hems',
    width: 120,
    height: 40,
    svg: `<svg viewBox="0 0 120 40" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 0 L 40 35 Q 80 40 120 20" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'hem-high-low',
    name: 'High-Low Hem',
    namePt: 'Bainha Mullet',
    category: 'hems',
    width: 120,
    height: 60,
    svg: `<svg viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 20 Q 30 0 60 30 Q 90 60 120 40" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`
  }
];

// ==================== DETALHES ====================

export const DETAILS: GarmentPart[] = [
  {
    id: 'detail-ruffle',
    name: 'Ruffle',
    namePt: 'Babado',
    category: 'details',
    width: 100,
    height: 25,
    svg: `<svg viewBox="0 0 100 25" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 5 Q 5 0 10 5 Q 15 10 20 5 Q 25 0 30 5 Q 35 10 40 5 Q 45 0 50 5 Q 55 10 60 5 Q 65 0 70 5 Q 75 10 80 5 Q 85 0 90 5 Q 95 10 100 5" fill="none" stroke="currentColor" stroke-width="1"/>
      <path d="M 0 15 Q 5 10 10 15 Q 15 20 20 15 Q 25 10 30 15 Q 35 20 40 15 Q 45 10 50 15 Q 55 20 60 15 Q 65 10 70 15 Q 75 20 80 15 Q 85 10 90 15 Q 95 20 100 15" fill="none" stroke="currentColor" stroke-width="0.5"/>
    </svg>`
  },
  {
    id: 'detail-pleat',
    name: 'Pleat',
    namePt: 'Prega',
    category: 'details',
    width: 30,
    height: 80,
    svg: `<svg viewBox="0 0 30 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="10" y1="0" x2="10" y2="80" stroke="currentColor" stroke-width="0.5"/>
      <line x1="15" y1="0" x2="15" y2="80" stroke="currentColor" stroke-width="1"/>
      <line x1="20" y1="0" x2="20" y2="80" stroke="currentColor" stroke-width="0.5"/>
    </svg>`
  },
  {
    id: 'detail-dart',
    name: 'Dart',
    namePt: 'Pence',
    category: 'details',
    width: 20,
    height: 50,
    svg: `<svg viewBox="0 0 20 50" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 0 L 10 45 L 20 0" fill="none" stroke="currentColor" stroke-width="0.5"/>
      <path d="M 10 45 L 10 50" stroke="currentColor" stroke-width="0.5"/>
    </svg>`
  },
  {
    id: 'detail-bow',
    name: 'Bow',
    namePt: 'Laço',
    category: 'details',
    width: 50,
    height: 30,
    svg: `<svg viewBox="0 0 50 30" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="12" cy="15" rx="10" ry="8" fill="none" stroke="currentColor" stroke-width="1"/>
      <ellipse cx="38" cy="15" rx="10" ry="8" fill="none" stroke="currentColor" stroke-width="1"/>
      <circle cx="25" cy="15" r="4" fill="none" stroke="currentColor" stroke-width="1"/>
      <path d="M 22 19 L 20 30" stroke="currentColor" stroke-width="0.5"/>
      <path d="M 28 19 L 30 30" stroke="currentColor" stroke-width="0.5"/>
    </svg>`
  },
  {
    id: 'detail-belt-loop',
    name: 'Belt Loop',
    namePt: 'Passante',
    category: 'details',
    width: 10,
    height: 30,
    svg: `<svg viewBox="0 0 10 30" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="0" width="6" height="30" fill="none" stroke="currentColor" stroke-width="0.5"/>
    </svg>`
  },
  {
    id: 'detail-gathering',
    name: 'Gathering',
    namePt: 'Franzido',
    category: 'details',
    width: 60,
    height: 20,
    svg: `<svg viewBox="0 0 60 20" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 10 Q 5 5 10 10 Q 15 15 20 10 Q 25 5 30 10 Q 35 15 40 10 Q 45 5 50 10 Q 55 15 60 10" fill="none" stroke="currentColor" stroke-width="0.5"/>
      <line x1="0" y1="5" x2="60" y2="5" stroke="currentColor" stroke-width="0.3" stroke-dasharray="2,2"/>
    </svg>`
  }
];

// ==================== CORPETES ====================

export const BODICE: GarmentPart[] = [
  {
    id: 'bodice-front',
    name: 'Front Bodice',
    namePt: 'Corpete Frente',
    category: 'bodice',
    width: 100,
    height: 120,
    svg: `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M 20 0 Q 50 5 80 0 L 95 30 L 100 120 L 0 120 L 5 30 Z" fill="none" stroke="currentColor" stroke-width="1"/>
      <path d="M 40 0 Q 50 15 60 0" fill="none" stroke="currentColor" stroke-width="0.5"/>
      <line x1="50" y1="15" x2="50" y2="100" stroke="currentColor" stroke-width="0.3" stroke-dasharray="3,2"/>
    </svg>`
  },
  {
    id: 'bodice-back',
    name: 'Back Bodice',
    namePt: 'Corpete Costas',
    category: 'bodice',
    width: 100,
    height: 120,
    svg: `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M 20 0 L 80 0 L 95 30 L 100 120 L 0 120 L 5 30 Z" fill="none" stroke="currentColor" stroke-width="1"/>
      <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" stroke-width="0.3" stroke-dasharray="3,2"/>
    </svg>`
  },
  {
    id: 'bodice-corset',
    name: 'Corset',
    namePt: 'Corpete Espartilho',
    category: 'bodice',
    width: 100,
    height: 100,
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M 15 0 Q 50 10 85 0 L 95 40 Q 90 80 100 100 L 0 100 Q 10 80 5 40 Z" fill="none" stroke="currentColor" stroke-width="1"/>
      <line x1="20" y1="10" x2="20" y2="90" stroke="currentColor" stroke-width="0.3"/>
      <line x1="35" y1="5" x2="35" y2="95" stroke="currentColor" stroke-width="0.3"/>
      <line x1="50" y1="10" x2="50" y2="95" stroke="currentColor" stroke-width="0.3"/>
      <line x1="65" y1="5" x2="65" y2="95" stroke="currentColor" stroke-width="0.3"/>
      <line x1="80" y1="10" x2="80" y2="90" stroke="currentColor" stroke-width="0.3"/>
    </svg>`
  }
];

// ==================== SAIAS ====================

export const SKIRTS: GarmentPart[] = [
  {
    id: 'skirt-aline',
    name: 'A-Line Skirt',
    namePt: 'Saia Evasê',
    category: 'skirts',
    width: 120,
    height: 100,
    svg: `<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M 30 0 L 90 0 L 115 95 Q 60 100 5 95 Z" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'skirt-pencil',
    name: 'Pencil Skirt',
    namePt: 'Saia Lápis',
    category: 'skirts',
    width: 80,
    height: 100,
    svg: `<svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M 10 0 L 70 0 L 75 95 Q 40 100 5 95 Z" fill="none" stroke="currentColor" stroke-width="1"/>
      <line x1="40" y1="70" x2="40" y2="95" stroke="currentColor" stroke-width="0.5"/>
    </svg>`
  },
  {
    id: 'skirt-circle',
    name: 'Circle Skirt',
    namePt: 'Saia Godê',
    category: 'skirts',
    width: 150,
    height: 100,
    svg: `<svg viewBox="0 0 150 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M 50 0 L 100 0 Q 150 50 130 95 Q 75 100 20 95 Q 0 50 50 0" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'skirt-pleated',
    name: 'Pleated Skirt',
    namePt: 'Saia Plissada',
    category: 'skirts',
    width: 120,
    height: 100,
    svg: `<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="0" width="80" height="100" fill="none" stroke="currentColor" stroke-width="1"/>
      <line x1="30" y1="0" x2="25" y2="100" stroke="currentColor" stroke-width="0.3"/>
      <line x1="40" y1="0" x2="35" y2="100" stroke="currentColor" stroke-width="0.3"/>
      <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" stroke-width="0.3"/>
      <line x1="60" y1="0" x2="55" y2="100" stroke="currentColor" stroke-width="0.3"/>
      <line x1="70" y1="0" x2="65" y2="100" stroke="currentColor" stroke-width="0.3"/>
      <line x1="80" y1="0" x2="75" y2="100" stroke="currentColor" stroke-width="0.3"/>
      <line x1="90" y1="0" x2="85" y2="100" stroke="currentColor" stroke-width="0.3"/>
    </svg>`
  }
];

// ==================== SILHUETAS ====================

export const SILHOUETTES: GarmentPart[] = [
  {
    id: 'sil-dress-sheath',
    name: 'Sheath Dress',
    namePt: 'Vestido Tubinho',
    category: 'silhouettes',
    width: 200,
    height: 350,
    svg: `<svg viewBox="0 0 200 350" xmlns="http://www.w3.org/2000/svg"><path d="M 50 80 Q 40 90 35 120 L 25 300 Q 25 320 45 320 L 155 320 Q 175 320 175 300 L 165 120 Q 160 90 150 80 L 130 60 Q 100 50 70 60 Z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`
  },
  {
    id: 'sil-shirt-fitted',
    name: 'Fitted Shirt',
    namePt: 'Camisa Social',
    category: 'silhouettes',
    width: 200,
    height: 250,
    svg: `<svg viewBox="0 0 200 250" xmlns="http://www.w3.org/2000/svg"><path d="M 50 60 Q 40 70 35 100 L 35 240 Q 35 250 45 250 L 155 250 Q 165 250 165 240 L 165 100 Q 160 70 150 60 L 130 50 Q 100 40 70 50 Z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`
  },
  {
    id: 'sil-jumpsuit',
    name: 'Jumpsuit',
    namePt: 'Macacão',
    category: 'silhouettes',
    width: 200,
    height: 400,
    svg: `<svg viewBox="0 0 200 400" xmlns="http://www.w3.org/2000/svg"><path d="M 50 60 L 35 120 L 25 250 L 20 380 L 60 380 L 70 250 L 130 250 L 140 380 L 180 380 L 175 250 L 165 120 L 150 60 L 130 50 Q 100 40 70 50 Z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`
  },
  {
    id: 'sil-blazer',
    name: 'Blazer',
    namePt: 'Blazer',
    category: 'silhouettes',
    width: 220,
    height: 250,
    svg: `<svg viewBox="0 0 220 250" xmlns="http://www.w3.org/2000/svg"><path d="M 40 50 L 20 100 L 20 240 L 200 240 L 200 100 L 180 50 L 140 40 Q 110 30 80 40 Z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`
  }
];

// ==================== CATÁLOGO COMPLETO ====================

export const GARMENT_PARTS_LIBRARY: GarmentPart[] = [
  ...NECKLINES,
  ...SLEEVES,
  ...COLLARS,
  ...POCKETS,
  ...CUFFS,
  ...HEMS,
  ...DETAILS,
  ...BODICE,
  ...SKIRTS,
  ...SILHOUETTES
];

export const PARTS_BY_CATEGORY = {
  silhouettes: SILHOUETTES,
  necklines: NECKLINES,
  sleeves: SLEEVES,
  collars: COLLARS,
  pockets: POCKETS,
  cuffs: CUFFS,
  hems: HEMS,
  details: DETAILS,
  bodice: BODICE,
  skirts: SKIRTS
};

export const CATEGORY_LABELS_PARTS: Record<string, string> = {
  silhouettes: 'Silhuetas',
  necklines: 'Decotes',
  sleeves: 'Mangas',
  collars: 'Golas',
  pockets: 'Bolsos',
  cuffs: 'Punhos',
  hems: 'Bainhas',
  details: 'Detalhes',
  bodice: 'Corpetes',
  skirts: 'Saias'
};

export default GARMENT_PARTS_LIBRARY;
