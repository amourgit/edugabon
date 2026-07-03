import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Lock, 
  Construction, 
  ArrowLeft,
  GraduationCap
} from 'lucide-react';

interface PlaceholderTabProps {
  title: string;
}

export default function PlaceholderTab({ title }: PlaceholderTabProps) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-3xl p-10 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)] text-center max-w-2xl mx-auto my-8 space-y-6">
      <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto text-3xl font-black shadow-sm">
        ✨
      </div>
      
      <div className="space-y-2">
        <h3 className="text-xl font-black text-[#071630] tracking-tight">{title}</h3>
        <p className="text-xs text-slate-400 font-bold max-w-md mx-auto leading-relaxed">
          Cette section de l'espace parent est en cours de finalisation par nos équipes pédagogiques et techniques pour vous offrir une expérience optimale.
        </p>
      </div>

      <div className="pt-2">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-wider">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Prochainement disponible
        </span>
      </div>

      <button 
        onClick={() => navigate('/espace-parent/dashboard')}
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a56db] hover:bg-[#1546b8] text-white text-xs font-black rounded-xl transition-all shadow-md shadow-blue-500/10 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Retour au Tableau de bord</span>
      </button>
    </div>
  );
}
