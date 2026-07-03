import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';

interface EventPageProps {
  onSelectEvent: (id: string) => void;
}

export default function EventsHomePage({ onSelectEvent }: EventPageProps) {
  return (
    <div className="w-full min-h-screen bg-[#070c1a] text-white flex flex-col justify-center items-center p-6 text-center">
      <div className="max-w-md bg-slate-950/60 p-8 rounded-2xl border border-white/5 space-y-4">
        <Calendar className="w-12 h-12 text-emerald-400 mx-auto" />
        <h2 className="text-xl font-black">Événements EDUGABON</h2>
        <p className="text-xs text-gray-400 leading-relaxed">
          Participez à nos webinaires gratuits sur l'orientation scolaire, la préparation aux examens du brevet et baccalauréat au Gabon.
        </p>
        <button
          onClick={() => onSelectEvent('webinaire-bac-2026')}
          className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer"
        >
          <span>Voir le webinaire d'orientation</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
