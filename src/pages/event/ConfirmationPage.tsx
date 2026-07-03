import React from 'react';
import { CheckCircle, Home } from 'lucide-react';

interface ConfirmationPageProps {
  receiptId: string;
  onReturnHome: () => void;
}

export default function ConfirmationPage({ receiptId, onReturnHome }: ConfirmationPageProps) {
  return (
    <div className="w-full min-h-screen bg-[#070c1a] text-white flex flex-col justify-center items-center p-6 text-center">
      <div className="max-w-md bg-slate-950/60 p-8 rounded-2xl border border-white/5 space-y-4">
        <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto" />
        <h2 className="text-xl font-black">Inscription Validée !</h2>
        <p className="text-xs text-gray-400 leading-relaxed">
          Votre place a été réservée avec succès. Vous recevrez le lien de connexion Zoom par email quelques heures avant l’événement.
        </p>
        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
          <span className="text-[10px] text-gray-400 font-bold uppercase block">Numéro d’invitation</span>
          <span className="text-sm font-mono text-emerald-400 block mt-1 font-bold">{receiptId || "INV-9410"}</span>
        </div>
        <button onClick={onReturnHome} className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5">
          <Home className="w-4 h-4" />
          <span>Retourner à l’accueil</span>
        </button>
      </div>
    </div>
  );
}
