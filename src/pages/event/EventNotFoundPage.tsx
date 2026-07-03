import React from 'react';
import { ArrowLeft, ShieldAlert } from 'lucide-react';

interface EventNotFoundPageProps {
  onBack: () => void;
}

export default function EventNotFoundPage({ onBack }: EventNotFoundPageProps) {
  return (
    <div className="w-full min-h-screen bg-[#070c1a] text-white flex flex-col justify-center items-center p-6 text-center">
      <div className="max-w-md bg-slate-950/60 p-8 rounded-2xl border border-white/5 space-y-4">
        <ShieldAlert className="w-12 h-12 text-red-400 mx-auto" />
        <h2 className="text-lg font-black">Événement introuvable</h2>
        <p className="text-xs text-gray-400 leading-relaxed">
          Cet événement a peut-être expiré ou a été annulé par la direction pédagogique d'EDUGABON.
        </p>
        <button onClick={onBack} className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all cursor-pointer">
          Retour aux événements
        </button>
      </div>
    </div>
  );
}
