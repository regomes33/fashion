import React, { useState } from 'react';
import { authService } from '../services/api';

interface LoginProps {
    onLogin: (user: any) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [forgotPassword, setForgotPassword] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await authService.login(email, password);
            if (response.success && response.data) {
                localStorage.setItem('auth_token', response.data.token);
                localStorage.setItem('user', JSON.stringify(response.data.user));
                onLogin(response.data.user);
            } else {
                setError(response.error || 'Erro ao fazer login');
            }
        } catch (err) {
            setError('Erro de conexão. Tente novamente.');
        } finally {
            setLoading(false);
        }
    };

    const handleForgotPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) {
            setError('Digite seu email');
            return;
        }
        setLoading(true);
        // Simular envio de email
        await new Promise(resolve => setTimeout(resolve, 1500));
        setLoading(false);
        alert('Se o email existir em nossa base, você receberá um link para redefinir sua senha.');
        setForgotPassword(false);
    };

    return (
        <div className="min-h-screen flex">
            {/* Lado Esquerdo - Formulário */}
            <div className="flex-1 flex items-center justify-center p-8 bg-white">
                <div className="w-full max-w-md">
                    {/* Logo */}
                    <div className="flex items-center gap-3 mb-8">
                        <div className="size-12 rounded-xl bg-gradient-to-br from-[#1fad96] to-[#0f6b8a] flex items-center justify-center">
                            <span className="material-symbols-outlined text-white text-2xl">auto_awesome</span>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-800">Fashion360</h1>
                            <p className="text-xs text-gray-500 uppercase tracking-widest">Plataforma de Moda</p>
                        </div>
                    </div>

                    {forgotPassword ? (
                        /* Formulário Recuperar Senha */
                        <form onSubmit={handleForgotPassword}>
                            <h2 className="text-xl font-bold text-gray-800 mb-2">Recuperar Senha</h2>
                            <p className="text-gray-500 mb-6">Digite seu email para receber um link de recuperação.</p>

                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">mail</span>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="seu@email.com"
                                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#1fad96] focus:ring-2 focus:ring-[#1fad96]/20"
                                    />
                                </div>
                            </div>

                            {error && (
                                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm flex items-center gap-2">
                                    <span className="material-symbols-outlined text-lg">error</span>
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3 bg-[#1fad96] hover:bg-[#18957f] text-white font-bold rounded-xl transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {loading && <span className="material-symbols-outlined animate-spin">sync</span>}
                                Enviar Link
                            </button>

                            <button
                                type="button"
                                onClick={() => setForgotPassword(false)}
                                className="w-full mt-4 py-3 text-gray-600 hover:text-gray-800 font-medium transition-colors"
                            >
                                Voltar ao Login
                            </button>
                        </form>
                    ) : (
                        /* Formulário Login */
                        <form onSubmit={handleSubmit}>
                            <h2 className="text-xl font-bold text-gray-800 mb-2">Bem-vindo de volta!</h2>
                            <p className="text-gray-500 mb-6">Entre com suas credenciais para continuar.</p>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">mail</span>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="seu@email.com"
                                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#1fad96] focus:ring-2 focus:ring-[#1fad96]/20"
                                    />
                                </div>
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Senha</label>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">lock</span>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#1fad96] focus:ring-2 focus:ring-[#1fad96]/20"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                    >
                                        <span className="material-symbols-outlined">
                                            {showPassword ? 'visibility_off' : 'visibility'}
                                        </span>
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center justify-between mb-6">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" className="size-4 rounded border-gray-300 text-[#1fad96] focus:ring-[#1fad96]" />
                                    <span className="text-sm text-gray-600">Lembrar de mim</span>
                                </label>
                                <button
                                    type="button"
                                    onClick={() => setForgotPassword(true)}
                                    className="text-sm text-[#1fad96] hover:underline"
                                >
                                    Esqueci minha senha
                                </button>
                            </div>

                            {error && (
                                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm flex items-center gap-2">
                                    <span className="material-symbols-outlined text-lg">error</span>
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3 bg-[#1fad96] hover:bg-[#18957f] text-white font-bold rounded-xl transition-colors disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg shadow-[#1fad96]/30"
                            >
                                {loading && <span className="material-symbols-outlined animate-spin">sync</span>}
                                Entrar
                            </button>

                            {/* Credenciais de teste */}
                            <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
                                <p className="text-xs text-gray-500 uppercase font-bold mb-2">Credenciais de Teste:</p>
                                <p className="text-sm text-gray-600">Email: <code className="bg-gray-200 px-1 rounded">admin@fashion360.com</code></p>
                                <p className="text-sm text-gray-600">Senha: <code className="bg-gray-200 px-1 rounded">123456</code></p>
                            </div>
                        </form>
                    )}
                </div>
            </div>

            {/* Lado Direito - Visual */}
            <div className="hidden lg:flex flex-1 bg-gradient-to-br from-[#1fad96] via-[#0f6b8a] to-[#17191c] items-center justify-center p-12 relative overflow-hidden">
                {/* Padrão de fundo */}
                <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                    backgroundSize: '40px 40px'
                }} />

                <div className="relative text-white text-center max-w-lg">
                    <h2 className="text-4xl font-bold mb-4">Do Design ao Lucro</h2>
                    <p className="text-lg text-white/80 mb-8">
                        Gerencie todo o ciclo produtivo da moda em uma única plataforma integrada.
                    </p>

                    <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                            <span className="material-symbols-outlined text-3xl mb-2">palette</span>
                            <p className="text-sm font-medium">Criação</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                            <span className="material-symbols-outlined text-3xl mb-2">precision_manufacturing</span>
                            <p className="text-sm font-medium">Produção</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                            <span className="material-symbols-outlined text-3xl mb-2">payments</span>
                            <p className="text-sm font-medium">Lucro</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
