import React from 'react';
import { useNavigate } from 'react-router-dom';
import logoEdugabon from '@/assets/logo-edugabon.jpg';
import { 
  Lock, 
  ShieldCheck, 
  Headphones, 
  Search, 
  MessageSquare,
  ArrowRight,
  Sparkles,
  HelpCircle
} from 'lucide-react';

export default function LogoutSuccessPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans flex flex-col justify-between select-none">
      
      {/* 1. Header Topbar */}
      <header className="h-[72px] bg-white border-b border-gray-100 flex items-center justify-between px-6 md:px-8 shrink-0">
        {/* Brand logo */}
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigate('/')}>
          <img
            src={logoEdugabon}
            alt="Logo EDUGABON"
            className="w-9 h-9 rounded-2xl object-cover border border-gray-200 shadow-sm"
          />
          <div className="flex flex-col leading-none">
            <div className="flex items-baseline font-black tracking-tight text-xl">
              <span className="text-[#071630]">EDU</span>
              <span className="text-[#00a852] ml-0.5">GABON</span>
            </div>
            <span className="text-[9px] text-[#00a852] font-extrabold uppercase tracking-widest mt-0.5">
              Cours à Domicile
            </span>
          </div>
        </div>

        {/* Action icons & Se connecter button */}
        <div className="flex items-center gap-5">
          <button className="p-2 hover:bg-slate-50 text-slate-500 hover:text-[#071630] rounded-xl transition-colors cursor-pointer hidden sm:inline-block">
            <Search className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-slate-50 text-slate-500 hover:text-[#071630] rounded-xl transition-colors cursor-pointer relative hidden sm:inline-block">
            <MessageSquare className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
          </button>
          
          <button 
            onClick={() => navigate('/auth')}
            className="px-5 py-2.5 border border-gray-200 hover:border-gray-300 text-[#071630] hover:bg-slate-50 rounded-xl text-xs font-black transition-all cursor-pointer shadow-sm"
          >
            Se connecter
          </button>
        </div>
      </header>

      {/* 2. Main Content Wrapper */}
      <main className="flex-1 py-12 px-4 flex flex-col items-center justify-center text-center space-y-8">
        
        {/* Confetti + Green Check circle */}
        <div className="relative flex items-center justify-center">
          {/* Decorative colored circular dot vectors */}
          <span className="absolute w-2.5 h-2.5 rounded-full bg-blue-400 -top-8 -left-8 animate-bounce" />
          <span className="absolute w-1.5 h-1.5 rounded-full bg-emerald-400 -top-4 left-10" />
          <span className="absolute w-2 h-2 rounded-full bg-yellow-400 -bottom-3 -left-12" />
          <span className="absolute w-1.5 h-1.5 rounded-full bg-purple-400 bottom-6 -right-10" />
          <span className="absolute w-2.5 h-2.5 rounded-full bg-orange-400 -top-1 right-12 animate-pulse" />
          <span className="absolute w-1 h-1 rounded-full bg-emerald-500 top-10 -right-6" />
          <span className="absolute w-2 h-2 rounded-full bg-red-400 -bottom-8 right-6" />

          {/* Main Success Check Circle */}
          <div className="w-20 h-20 rounded-full bg-[#00a852] flex items-center justify-center text-white shadow-xl shadow-emerald-500/15 border-4 border-white">
            <svg className="w-10 h-10 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        {/* Title and Subtitle */}
        <div className="space-y-1.5">
          <h1 className="text-2xl md:text-3xl font-black text-[#071630] tracking-tight">
            Vous êtes déconnecté
          </h1>
          <p className="text-sm text-slate-500 font-bold">
            À bientôt sur EDUGABON !
          </p>
        </div>

        {/* Success Alert Banner Box */}
        <div className="w-full max-w-xl bg-[#f0fdf4] border border-[#bbf7d0] rounded-2xl p-4 flex gap-3 text-left shadow-sm">
          <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600 shrink-0">
            <svg className="w-4.5 h-4.5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="space-y-0.5 leading-tight">
            <h4 className="text-xs font-black text-emerald-950">Vous avez été déconnecté avec succès.</h4>
            <p className="text-[11px] text-emerald-700 font-semibold">Merci d'avoir utilisé notre plateforme.</p>
          </div>
        </div>

        {/* Main interactive panel "Que pouvez-vous faire ensuite ?" */}
        <div className="w-full max-w-xl bg-white border border-gray-100 rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.015)] space-y-5">
          <h3 className="text-[11px] font-black text-slate-800 text-left uppercase tracking-wider">
            Que pouvez-vous faire ensuite ?
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Card 1: Se reconnecter */}
            <div className="p-4 border border-gray-50 bg-slate-50/40 rounded-2xl flex flex-col items-center text-center justify-between space-y-4 min-h-[175px]">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                <Lock className="w-4.5 h-4.5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-[11px] font-black text-[#071630]">Se reconnecter</h4>
                <p className="text-[9px] text-slate-400 font-bold leading-relaxed">
                  Accédez à votre espace parent en toute sécurité.
                </p>
              </div>
              <button 
                onClick={() => navigate('/auth')}
                className="w-full py-2 bg-[#1a56db] hover:bg-[#1546b8] text-white rounded-xl text-[10px] font-black cursor-pointer transition-colors shadow-sm"
              >
                Se connecter
              </button>
            </div>

            {/* Card 2: À propos d'EDUGABON */}
            <div className="p-4 border border-gray-50 bg-slate-50/40 rounded-2xl flex flex-col items-center text-center justify-between space-y-4 min-h-[175px]">
              <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                <ShieldCheck className="w-4.5 h-4.5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-[11px] font-black text-[#071630]">À propos d'EDUGABON</h4>
                <p className="text-[9px] text-slate-400 font-bold leading-relaxed">
                  Découvrez notre plateforme et nos services.
                </p>
              </div>
              <button 
                onClick={() => navigate('/')}
                className="w-full py-2 border border-indigo-100 hover:border-indigo-200 text-indigo-600 bg-white hover:bg-indigo-50/10 rounded-xl text-[10px] font-black cursor-pointer transition-all"
              >
                En savoir plus
              </button>
            </div>

            {/* Card 3: Besoin d'aide ? */}
            <div className="p-4 border border-gray-50 bg-slate-50/40 rounded-2xl flex flex-col items-center text-center justify-between space-y-4 min-h-[175px]">
              <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                <Headphones className="w-4.5 h-4.5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-[11px] font-black text-[#071630]">Besoin d'aide ?</h4>
                <p className="text-[9px] text-slate-400 font-bold leading-relaxed">
                  Notre équipe est disponible pour vous accompagner.
                </p>
              </div>
              <button 
                onClick={() => navigate('/contact')}
                className="w-full py-2 border border-purple-100 hover:border-purple-200 text-purple-600 bg-white hover:bg-purple-50/10 rounded-xl text-[10px] font-black cursor-pointer transition-all"
              >
                Contacter le support
              </button>
            </div>

          </div>
        </div>

      </main>

      {/* 3. Footer */}
      <footer className="text-[10px] text-slate-400 font-bold text-center py-6 border-t border-gray-100 shrink-0 bg-white">
        © 2024 EDUGABON S.A.R.L - Libreville • Tous droits réservés.
      </footer>

    </div>
  );
}
