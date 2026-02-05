import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simula delay de API
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
      navigate('/');
    }, 1000);
  };

  return (
    <div className="flex h-screen w-full bg-vitta-bg">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex w-1/2 bg-vitta-sidebar relative items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/20 z-10"></div>
        <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070&auto=format&fit=crop')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}></div>
        
        <div className="relative z-20 text-center p-12">
          <h1 className="text-5xl font-bold tracking-widest text-white font-serif mb-4">
            VITTA <br/>
            <span className="text-xl font-light text-vitta-secondary tracking-[0.3em]">ESTHETIC</span>
          </h1>
          <p className="text-vitta-text/80 text-lg max-w-md mx-auto mt-6 font-light">
            Gestão inteligente para espaços de beleza e bem-estar.
            Elegância em cada detalhe.
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 sm:p-12 lg:p-24 bg-white relative">
        <div className="w-full max-w-md space-y-8 animate-[fadeIn_0.5s_ease-out]">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-vitta-sidebar font-serif">Bem-vindo de volta</h2>
            <p className="mt-2 text-sm text-gray-500">Por favor, insira seus dados para entrar.</p>
          </div>

          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail size={18} className="text-gray-400" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-vitta-secondary focus:border-vitta-secondary sm:text-sm transition-all bg-gray-50 focus:bg-white"
                    placeholder="voce@exemplo.com"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">Senha</label>
                  <a href="#" className="text-xs font-medium text-vitta-primary hover:text-vitta-sidebar">
                    Esqueceu a senha?
                  </a>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock size={18} className="text-gray-400" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 pr-10 py-3 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-vitta-secondary focus:border-vitta-secondary sm:text-sm transition-all bg-gray-50 focus:bg-white"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-vitta-sidebar hover:bg-vitta-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-vitta-sidebar transition-all shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                  <span className="flex items-center gap-2">
                    Entrar <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
              </button>
            </div>
            
            <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-400">ou</span>
                </div>
            </div>

            <div className="text-center text-sm">
              <span className="text-gray-500">Não tem uma conta? </span>
              <Link to="/register" className="font-bold text-vitta-sidebar hover:text-vitta-primary transition-colors">
                Cadastre-se gratuitamente
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;