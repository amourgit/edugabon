import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Plus, 
  ChevronRight, 
  Lock, 
  ShieldCheck, 
  Smartphone, 
  Download, 
  Trash2, 
  HelpCircle,
  Laptop,
  CheckCircle2,
  Globe,
  Bell,
  Sun,
  Moon,
  Monitor,
  ExternalLink
} from 'lucide-react';
import { useAuth } from '../../providers/AuthProvider';

export default function SettingsTab() {
  const { user } = useAuth();
  const [activeSubTab, setActiveSubTab] = useState<'compte' | 'notifications' | 'securite' | 'preferences' | 'enfants' | 'confidentialite'>('compte');
  
  // Interactive states for mock settings
  const [theme, setTheme] = useState<'clair' | 'sombre' | 'systeme'>('clair');
  const [language, setLanguage] = useState<'fr' | 'en' | 'es'>('fr');
  const [twoFactor, setTwoFactor] = useState(true);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [smsNotifs, setSmsNotifs] = useState(true);
  const [pushNotifs, setPushNotifs] = useState(true);

  // Profile data
  const userAvatar = user?.avatar || 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=150&h=150&q=80';
  const userName = user?.name || 'Mme. Ndong';
  const userEmail = user?.email || 'mme.ndong@email.com';

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-[#071630] tracking-tight">Paramètres</h1>
        <p className="text-xs text-slate-400 font-bold">Gérez votre compte, vos préférences et les paramètres de l'application</p>
      </div>

      {/* Nav Sub-Tabs pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
        {[
          { id: 'compte', label: 'Mon compte' },
          { id: 'notifications', label: 'Notifications' },
          { id: 'securite', label: 'Sécurité' },
          { id: 'preferences', label: 'Préférences' },
          { id: 'enfants', label: 'Enfants' },
          { id: 'confidentialite', label: 'Confidentialité' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer shrink-0 ${
              activeSubTab === tab.id
                ? 'bg-blue-50 text-[#1a56db] border border-blue-100'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50 border border-transparent'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Settings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* ==================== LEFT COLUMN ==================== */}
        <div className="space-y-6">
          
          {/* Card 1: Informations du compte */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-5">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">
              Informations du compte
            </h3>

            <div className="flex items-center gap-4">
              <div className="relative">
                <img 
                  src={userAvatar} 
                  alt={userName} 
                  className="w-16 h-16 rounded-full object-cover border-2 border-slate-100"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
              </div>

              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <h4 className="text-sm font-black text-[#071630]">{userName}</h4>
                  <span className="w-4 h-4 bg-green-50 text-green-600 rounded-full flex items-center justify-center text-[9px] font-bold">
                    ✓
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Parent</p>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-xs text-slate-600 font-bold">
                <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="truncate">{userEmail}</span>
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-600 font-bold">
                <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                  <Phone className="w-4 h-4" />
                </div>
                <span>+241 06 12 34 56</span>
              </div>
            </div>

            <button 
              onClick={() => alert("Fonctionnalité d'édition du profil bientôt disponible")}
              className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200/50 text-[#071630] text-xs font-black rounded-xl transition-all cursor-pointer"
            >
              Modifier le profil
            </button>
          </div>

          {/* Card 2: Mes enfants */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">
                Mes enfants
              </h3>
              <button 
                onClick={() => alert("Ajouter un nouvel enfant à l'espace")}
                className="text-[10px] text-blue-600 hover:text-blue-700 font-black flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Ajouter un enfant</span>
              </button>
            </div>

            <div className="space-y-3">
              
              {/* Child 1: Kevin */}
              <div className="p-4 border border-slate-50 rounded-2xl flex items-center justify-between hover:border-slate-100 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <img 
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80" 
                    alt="Kevin" 
                    className="w-10 h-10 rounded-full object-cover border border-slate-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0 leading-tight space-y-0.5">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-black text-[#071630]">Kevin NDONG</h4>
                      <span className="bg-green-50 text-green-600 text-[8px] font-black px-1 rounded uppercase">
                        Actif
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-bold">CM2 • Collège - 5ème</p>
                    <p className="text-[9px] text-slate-500 font-medium">ÉCOLE: Collège Sainte-Marie</p>
                    <p className="text-[9px] text-slate-400 font-mono">ID Élève : EDU-2024-001</p>
                  </div>
                </div>
                <ChevronRight className="w-4.5 h-4.5 text-slate-300 group-hover:text-slate-500 transition-colors" />
              </div>

              {/* Child 2: Emma */}
              <div className="p-4 border border-slate-50 rounded-2xl flex items-center justify-between hover:border-slate-100 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <img 
                    src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&h=100&q=80" 
                    alt="Emma" 
                    className="w-10 h-10 rounded-full object-cover border border-slate-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0 leading-tight space-y-0.5">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-black text-[#071630]">Emma NDONG</h4>
                      <span className="bg-slate-100 text-slate-500 text-[8px] font-black px-1 rounded uppercase">
                        Inactif
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-bold">Primaire • CM2</p>
                    <p className="text-[9px] text-slate-500 font-medium">ÉCOLE: École Saint-Pierre</p>
                    <p className="text-[9px] text-slate-400 font-mono">ID Élève : EDU-2024-002</p>
                  </div>
                </div>
                <ChevronRight className="w-4.5 h-4.5 text-slate-300 group-hover:text-slate-500 transition-colors" />
              </div>

            </div>
          </div>

          {/* Card 3: Préférences d'affichage */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">
              Préférences d'affichage
            </h3>

            {/* Theme selection */}
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-600 block">Thème</label>
              <p className="text-[10px] text-slate-400 font-bold">Choisissez votre thème préféré</p>
              <div className="grid grid-cols-3 gap-2 pt-1">
                <button 
                  onClick={() => setTheme('clair')}
                  className={`py-2 px-3 rounded-xl border flex items-center justify-center gap-1.5 text-xs font-black transition-all cursor-pointer ${
                    theme === 'clair'
                      ? 'border-[#1a56db] text-[#1a56db] bg-blue-50/20'
                      : 'border-gray-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>Clair</span>
                </button>

                <button 
                  onClick={() => setTheme('sombre')}
                  className={`py-2 px-3 rounded-xl border flex items-center justify-center gap-1.5 text-xs font-black transition-all cursor-pointer ${
                    theme === 'sombre'
                      ? 'border-[#1a56db] text-[#1a56db] bg-blue-50/20'
                      : 'border-gray-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span>Sombre</span>
                </button>

                <button 
                  onClick={() => setTheme('systeme')}
                  className={`py-2 px-3 rounded-xl border flex items-center justify-center gap-1.5 text-xs font-black transition-all cursor-pointer ${
                    theme === 'systeme'
                      ? 'border-[#1a56db] text-[#1a56db] bg-blue-50/20'
                      : 'border-gray-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>Système</span>
                </button>
              </div>
            </div>

            {/* Language dropdown selection */}
            <div className="space-y-2 pt-2">
              <label className="text-[11px] font-black text-slate-600 block">Langue</label>
              <p className="text-[10px] text-slate-400 font-bold">Langue de l'interface</p>
              <select 
                value={language}
                onChange={(e: any) => setLanguage(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-700 outline-none cursor-pointer focus:border-[#1a56db]"
              >
                <option value="fr">Français</option>
                <option value="en">English</option>
                <option value="es">Español</option>
              </select>
            </div>
          </div>

        </div>

        {/* ==================== RIGHT COLUMN ==================== */}
        <div className="space-y-6">
          
          {/* Card 4: Sécurité du compte */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">
              Sécurité du compte
            </h3>

            <div className="divide-y divide-gray-100">
              
              {/* Option 1: Mot de passe */}
              <div className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 shrink-0 mt-0.5">
                    <Lock className="w-4.5 h-4.5" />
                  </div>
                  <div className="leading-tight">
                    <h4 className="text-xs font-black text-[#071630]">Mot de passe</h4>
                    <p className="text-[10px] text-slate-400 font-bold mt-0.5">Dernière modification il y a 2 mois</p>
                  </div>
                </div>

                <button 
                  onClick={() => alert("Modification du mot de passe")}
                  className="px-4 py-2 border border-gray-200 hover:border-gray-300 text-[#071630] rounded-xl text-[10px] font-black transition-colors cursor-pointer"
                >
                  Modifier
                </button>
              </div>

              {/* Option 2: 2FA Double auth */}
              <div className="py-3.5 flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 shrink-0 mt-0.5">
                    <ShieldCheck className="w-4.5 h-4.5" />
                  </div>
                  <div className="leading-tight">
                    <h4 className="text-xs font-black text-[#071630]">Authentification à deux facteurs</h4>
                    <p className="text-[10px] text-slate-400 font-bold mt-0.5">Sécurisez votre compte avec un code à usage unique</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-green-600 font-extrabold bg-green-50 px-1.5 py-0.5 rounded">Active</span>
                  <button 
                    onClick={() => setTwoFactor(!twoFactor)}
                    className={`w-10 h-6.5 rounded-full p-1 transition-colors cursor-pointer ${
                      twoFactor ? 'bg-[#1a56db]' : 'bg-slate-200'
                    }`}
                  >
                    <div className={`bg-white w-4.5 h-4.5 rounded-full shadow-sm transition-transform ${
                      twoFactor ? 'translate-x-3.5' : 'translate-x-0'
                    }`} />
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Card 5: Sessions actives */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">
                  Sessions actives
                </h3>
                <p className="text-[10px] text-slate-400 font-bold">Vous êtes connecté sur 2 appareils</p>
              </div>
              <button 
                onClick={() => alert("Liste complète des terminaux connectés")}
                className="text-[10px] text-blue-600 hover:text-blue-700 font-black cursor-pointer"
              >
                Voir tout
              </button>
            </div>

            <div className="space-y-3">
              
              {/* Session 1: Chrome Windows */}
              <div className="p-3 bg-slate-50/50 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                    </svg>
                  </div>
                  <div className="min-w-0 leading-tight">
                    <h4 className="text-xs font-black text-[#071630]">Chrome - Windows</h4>
                    <p className="text-[10px] text-slate-400 font-bold mt-0.5">
                      Libreville, Gabon • <span className="text-green-600 font-black">Actif maintenant</span>
                    </p>
                  </div>
                </div>

                <button className="text-slate-400 hover:text-slate-600 p-1">
                  •••
                </button>
              </div>

              {/* Session 2: iPhone 13 */}
              <div className="p-3 bg-slate-50/50 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 leading-tight">
                    <h4 className="text-xs font-black text-[#071630]">iPhone 13 - iOS</h4>
                    <p className="text-[10px] text-slate-400 font-bold mt-0.5">
                      Libreville, Gabon • Il y a 2 heures
                    </p>
                  </div>
                </div>

                <button className="text-slate-400 hover:text-slate-600 p-1">
                  •••
                </button>
              </div>

            </div>
          </div>

          {/* Card 6: Préférences de communication */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">
              Préférences de communication
            </h3>

            <div className="space-y-4">
              
              {/* Option 1: Email */}
              <div className="flex items-center justify-between gap-4">
                <div className="leading-tight">
                  <h4 className="text-xs font-black text-[#071630]">Email</h4>
                  <p className="text-[10px] text-slate-400 font-bold mt-0.5">Recevoir les notifications par email</p>
                </div>
                <button 
                  onClick={() => setEmailNotifs(!emailNotifs)}
                  className={`w-10 h-6.5 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                    emailNotifs ? 'bg-[#1a56db]' : 'bg-slate-200'
                  }`}
                >
                  <div className={`bg-white w-4.5 h-4.5 rounded-full shadow-sm transition-transform ${
                    emailNotifs ? 'translate-x-3.5' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {/* Option 2: SMS */}
              <div className="flex items-center justify-between gap-4">
                <div className="leading-tight">
                  <h4 className="text-xs font-black text-[#071630]">SMS</h4>
                  <p className="text-[10px] text-slate-400 font-bold mt-0.5">Recevoir les notifications par SMS</p>
                </div>
                <button 
                  onClick={() => setSmsNotifs(!smsNotifs)}
                  className={`w-10 h-6.5 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                    smsNotifs ? 'bg-[#1a56db]' : 'bg-slate-200'
                  }`}
                >
                  <div className={`bg-white w-4.5 h-4.5 rounded-full shadow-sm transition-transform ${
                    smsNotifs ? 'translate-x-3.5' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {/* Option 3: Push */}
              <div className="flex items-center justify-between gap-4">
                <div className="leading-tight">
                  <h4 className="text-xs font-black text-[#071630]">Notifications push</h4>
                  <p className="text-[10px] text-slate-400 font-bold mt-0.5">Recevoir les notifications push</p>
                </div>
                <button 
                  onClick={() => setPushNotifs(!pushNotifs)}
                  className={`w-10 h-6.5 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                    pushNotifs ? 'bg-[#1a56db]' : 'bg-slate-200'
                  }`}
                >
                  <div className={`bg-white w-4.5 h-4.5 rounded-full shadow-sm transition-transform ${
                    pushNotifs ? 'translate-x-3.5' : 'translate-x-0'
                  }`} />
                </button>
              </div>

            </div>
          </div>

          {/* Card 7: Gestion des données */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">
              Gestion des données
            </h3>

            <div className="space-y-3">
              
              {/* Item 1: Download my data */}
              <div className="p-3.5 border border-slate-50 hover:bg-slate-50/30 rounded-2xl flex items-center justify-between gap-3">
                <div className="leading-tight">
                  <h4 className="text-xs font-black text-[#071630]">Télécharger mes données</h4>
                  <p className="text-[10px] text-slate-400 font-bold mt-0.5">Obtenez une copie de vos données</p>
                </div>
                <button 
                  onClick={() => alert("Téléchargement des données démarré")}
                  className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100/80 flex items-center justify-center cursor-pointer shrink-0 transition-colors"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>

              {/* Item 2: Export children data */}
              <div className="p-3.5 border border-slate-50 hover:bg-slate-50/30 rounded-2xl flex items-center justify-between gap-3">
                <div className="leading-tight">
                  <h4 className="text-xs font-black text-[#071630]">Exporter les données de mon enfant</h4>
                  <p className="text-[10px] text-slate-400 font-bold mt-0.5">Exportez les bulletins et relevés scolaires</p>
                </div>
                <button 
                  onClick={() => alert("Téléchargement du dossier scolaire de vos enfants")}
                  className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100/80 flex items-center justify-center cursor-pointer shrink-0 transition-colors"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>

              {/* Item 3: Delete account */}
              <div className="p-3.5 border border-red-50 hover:bg-red-50/10 rounded-2xl flex items-center justify-between gap-3">
                <div className="leading-tight">
                  <h4 className="text-xs font-black text-red-600">Supprimer mon compte</h4>
                  <p className="text-[10px] text-slate-400 font-bold mt-0.5">Supprimer définitivement votre compte</p>
                </div>
                <button 
                  onClick={() => alert("Pour supprimer votre compte parent, veuillez contacter la direction d'EDUGABON.")}
                  className="w-9 h-9 rounded-xl bg-red-50 text-red-600 hover:bg-red-100/80 flex items-center justify-center cursor-pointer shrink-0 transition-colors"
                >
                  <Trash2 className="w-4.5 h-4.5" />
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Bottom green help box */}
      <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-4.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 shrink-0">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div className="space-y-0.5 leading-tight">
            <h4 className="text-xs font-black text-emerald-950">Besoin d'aide pour vos paramètres ?</h4>
            <p className="text-[11px] text-emerald-700 font-bold">Consultez notre centre d'aide ou contactez notre support.</p>
          </div>
        </div>

        <button className="px-4 py-2.5 bg-[#00a852] hover:bg-[#009245] text-white text-[11px] font-black rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm shrink-0 self-start sm:self-center">
          <span>Centre d'aide</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
}
