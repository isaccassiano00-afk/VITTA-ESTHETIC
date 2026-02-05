import React, { useState } from 'react';
import { Mail, Lock, User, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

interface RegisterProps {
  onLogin: () => void;
}

const Register: React.FC<RegisterProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simula delay de API
    setTimeout(() => {
      setIsLoading(false);
      onLogin(); // Auto login após cadastro
      navigate('/');
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({...formData, [e.target.name]: e.target.value});
  }

  return (
    <div className="flex h-screen w-full bg-vitta-bg">
      {/* Left Side - Branding (Same as Login for consistency) */}
      <div className="hidden lg:flex w-1/2 bg-vitta-sidebar relative items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/20 z-10"></div>
        <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop')", // Different image for variety
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}></div>
        
        <div className="relative z-20 text-center p-12">
          <h1 className="text-5xl font-bold tracking-widest text-white font-serif mb-4">
            VITTA <br/>
            <span className="text-xl font-light text-vitta-secondary tracking-[0.3em]">ESTHETIC</span>
          </h1>
          <p className="text-vitta-text/80 text-lg max-w-md mx-auto mt-6 font-light">
            Junte-se a milhares de profissionais que transformaram a gestão de seus negócios.
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 sm:p-12 lg:p-24 bg-white relative">
        <div className="w-full max-w-md space-y-8 animate-[fadeIn_0.5s_ease-out]">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-vitta-sidebar font-serif">Crie sua conta</h2>
            <p className="mt-2 text-sm text-gray-500">Preencha os dados abaixo para começar.</p>
          </div>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nome do Estabelecimento</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User size={18} className="text-gray-400" />
                  </div>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-vitta-secondary focus:border-vitta-secondary sm:text-sm transition-all bg-gray-50 focus:bg-white"
                    placeholder="Ex: Vitta Spa"
                  />
                </div>
            </div>

            <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Profissional</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail size={18} className="text-gray-400" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-vitta-secondary focus:border-vitta-secondary sm:text-sm transition-all bg-gray-50 focus:bg-white"
                    placeholder="contato@exemplo.com"
                  />
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
                    <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock size={18} className="text-gray-400" />
                    </div>
                    <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        required
                        value={formData.password}
                        onChange={handleChange}
                        className="block w-full pl-10 pr-10 py-3 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-vitta-secondary focus:border-vitta-secondary sm:text-sm transition-all bg-gray-50 focus:bg-white"
                        placeholder="Mín. 8 caracteres"
                    />
                    </div>
                </div>
                <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">Confirmar</label>
                    <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock size={18} className="text-gray-400" />
                    </div>
                    <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showPassword ? "text" : "password"}
                        required
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="block w-full pl-10 pr-10 py-3 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-vitta-secondary focus:border-vitta-secondary sm:text-sm transition-all bg-gray-50 focus:bg-white"
                        placeholder="Repita a senha"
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

            <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="terms"
                    name="terms"
                    type="checkbox"
                    required
                    className="focus:ring-vitta-secondary h-4 w-4 text-vitta-sidebar border-gray-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="terms" className="font-medium text-gray-700">Eu concordo com os <a href="#" className="text-vitta-primary hover:underline">Termos de Serviço</a> e <a href="#" className="text-vitta-primary hover:underline">Política de Privacidade</a>.</label>
                </div>
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-vitta-sidebar hover:bg-vitta-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-vitta-sidebar transition-all shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                  <span className="flex items-center gap-2">
                    Criar Conta <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
            </button>
            
            <div className="text-center text-sm mt-6">
              <span className="text-gray-500">Já tem uma conta? </span>
              <Link to="/login" className="font-bold text-vitta-sidebar hover:text-vitta-primary transition-colors">
                Fazer login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;