import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="w-full min-h-screen bg-[#070c1a] text-white flex flex-col justify-center items-center p-6">
      <div className="max-w-md w-full bg-slate-950/60 p-8 rounded-2xl border border-white/5 space-y-6 text-left">
        <div className="space-y-1">
          <h2 className="text-xl font-black text-white">Nous Contacter</h2>
          <p className="text-xs text-gray-400">Direction d'EDUGABON — Libreville</p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3 text-sm text-gray-300">
            <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>+241 077 45 89 12</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-300">
            <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>contact@edugabon.ga</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-300">
            <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Boulevard Triomphal, Libreville, Gabon</span>
          </div>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); alert("Message envoyé ! Nous vous répondrons sous 24h."); }} className="space-y-3.5 pt-4 border-t border-white/5">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-400">Nom complet</label>
            <input type="text" required placeholder="Votre nom" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-400">Message</label>
            <textarea required rows={3} placeholder="Votre question..." className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white leading-normal" />
          </div>
          <button type="submit" className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5">
            <Send className="w-3.5 h-3.5" />
            <span>Envoyer le Message</span>
          </button>
        </form>
      </div>
    </div>
  );
}
