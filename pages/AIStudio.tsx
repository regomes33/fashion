import React, { useState, useRef, useEffect } from 'react';
import aiService, {
    AIGenerationResult,
    AIMessage,
    PROMPT_TIPS,
    PROMPT_KEYWORDS,
    FASHION_PROMPT_TEMPLATES
} from '../services/aiService';

type Mode = 'chat' | 'generate' | 'gallery';

export const AIStudio: React.FC = () => {
    const [mode, setMode] = useState<Mode>('generate');
    const [prompt, setPrompt] = useState('');
    const [style, setStyle] = useState<'realistic' | 'sketch' | 'technical' | 'artistic'>('realistic');
    const [generating, setGenerating] = useState(false);
    const [generations, setGenerations] = useState<AIGenerationResult[]>([]);
    const [selectedImage, setSelectedImage] = useState<AIGenerationResult | null>(null);
    const [chatMessages, setChatMessages] = useState<AIMessage[]>([]);
    const [chatInput, setChatInput] = useState('');
    const [sending, setSending] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);

    // Scroll para última mensagem
    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [chatMessages]);

    // Gerar imagem
    const handleGenerate = async () => {
        if (!prompt.trim()) return;

        setGenerating(true);
        try {
            const result = await aiService.generateImage({
                text: prompt,
                style
            });
            setGenerations(prev => [result, ...prev]);
            setSelectedImage(result);
        } catch (error) {
            console.error('Erro na geração:', error);
        } finally {
            setGenerating(false);
        }
    };

    // Gerar variações
    const handleGenerateVariations = async () => {
        if (!selectedImage) return;

        setGenerating(true);
        try {
            const variations = await aiService.generateVariations(selectedImage.prompt, 4);
            setGenerations(prev => [...variations, ...prev]);
        } catch (error) {
            console.error('Erro nas variações:', error);
        } finally {
            setGenerating(false);
        }
    };

    // Enviar mensagem no chat
    const handleSendMessage = async () => {
        if (!chatInput.trim()) return;

        const userMessage: AIMessage = {
            id: 'msg-' + Date.now(),
            role: 'user',
            content: chatInput,
            timestamp: new Date()
        };

        setChatMessages(prev => [...prev, userMessage]);
        setChatInput('');
        setSending(true);

        try {
            const response = await aiService.chat(chatInput, chatMessages);
            setChatMessages(prev => [...prev, response]);
        } catch (error) {
            console.error('Erro no chat:', error);
        } finally {
            setSending(false);
        }
    };

    // Aplicar sugestão ao prompt
    const applySuggestion = (suggestion: string) => {
        setPrompt(prev => prev ? `${prev}, ${suggestion}` : suggestion);
    };

    return (
        <div className="flex-1 flex flex-col bg-gradient-to-br from-purple-950 via-[#111317] to-[#111317] text-white pb-24 lg:pb-0 min-h-screen">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-black/30 backdrop-blur-xl border-b border-white/10 p-4 lg:px-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="size-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                            <span className="material-symbols-outlined">auto_awesome</span>
                        </div>
                        <div>
                            <h1 className="font-bold text-xl">Sofia IA</h1>
                            <p className="text-xs text-purple-300">Assistente de Criação</p>
                        </div>
                    </div>

                    {/* Mode Toggle */}
                    <div className="flex bg-white/10 rounded-xl p-1">
                        {[
                            { id: 'generate', label: 'Gerar', icon: 'auto_fix' },
                            { id: 'chat', label: 'Chat', icon: 'chat' },
                            { id: 'gallery', label: 'Galeria', icon: 'collections' }
                        ].map(m => (
                            <button
                                key={m.id}
                                onClick={() => setMode(m.id as Mode)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${mode === m.id
                                        ? 'bg-white/20 text-white'
                                        : 'text-white/60 hover:text-white'
                                    }`}
                            >
                                <span className="material-symbols-outlined text-lg">{m.icon}</span>
                                <span className="hidden sm:inline text-sm">{m.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 p-4 lg:p-8 overflow-y-auto">
                {mode === 'generate' && (
                    <div className="max-w-5xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Painel de Geração */}
                            <div className="space-y-4">
                                {/* Prompt Input */}
                                <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
                                    <label className="block text-sm font-bold text-purple-300 uppercase mb-3">
                                        Descreva sua criação
                                    </label>
                                    <textarea
                                        value={prompt}
                                        onChange={(e) => setPrompt(e.target.value)}
                                        placeholder="Ex: vestido midi elegante, tecido fluido, cor azul petróleo, decote V, manga longa bufante..."
                                        rows={4}
                                        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-purple-500 resize-none"
                                    />

                                    {/* Estilo */}
                                    <div className="mt-4">
                                        <label className="block text-xs font-bold text-purple-300 uppercase mb-2">Estilo de Imagem</label>
                                        <div className="flex gap-2">
                                            {[
                                                { id: 'realistic', label: 'Realista', icon: 'photo_camera' },
                                                { id: 'sketch', label: 'Croqui', icon: 'gesture' },
                                                { id: 'technical', label: 'Técnico', icon: 'architecture' },
                                                { id: 'artistic', label: 'Artístico', icon: 'palette' }
                                            ].map(s => (
                                                <button
                                                    key={s.id}
                                                    onClick={() => setStyle(s.id as any)}
                                                    className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-xl transition-all ${style === s.id
                                                            ? 'bg-purple-500/30 border border-purple-500'
                                                            : 'bg-white/5 border border-white/10 hover:bg-white/10'
                                                        }`}
                                                >
                                                    <span className="material-symbols-outlined">{s.icon}</span>
                                                    <span className="text-xs">{s.label}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Botão Gerar */}
                                    <button
                                        onClick={handleGenerate}
                                        disabled={generating || !prompt.trim()}
                                        className="w-full mt-4 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl transition-all hover:from-purple-500 hover:to-pink-500 disabled:opacity-50 flex items-center justify-center gap-3"
                                    >
                                        {generating ? (
                                            <>
                                                <span className="material-symbols-outlined animate-spin">progress_activity</span>
                                                Gerando...
                                            </>
                                        ) : (
                                            <>
                                                <span className="material-symbols-outlined">auto_awesome</span>
                                                Gerar Croqui
                                            </>
                                        )}
                                    </button>
                                </div>

                                {/* Dicas */}
                                <div className="bg-white/5 rounded-2xl border border-white/10 p-4">
                                    <h4 className="text-xs font-bold text-purple-300 uppercase mb-3 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-sm">lightbulb</span>
                                        Dicas de Prompt
                                    </h4>
                                    <ul className="space-y-2 text-sm text-white/70">
                                        {PROMPT_TIPS.slice(0, 4).map((tip, i) => (
                                            <li key={i} className="flex items-start gap-2">
                                                <span className="text-purple-400">•</span>
                                                {tip}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Sugestões Rápidas */}
                                <div className="bg-white/5 rounded-2xl border border-white/10 p-4">
                                    <h4 className="text-xs font-bold text-purple-300 uppercase mb-3">Adicionar ao Prompt</h4>

                                    <div className="space-y-3">
                                        <div>
                                            <p className="text-[10px] uppercase text-white/50 mb-1">Silhuetas</p>
                                            <div className="flex flex-wrap gap-1">
                                                {PROMPT_KEYWORDS.silhouettes.slice(0, 6).map(s => (
                                                    <button key={s} onClick={() => applySuggestion(s)} className="px-2 py-1 bg-white/10 hover:bg-purple-500/30 rounded text-xs transition-colors">
                                                        {s}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase text-white/50 mb-1">Tecidos</p>
                                            <div className="flex flex-wrap gap-1">
                                                {PROMPT_KEYWORDS.fabrics.slice(0, 6).map(f => (
                                                    <button key={f} onClick={() => applySuggestion(f)} className="px-2 py-1 bg-white/10 hover:bg-purple-500/30 rounded text-xs transition-colors">
                                                        {f}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase text-white/50 mb-1">Cores</p>
                                            <div className="flex flex-wrap gap-1">
                                                {PROMPT_KEYWORDS.colors.slice(0, 6).map(c => (
                                                    <button key={c} onClick={() => applySuggestion(c)} className="px-2 py-1 bg-white/10 hover:bg-purple-500/30 rounded text-xs transition-colors">
                                                        {c}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Área de Preview */}
                            <div className="space-y-4">
                                {selectedImage ? (
                                    <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
                                        <div className="aspect-[3/4] bg-black/30 relative">
                                            <img
                                                src={selectedImage.imageUrl}
                                                alt="Geração"
                                                className="w-full h-full object-cover"
                                            />
                                            {generating && (
                                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                                    <div className="text-center">
                                                        <span className="material-symbols-outlined text-4xl text-purple-400 animate-spin">progress_activity</span>
                                                        <p className="mt-2 text-sm text-white/70">Gerando...</p>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-4">
                                            <p className="text-sm text-white/70 mb-4">{selectedImage.prompt}</p>
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={handleGenerateVariations}
                                                    disabled={generating}
                                                    className="flex-1 py-2 bg-purple-600/30 border border-purple-500 text-purple-300 rounded-lg font-medium hover:bg-purple-600/50 transition-colors flex items-center justify-center gap-2"
                                                >
                                                    <span className="material-symbols-outlined text-lg">tune</span>
                                                    Variações
                                                </button>
                                                <button className="flex-1 py-2 bg-white/10 border border-white/20 rounded-lg font-medium hover:bg-white/20 transition-colors flex items-center justify-center gap-2">
                                                    <span className="material-symbols-outlined text-lg">download</span>
                                                    Baixar
                                                </button>
                                                <button className="py-2 px-3 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-colors">
                                                    <span className="material-symbols-outlined text-lg">forward</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="bg-white/5 rounded-2xl border border-white/10 p-8 aspect-[3/4] flex flex-col items-center justify-center text-center">
                                        <div className="size-20 rounded-full bg-purple-500/20 flex items-center justify-center mb-4">
                                            <span className="material-symbols-outlined text-4xl text-purple-400">auto_awesome</span>
                                        </div>
                                        <h3 className="text-xl font-bold mb-2">Crie sua Visão</h3>
                                        <p className="text-white/60 max-w-xs">
                                            Descreva a peça que você imagina e a Sofia IA vai criar um croqui para você.
                                        </p>
                                    </div>
                                )}

                                {/* Thumbnails de gerações recentes */}
                                {generations.length > 0 && (
                                    <div>
                                        <h4 className="text-xs font-bold text-white/50 uppercase mb-2">Gerações Recentes</h4>
                                        <div className="flex gap-2 overflow-x-auto pb-2">
                                            {generations.slice(0, 8).map(gen => (
                                                <button
                                                    key={gen.id}
                                                    onClick={() => setSelectedImage(gen)}
                                                    className={`shrink-0 size-16 rounded-lg overflow-hidden border-2 transition-all ${selectedImage?.id === gen.id
                                                            ? 'border-purple-500'
                                                            : 'border-transparent hover:border-white/30'
                                                        }`}
                                                >
                                                    <img src={gen.imageUrl} alt="" className="w-full h-full object-cover" />
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {mode === 'chat' && (
                    <div className="max-w-2xl mx-auto flex flex-col h-[calc(100vh-200px)]">
                        {/* Mensagens */}
                        <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                            {chatMessages.length === 0 && (
                                <div className="text-center py-12">
                                    <div className="size-16 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
                                        <span className="material-symbols-outlined text-3xl text-purple-400">chat</span>
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">Olá! Sou a Sofia</h3>
                                    <p className="text-white/60 max-w-sm mx-auto mb-6">
                                        Posso ajudar você a criar croquis incríveis. Me conte o que você tem em mente!
                                    </p>
                                    <div className="flex flex-wrap justify-center gap-2">
                                        {['Quero criar um vestido', 'Me ajude com cores', 'Sugestões de tecidos'].map(s => (
                                            <button
                                                key={s}
                                                onClick={() => { setChatInput(s); }}
                                                className="px-4 py-2 bg-white/10 border border-white/20 rounded-full text-sm hover:bg-purple-500/30 transition-colors"
                                            >
                                                {s}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {chatMessages.map(msg => (
                                <div
                                    key={msg.id}
                                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`max-w-[80%] rounded-2xl p-4 ${msg.role === 'user'
                                            ? 'bg-purple-600 text-white'
                                            : 'bg-white/10 text-white'
                                        }`}>
                                        {msg.role === 'assistant' && (
                                            <div className="flex items-center gap-2 mb-2 text-purple-300">
                                                <span className="material-symbols-outlined text-sm">auto_awesome</span>
                                                <span className="text-xs font-bold">Sofia</span>
                                            </div>
                                        )}
                                        <p className="whitespace-pre-line">{msg.content}</p>
                                        {msg.imageUrl && (
                                            <img src={msg.imageUrl} alt="" className="mt-3 rounded-lg max-w-full" />
                                        )}
                                    </div>
                                </div>
                            ))}

                            {sending && (
                                <div className="flex justify-start">
                                    <div className="bg-white/10 rounded-2xl p-4">
                                        <div className="flex items-center gap-2 text-purple-300">
                                            <span className="material-symbols-outlined text-sm animate-pulse">auto_awesome</span>
                                            <span className="text-sm">Sofia está digitando...</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div ref={chatEndRef} />
                        </div>

                        {/* Input */}
                        <div className="flex gap-3">
                            <input
                                type="text"
                                value={chatInput}
                                onChange={(e) => setChatInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                placeholder="Digite sua mensagem..."
                                className="flex-1 px-5 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/40 focus:outline-none focus:border-purple-500"
                            />
                            <button
                                onClick={handleSendMessage}
                                disabled={sending || !chatInput.trim()}
                                className="px-6 bg-purple-600 hover:bg-purple-500 text-white rounded-2xl transition-colors disabled:opacity-50"
                            >
                                <span className="material-symbols-outlined">send</span>
                            </button>
                        </div>
                    </div>
                )}

                {mode === 'gallery' && (
                    <div className="max-w-5xl mx-auto">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold">Suas Criações</h2>
                            <span className="text-sm text-white/60">{generations.length} imagens</span>
                        </div>

                        {generations.length > 0 ? (
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                                {generations.map(gen => (
                                    <div
                                        key={gen.id}
                                        onClick={() => { setSelectedImage(gen); setMode('generate'); }}
                                        className="group cursor-pointer rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:border-purple-500 transition-all"
                                    >
                                        <div className="aspect-[3/4] relative">
                                            <img src={gen.imageUrl} alt="" className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                                                <p className="text-xs text-white/80 line-clamp-2">{gen.prompt}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <div className="size-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                                    <span className="material-symbols-outlined text-3xl text-white/40">collections</span>
                                </div>
                                <h3 className="text-lg font-bold text-white/60 mb-2">Nenhuma criação ainda</h3>
                                <p className="text-white/40 mb-4">Comece gerando seu primeiro croqui!</p>
                                <button
                                    onClick={() => setMode('generate')}
                                    className="px-6 py-3 bg-purple-600 text-white rounded-xl font-medium"
                                >
                                    Começar a Criar
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AIStudio;
