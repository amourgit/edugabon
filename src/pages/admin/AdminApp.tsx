import React from 'react';
import { Home, ShieldCheck } from 'lucide-react';

interface AdminAppProps {
  onBackToPublic: () => void;
}

export default function AdminApp({ onBackToPublic }: AdminAppProps) {
  return (
    <div className="w-full min-h-screen bg-[#070c1a] text-white flex flex-col justify-center items-center p-6 text-center">
      <div className="max-w-md bg-slate-950/60 p-8 rounded-2xl border border-white/5 space-y-4">
        <ShieldCheck className="w-12 h-12 text-blue-400 mx-auto" />
        <h2 className="text-xl font-black">Espace Direction Générale</h2>
        <p className="text-xs text-gray-400 leading-relaxed">
          Pour gérer les dossiers d'inscription des élèves, valider les profils d'enseignants ou émettre les règlements Airtel Money, connectez-vous d'abord à votre espace privé via l'accueil.
        </p>
        <button onClick={onBackToPublic} className="w-full py-2.5 bg-[#0a52be] hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5">
          <Home className="w-4 h-4" />
          <span>Aller à l'accueil pour se connecter</span>
        </button>
      </div>
    </div>
  );
}
