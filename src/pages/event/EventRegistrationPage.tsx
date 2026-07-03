import React, { useState } from 'react';
import { ArrowLeft, CheckCircle } from 'lucide-react';

interface EventRegistrationPageProps {
  onBack: () => void;
  onSubmitSuccess: (receiptId: string) => void;
}

export default function EventRegistrationPage({ onBack, onSubmitSuccess }: EventRegistrationPageProps) {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitSuccess(`EVT-REC-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div className="w-full min-h-screen bg-[#070c1a] text-white flex flex-col justify-center items-center p-6 text-center">
      <div className="max-w-md w-full bg-slate-950/60 p-8 rounded-2xl border border-white/5 space-y-5 text-left">
        <button onClick={onBack} className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white mb-2 cursor-pointer">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Retour</span>
        </button>

        <h2 className="text-md font-bold text-white uppercase tracking-wider">Inscription Atelier Gratuit</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-400">Votre Adresse Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ex: parent@edugabon.ga"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
            />
          </div>

          <button type="submit" className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl text-center cursor-pointer">
            Confirmer l'inscription gratuite
          </button>
        </form>
      </div>
    </div>
  );
}
