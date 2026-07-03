import React from 'react';
import { Calendar, Users, ArrowLeft, ArrowRight } from 'lucide-react';

interface EventDetailPageProps {
  onBack: () => void;
  onGoToRegister: (id: string) => void;
}

export default function EventDetailPage({ onBack, onGoToRegister }: EventDetailPageProps) {
  return (
    <div className="w-full min-h-screen bg-[#070c1a] text-white flex flex-col justify-center items-center p-6 text-center">
      <div className="max-w-md bg-slate-950/60 p-8 rounded-2xl border border-white/5 space-y-5 text-left">
        <button onClick={onBack} className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white mb-2 cursor-pointer">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Retour</span>
        </button>

        <div className="space-y-1">
          <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Webinaire Orientation</span>
          <h2 className="text-lg font-black text-white">Comment aider votre enfant à réussir son BAC en 2026 ?</h2>
        </div>

        <p className="text-xs text-gray-300 leading-relaxed">
          Un échange exclusif de 2 heures animé par des inspecteurs d'académie et nos meilleurs professeurs certifiés pour décrypter les épreuves et la méthodologie de révision.
        </p>

        <div className="flex gap-4 text-xs text-gray-400">
          <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-emerald-400" /> Samedi 11 Juillet, 15h</span>
          <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-emerald-400" /> Gratuit</span>
        </div>

        <button
          onClick={() => onGoToRegister('webinaire-bac-2026')}
          className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer"
        >
          <span>S'inscrire Gratuitement</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
