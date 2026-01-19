// Serviço de IA Generativa para Criação de Moda
// Gera variações de croquis, cores e estampas com prompts

export interface AIPrompt {
    text: string;
    style?: 'realistic' | 'sketch' | 'technical' | 'artistic';
    garmentType?: string;
    colors?: string[];
    fabric?: string;
    details?: string[];
}

export interface AIGenerationResult {
    id: string;
    prompt: string;
    imageUrl: string;
    thumbnailUrl?: string;
    style: string;
    createdAt: Date;
    variations?: AIGenerationResult[];
}

export interface AIConversation {
    id: string;
    messages: AIMessage[];
    createdAt: Date;
}

export interface AIMessage {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    imageUrl?: string;
    timestamp: Date;
}

// Prompts de exemplo para moda
export const FASHION_PROMPT_TEMPLATES = {
    dress: {
        formal: 'vestido longo elegante, tecido fluido, decote {neckline}, cor {color}',
        casual: 'vestido midi casual, estampa {pattern}, manga {sleeve}, confortável',
        party: 'vestido de festa, brilho, decote {neckline}, silhueta {silhouette}'
    },
    blouse: {
        classic: 'blusa clássica, gola {collar}, manga {sleeve}, cor {color}',
        modern: 'blusa moderna, assimétrica, detalhe {detail}, tecido {fabric}',
        romantic: 'blusa romântica, renda, laço, delicada, cor {color}'
    },
    pants: {
        classic: 'calça social reta, vincos, cor {color}, cintura {waist}',
        casual: 'calça jeans, corte {cut}, lavagem {wash}',
        wide: 'calça pantalona, fluida, cintura alta, cor {color}'
    },
    jacket: {
        blazer: 'blazer estruturado, lapela {lapel}, cor {color}, botões {buttons}',
        casual: 'jaqueta bomber, ribanas, cor {color}, bolsos',
        leather: 'jaqueta de couro, zíperes, rebites, rock'
    }
};

// Dicas para engenharia de prompts
export const PROMPT_TIPS = [
    'Use frases curtas separadas por vírgulas',
    'Especifique cores por nome (azul marinho, vermelho vivo)',
    'Evite termos genéricos como "bonito" ou "elegante demais"',
    'Descreva silhuetas: evasê, sereia, reto, A-line',
    'Mencione tecidos: seda, linho, algodão, veludo',
    'Inclua detalhes: botões, zíperes, pregas, drapeado'
];

// Palavras-chave por categoria
export const PROMPT_KEYWORDS = {
    silhouettes: ['evasê', 'sereia', 'reto', 'A-line', 'tubinho', 'godê', 'trapézio', 'amplo'],
    necklines: ['V', 'redondo', 'quadrado', 'canoa', 'ombro a ombro', 'gola alta', 'decote nas costas'],
    sleeves: ['curta', 'longa', '3/4', 'bufante', 'sino', 'raglan', 'japonesa', 'sem manga'],
    fabrics: ['seda', 'linho', 'algodão', 'veludo', 'cetim', 'renda', 'tule', 'jeans', 'couro'],
    colors: ['preto', 'branco', 'azul marinho', 'vermelho', 'nude', 'verde esmeralda', 'rosa blush', 'dourado'],
    patterns: ['floral', 'listras', 'xadrez', 'geométrico', 'animal print', 'tie-dye', 'poá'],
    details: ['laço', 'pregas', 'drapeado', 'franzido', 'bordado', 'pedraria', 'babado', 'fenda']
};

// Imagens de exemplo para demonstração (mockadas)
const MOCK_GENERATED_IMAGES = [
    'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
    'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400',
    'https://images.unsplash.com/photo-1485968579169-a6d388e6a005?w=400'
];

// Simular geração de imagem (em produção, usar API real)
const simulateImageGeneration = async (prompt: string): Promise<string> => {
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 2000));
    return MOCK_GENERATED_IMAGES[Math.floor(Math.random() * MOCK_GENERATED_IMAGES.length)];
};

export const aiService = {
    // Gerar imagem a partir de prompt
    async generateImage(prompt: AIPrompt): Promise<AIGenerationResult> {
        const fullPrompt = this.buildPrompt(prompt);
        const imageUrl = await simulateImageGeneration(fullPrompt);

        return {
            id: 'gen-' + Date.now(),
            prompt: fullPrompt,
            imageUrl,
            thumbnailUrl: imageUrl,
            style: prompt.style || 'realistic',
            createdAt: new Date()
        };
    },

    // Construir prompt completo
    buildPrompt(prompt: AIPrompt): string {
        const parts: string[] = [prompt.text];

        if (prompt.garmentType) {
            parts.push(prompt.garmentType);
        }

        if (prompt.colors && prompt.colors.length > 0) {
            parts.push(`cores: ${prompt.colors.join(', ')}`);
        }

        if (prompt.fabric) {
            parts.push(`tecido ${prompt.fabric}`);
        }

        if (prompt.details && prompt.details.length > 0) {
            parts.push(prompt.details.join(', '));
        }

        if (prompt.style) {
            const styleMap = {
                realistic: 'foto realista, alta qualidade',
                sketch: 'croqui de moda, desenho artístico',
                technical: 'desenho técnico, plano, vetorial',
                artistic: 'ilustração de moda, estilizado'
            };
            parts.push(styleMap[prompt.style]);
        }

        return parts.join(', ');
    },

    // Gerar variações de uma imagem
    async generateVariations(
        basePrompt: string,
        count: number = 4
    ): Promise<AIGenerationResult[]> {
        const variations: AIGenerationResult[] = [];

        for (let i = 0; i < count; i++) {
            await new Promise(resolve => setTimeout(resolve, 500));
            const imageUrl = MOCK_GENERATED_IMAGES[Math.floor(Math.random() * MOCK_GENERATED_IMAGES.length)];

            variations.push({
                id: 'var-' + Date.now() + '-' + i,
                prompt: basePrompt + ` (variação ${i + 1})`,
                imageUrl,
                style: 'realistic',
                createdAt: new Date()
            });
        }

        return variations;
    },

    // Sugerir prompts baseado em tipo de peça
    suggestPrompts(garmentType: string): string[] {
        const templates = FASHION_PROMPT_TEMPLATES[garmentType as keyof typeof FASHION_PROMPT_TEMPLATES];
        if (!templates) return [];

        return Object.values(templates).map(template => {
            // Substituir placeholders por valores aleatórios
            let prompt = template;
            prompt = prompt.replace('{color}', PROMPT_KEYWORDS.colors[Math.floor(Math.random() * PROMPT_KEYWORDS.colors.length)]);
            prompt = prompt.replace('{neckline}', PROMPT_KEYWORDS.necklines[Math.floor(Math.random() * PROMPT_KEYWORDS.necklines.length)]);
            prompt = prompt.replace('{sleeve}', PROMPT_KEYWORDS.sleeves[Math.floor(Math.random() * PROMPT_KEYWORDS.sleeves.length)]);
            prompt = prompt.replace('{fabric}', PROMPT_KEYWORDS.fabrics[Math.floor(Math.random() * PROMPT_KEYWORDS.fabrics.length)]);
            prompt = prompt.replace('{pattern}', PROMPT_KEYWORDS.patterns[Math.floor(Math.random() * PROMPT_KEYWORDS.patterns.length)]);
            prompt = prompt.replace('{silhouette}', PROMPT_KEYWORDS.silhouettes[Math.floor(Math.random() * PROMPT_KEYWORDS.silhouettes.length)]);
            prompt = prompt.replace('{detail}', PROMPT_KEYWORDS.details[Math.floor(Math.random() * PROMPT_KEYWORDS.details.length)]);
            return prompt;
        });
    },

    // Chat com IA (simulado)
    async chat(message: string, history: AIMessage[]): Promise<AIMessage> {
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Respostas mockadas baseadas em palavras-chave
        let response = '';
        const lowerMessage = message.toLowerCase();

        if (lowerMessage.includes('vestido')) {
            response = 'Ótima escolha! Para vestidos, sugiro especificar:\n• Silhueta (evasê, sereia, reto)\n• Comprimento (curto, midi, longo)\n• Decote (V, ombro a ombro, canoa)\n• Cor ou estampa principal\n\nQuer que eu gere algumas opções?';
        } else if (lowerMessage.includes('blusa') || lowerMessage.includes('camisa')) {
            response = 'Para blusas, considere detalhar:\n• Tipo de gola\n• Comprimento da manga\n• Tecido (seda fluida, algodão estruturado)\n• Detalhes especiais (laço, drapeado, botões)\n\nPosso sugerir algumas combinações!';
        } else if (lowerMessage.includes('cor') || lowerMessage.includes('cores')) {
            response = 'Cores são fundamentais! Algumas dicas:\n• Use nomes descritivos: "azul petróleo" em vez de "azul"\n• Mencione acabamentos: "dourado fosco", "prata brilhante"\n• Combine até 3 cores principais\n\nQual paleta você tem em mente?';
        } else if (lowerMessage.includes('gerar') || lowerMessage.includes('criar')) {
            response = 'Vou gerar algumas opções para você! Por favor, descreva:\n1. Tipo de peça (vestido, blusa, calça...)\n2. Ocasião (festa, casual, trabalho...)\n3. Cores ou estampas desejadas\n4. Silhueta preferida';
        } else {
            response = 'Entendi! Para criar um croqui, me diga:\n• Que tipo de peça você quer criar?\n• Para qual ocasião?\n• Tem alguma referência ou estilo em mente?\n\nQuanto mais detalhes, melhor será o resultado!';
        }

        return {
            id: 'msg-' + Date.now(),
            role: 'assistant',
            content: response,
            timestamp: new Date()
        };
    }
};

export default aiService;
