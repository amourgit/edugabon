import React from 'react';
import logoEdugabon from '@/assets/logo-edugabon.jpg';
import { Mail, Phone, MapPin, ArrowUp } from 'lucide-react';

export default function GlobalFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-slate-950/50 border-t border-white/10 pt-16 pb-8 px-6 md:px-12 text-slate-400">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Col 1: Brand & Bio */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <img
              src={logoEdugabon}
              alt="Logo EDUGABON"
              className="w-8 h-8 rounded-2xl object-cover border border-white/10 shadow-sm"
            />
            <div className="flex items-baseline leading-none">
              <span className="text-lg font-black text-white tracking-tight">EDU</span>
              <span className="text-lg font-black text-indigo-400 tracking-tight ml-0.5">GABON</span>
            </div>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            EDUGABON est le leader du soutien scolaire à domicile à Libreville, certifiant les meilleurs tuteurs pour la réussite de vos enfants.
          </p>
        </div>

        {/* Col 2: Services */}
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Soutien Scolaire</h4>
          <ul className="space-y-2.5 text-sm">
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Cours de Mathématiques</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Cours de Physique-Chimie</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Aide aux devoirs Primaire</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Préparation au BEPC / BAC</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Français & Langues étrangères</a></li>
          </ul>
        </div>

        {/* Col 3: Links */}
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">L’entreprise</h4>
          <ul className="space-y-2.5 text-sm">
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Qui sommes-nous ?</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Devenir Enseignant</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Nos Tarifs & Abonnements</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Zone d’intervention</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Mentions Légales</a></li>
          </ul>
        </div>

        {/* Col 4: Contact info */}
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Contact & Siège</h4>
          <ul className="space-y-3.5 text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
              <span>Boulevard Triomphal, Libreville, Gabon (Face Sénat)</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-indigo-400 shrink-0" />
              <span>+241 077 45 89 12 / +241 066 12 34 56</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
              <span>contact@edugabon.ga</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-xs text-slate-500">
          © 2026 EDUGABON. Tous droits réservés. Agrément Ministériel n°491/MENFC.
        </span>
        <button
          onClick={scrollToTop}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white text-xs font-semibold border border-white/5 transition-all cursor-pointer"
        >
          <span>Retour en haut</span>
          <ArrowUp className="w-3 h-3" />
        </button>
      </div>
    </footer>
  );
}
