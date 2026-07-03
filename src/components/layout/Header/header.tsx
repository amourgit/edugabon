import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, Menu, ShieldAlert, X, User, LogOut } from 'lucide-react';
import logoEdugabon from '@/assets/logo-edugabon.jpg';
import { useAuth } from '../../providers/AuthProvider';

interface HeaderProps {
  onOpenLogin: () => void;
  onOpenRegister: () => void;
  onGoToDashboard: () => void;
}

export default function Header({ onOpenLogin, onOpenRegister, onGoToDashboard }: HeaderProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="w-full bg-[#070c1a]/80 backdrop-blur-md sticky top-0 z-50 border-b border-white/10 px-4 md:px-8 py-4 flex items-center justify-between">
      {/* Brand Logo */}
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
        <img
          src={logoEdugabon}
          alt="Logo EDUGABON"
          className="w-11 h-11 rounded-2xl object-cover border border-white/10 shadow-sm"
        />
        <div className="flex flex-col">
          <div className="flex items-baseline leading-none">
            <span className="text-xl font-black text-white tracking-tight">EDU</span>
            <span className="text-xl font-black text-indigo-400 tracking-tight ml-0.5">GABON</span>
          </div>
          <span className="text-[10px] text-indigo-400 font-medium uppercase tracking-widest mt-1">
            Cours à domicile • Excellence • Confiance
          </span>
        </div>
      </div>

      {/* Live Badge Status (Middle - Desktop only) */}
      <div className="hidden md:flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-400"></span>
        </span>
        <div className="flex flex-col text-left">
          <span className="text-[10px] font-bold text-white uppercase tracking-wider leading-none">Live</span>
          <span className="text-[9px] text-slate-400 leading-none mt-0.5">Service actif au Gabon</span>
        </div>
      </div>

      {/* Access buttons (Right) */}
      <div className="flex items-center gap-3">
        {user ? (
          <div className="flex items-center gap-2.5">
            <button
              onClick={onGoToDashboard}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-lg shadow-indigo-500/20 cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              <span>Mon Espace ({user.role === 'admin' ? 'Admin' : user.role === 'teacher' ? 'Prof' : 'Parent'})</span>
            </button>
            <button
              onClick={logout}
              title="Déconnexion"
              className="p-2 text-gray-400 hover:text-red-400 rounded-xl bg-white/5 hover:bg-red-500/10 border border-white/5 transition-all cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/auth/login/inscription', { state: { activeTab: 'login' } })}
              className="px-4 py-2 text-xs font-semibold hover:text-indigo-400 transition-colors text-slate-300 cursor-pointer"
            >
              Connexion
            </button>
            <button
              onClick={() => navigate('/auth/login/inscription', { state: { activeTab: 'register' } })}
              className="px-5 py-2 bg-indigo-600 rounded-full text-xs font-semibold shadow-lg shadow-indigo-500/20 hover:bg-indigo-500 transition-all cursor-pointer text-white"
            >
              S'inscrire
            </button>
          </div>
        )}

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 text-white hover:bg-white/5 rounded-lg border border-white/10 transition-all md:hidden"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#070c1a] border-b border-white/10 p-6 flex flex-col gap-4 shadow-2xl z-40 animate-fade-in md:hidden">
          {/* Middle Live Badge info */}
          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-400"></span>
            </span>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white uppercase tracking-wider leading-none">Service Actif</span>
              <span className="text-[10px] text-slate-400 mt-1">Soutien scolaire d'excellence disponible à Libreville, Akanda & Owendo</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 mt-2">
            {user ? (
              <>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onGoToDashboard();
                  }}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-indigo-500/20"
                >
                  Accéder à mon Espace
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    logout();
                  }}
                  className="w-full py-3 bg-white/5 hover:bg-red-500/10 text-red-400 border border-red-500/20 font-bold rounded-xl text-sm transition-all"
                >
                  Déconnexion
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenRegister();
                  }}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-indigo-500/20"
                >
                  Inscrire mon enfant
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenLogin();
                  }}
                  className="w-full py-3 bg-slate-900 border border-white/10 hover:border-indigo-500/30 text-white font-bold rounded-xl text-sm transition-all"
                >
                  Se connecter à mon espace privé
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
