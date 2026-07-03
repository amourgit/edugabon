import React, { useState } from 'react';
import { 
  Megaphone, 
  BookOpen, 
  Calendar, 
  CreditCard, 
  Info, 
  ChevronRight, 
  Search, 
  ArrowRight, 
  Headphones, 
  Clock,
  MessageSquare,
  AlertCircle
} from 'lucide-react';

interface Announcement {
  id: number;
  category: 'IMPORTANT' | 'PÉDAGOGIQUE' | 'ÉVÉNEMENT' | 'FACTURATION' | 'GÉNÉRAL';
  title: string;
  description: string;
  author: string;
  date: string;
  time: string;
  isNew?: boolean;
}

export default function AnnouncementsTab() {
  const [activeFilter, setActiveFilter] = useState<'Tous' | 'Général' | 'Pédagogique' | 'Événements' | 'Facturation'>('Tous');

  // List of mock announcements matching the UI mockup
  const announcements: Announcement[] = [
    {
      id: 1,
      category: 'IMPORTANT',
      title: 'Réunion parents - 25 Mai 2024',
      description: 'Une réunion de parents est prévue le samedi 25 Mai 2024 à 10h00 dans nos locaux.',
      author: 'Administration',
      date: '20 Mai 2024',
      time: '09h15',
      isNew: true
    },
    {
      id: 2,
      category: 'PÉDAGOGIQUE',
      title: 'Vacances scolaires',
      description: 'Les vacances scolaires débuteront le 18 Juin 2024. Bonnes vacances à tous !',
      author: 'Administration',
      date: '18 Mai 2024',
      time: '11h30',
      isNew: true
    },
    {
      id: 3,
      category: 'ÉVÉNEMENT',
      title: 'Journée portes ouvertes',
      description: 'Nous organisons une journée portes ouvertes le 08 Juin 2024 de 09h à 13h.',
      author: 'Administration',
      date: '16 Mai 2024',
      time: '14h45'
    },
    {
      id: 4,
      category: 'FACTURATION',
      title: 'Paiement 3ème trimestre',
      description: 'Veuillez régler les frais de scolarité du 3ème trimestre avant le 31 Mai 2024.',
      author: 'Administration',
      date: '15 Mai 2024',
      time: '08h20'
    },
    {
      id: 5,
      category: 'GÉNÉRAL',
      title: "Mise à jour de l'application",
      description: 'Une nouvelle mise à jour est disponible avec des améliorations de performance.',
      author: 'Administration',
      date: '12 Mai 2024',
      time: '16h10'
    }
  ];

  // Helper colors for badges and icons
  const getCategoryStyles = (category: string) => {
    switch (category) {
      case 'IMPORTANT':
        return {
          bg: 'bg-amber-50 text-amber-600 border-amber-100',
          dot: 'bg-amber-500',
          iconBg: 'bg-blue-900 text-white', // Admin/important megaphone often in dark blue in mock
          icon: Megaphone
        };
      case 'PÉDAGOGIQUE':
        return {
          bg: 'bg-green-50 text-green-600 border-green-100',
          dot: 'bg-green-500',
          iconBg: 'bg-emerald-500 text-white',
          icon: BookOpen
        };
      case 'ÉVÉNEMENT':
        return {
          bg: 'bg-orange-50 text-orange-600 border-orange-100',
          dot: 'bg-orange-500',
          iconBg: 'bg-amber-500 text-white',
          icon: Calendar
        };
      case 'FACTURATION':
        return {
          bg: 'bg-purple-50 text-purple-600 border-purple-100',
          dot: 'bg-purple-500',
          iconBg: 'bg-purple-600 text-white',
          icon: CreditCard
        };
      case 'GÉNÉRAL':
      default:
        return {
          bg: 'bg-blue-50 text-blue-600 border-blue-100',
          dot: 'bg-blue-500',
          iconBg: 'bg-blue-500 text-white',
          icon: Info
        };
    }
  };

  const filteredAnnouncements = announcements.filter(item => {
    if (activeFilter === 'Tous') return true;
    if (activeFilter === 'Général' && item.category === 'GÉNÉRAL') return true;
    if (activeFilter === 'Pédagogique' && item.category === 'PÉDAGOGIQUE') return true;
    if (activeFilter === 'Événements' && item.category === 'ÉVÉNEMENT') return true;
    if (activeFilter === 'Facturation' && item.category === 'FACTURATION') return true;
    return false;
  });

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-[#071630] tracking-tight">Annonces</h1>
        <p className="text-xs text-slate-400 font-bold">Restez informé des dernières actualités et annonces</p>
      </div>

      {/* Stats Counter Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="bg-white border border-gray-100 p-4 rounded-2xl flex flex-col justify-between space-y-3 shadow-sm">
          <p className="text-[10px] text-slate-400 font-black tracking-wider uppercase">Annonces totales</p>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-[#071630]">32</span>
          </div>
          <span className="text-[10px] text-blue-600 font-extrabold bg-blue-50 px-2 py-0.5 rounded-md w-max">Tous les annonces</span>
        </div>

        {/* Card 2 */}
        <div className="bg-white border border-gray-100 p-4 rounded-2xl flex flex-col justify-between space-y-3 shadow-sm">
          <p className="text-[10px] text-slate-400 font-black tracking-wider uppercase">Annonces non lus</p>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-[#071630]">5</span>
          </div>
          <span className="text-[10px] text-emerald-600 font-extrabold bg-emerald-50 px-2 py-0.5 rounded-md w-max">À lire</span>
        </div>

        {/* Card 3 */}
        <div className="bg-white border border-gray-100 p-4 rounded-2xl flex flex-col justify-between space-y-3 shadow-sm">
          <p className="text-[10px] text-slate-400 font-black tracking-wider uppercase">Catégories actives</p>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-[#071630]">4</span>
          </div>
          <span className="text-[10px] text-cyan-600 font-extrabold bg-cyan-50 px-2 py-0.5 rounded-md w-max">Catégories</span>
        </div>

        {/* Card 4 */}
        <div className="bg-white border border-gray-100 p-4 rounded-2xl flex flex-col justify-between space-y-3 shadow-sm">
          <p className="text-[10px] text-slate-400 font-black tracking-wider uppercase">Annonces importants</p>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-[#071630]">3</span>
          </div>
          <span className="text-[10px] text-red-600 font-extrabold bg-red-50 px-2 py-0.5 rounded-md w-max">Prioritaires</span>
        </div>
      </div>

      {/* Filter Tabs & Sorting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3 border border-gray-100 rounded-2xl shadow-sm">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {(['Tous', 'Général', 'Pédagogique', 'Événements', 'Facturation'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                activeFilter === tab
                  ? 'bg-[#1a56db] text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Sorting option dropdown */}
        <div className="flex items-center gap-2">
          <select className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-700 outline-none cursor-pointer focus:border-[#1a56db]">
            <option>Plus récents</option>
            <option>Plus anciens</option>
            <option>Priorité haute</option>
          </select>
        </div>
      </div>

      {/* Main announcements stack */}
      <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="divide-y divide-gray-100">
          {filteredAnnouncements.map((item, index) => {
            const styles = getCategoryStyles(item.category);
            const IconComponent = styles.icon;

            return (
              <div 
                key={item.id} 
                className={`py-5 flex items-start justify-between gap-4 group transition-colors cursor-pointer ${
                  index === 0 ? 'pt-0' : ''
                } ${index === filteredAnnouncements.length - 1 ? 'pb-0 border-b-0' : 'border-b border-gray-100'}`}
              >
                <div className="flex items-start gap-4">
                  {/* Category Styled Icon */}
                  <div className={`w-11 h-11 rounded-full ${styles.iconBg} flex items-center justify-center shrink-0 shadow-sm`}>
                    <IconComponent className="w-5 h-5" />
                  </div>

                  <div className="space-y-1.5">
                    {/* Category pill label */}
                    <span className={`inline-block px-2 py-0.5 rounded-md text-[9px] font-black tracking-wide border uppercase ${styles.bg}`}>
                      {item.category}
                    </span>

                    {/* Announcement Title */}
                    <h3 className="text-[13px] font-black text-[#071630] group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h3>

                    {/* Short Description */}
                    <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-2xl">
                      {item.description}
                    </p>

                    {/* Footer author & date */}
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold pt-1">
                      <span>{item.author}</span>
                      <span>•</span>
                      <span>{item.date} à {item.time}</span>
                    </div>
                  </div>
                </div>

                {/* Right badges & action */}
                <div className="flex items-center gap-2.5 shrink-0">
                  {item.isNew && (
                    <span className="bg-green-50 text-green-600 text-[9px] font-extrabold px-2 py-0.5 rounded-md">
                      Nouveau
                    </span>
                  )}
                  <div className="w-7 h-7 rounded-lg border border-transparent group-hover:border-slate-100 group-hover:bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-[#071630] transition-all">
                    <ChevronRight className="w-4.5 h-4.5" />
                  </div>
                </div>
              </div>
            );
          })}

          {filteredAnnouncements.length === 0 && (
            <div className="py-12 text-center space-y-2">
              <AlertCircle className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="text-xs font-bold text-slate-400">Aucune annonce trouvée dans cette catégorie.</p>
            </div>
          )}
        </div>

        {/* Bottom Center button "Voir tous les annonces" */}
        {filteredAnnouncements.length > 0 && (
          <div className="pt-4 border-t border-gray-100 flex justify-center">
            <button className="px-6 py-2.5 border border-slate-100 hover:border-slate-200 hover:bg-slate-50 text-[#071630] text-xs font-black rounded-xl cursor-pointer transition-colors shadow-xs">
              Voir tous les annonces
            </button>
          </div>
        )}
      </div>

      {/* "À venir" section */}
      <div className="space-y-4">
        <h2 className="text-sm font-black text-[#071630] tracking-tight uppercase">À venir</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Card 1: Réunion Parents */}
          <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm hover:border-amber-200 transition-colors">
            {/* Styled Date Block */}
            <div className="w-[52px] h-[52px] bg-slate-50 rounded-xl flex flex-col items-center justify-center border border-slate-100 shrink-0">
              <span className="text-lg font-black text-[#071630] leading-none">25</span>
              <span className="text-[9px] text-slate-400 font-extrabold uppercase mt-0.5">MAI</span>
            </div>
            
            <div className="min-w-0 leading-tight space-y-1">
              <h4 className="text-xs font-black text-[#071630] truncate">Réunion parents</h4>
              <p className="text-[10px] text-slate-400 font-bold">10h00 - 12h00</p>
              <p className="text-[10px] text-slate-500 font-semibold truncate">Dans nos locaux</p>
              <span className="inline-block bg-red-50 text-red-600 text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                IMPORTANT
              </span>
            </div>
          </div>

          {/* Card 2: Portes Ouvertes */}
          <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm hover:border-emerald-200 transition-colors">
            {/* Styled Date Block */}
            <div className="w-[52px] h-[52px] bg-slate-50 rounded-xl flex flex-col items-center justify-center border border-slate-100 shrink-0">
              <span className="text-lg font-black text-[#071630] leading-none">08</span>
              <span className="text-[9px] text-slate-400 font-extrabold uppercase mt-0.5">JUIN</span>
            </div>
            
            <div className="min-w-0 leading-tight space-y-1">
              <h4 className="text-xs font-black text-[#071630] truncate">Portes ouvertes</h4>
              <p className="text-[10px] text-slate-400 font-bold">09h00 - 13h00</p>
              <p className="text-[10px] text-slate-500 font-semibold truncate">EDUGABON - Libreville</p>
              <span className="inline-block bg-green-50 text-green-600 text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                ÉVÉNEMENT
              </span>
            </div>
          </div>

          {/* Card 3: Début des Vacances */}
          <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm hover:border-blue-200 transition-colors">
            {/* Styled Date Block */}
            <div className="w-[52px] h-[52px] bg-slate-50 rounded-xl flex flex-col items-center justify-center border border-slate-100 shrink-0">
              <span className="text-lg font-black text-[#071630] leading-none">18</span>
              <span className="text-[9px] text-slate-400 font-extrabold uppercase mt-0.5">JUIN</span>
            </div>
            
            <div className="min-w-0 leading-tight space-y-1">
              <h4 className="text-xs font-black text-[#071630] truncate">Début des vacances</h4>
              <p className="text-[10px] text-slate-400 font-bold">Toute la journée</p>
              <p className="text-[10px] text-slate-500 font-semibold truncate">Fermeture des cours</p>
              <span className="inline-block bg-blue-50 text-blue-600 text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                INFO
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom green help box */}
      <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-4.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 shrink-0">
            <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="space-y-0.5 leading-tight">
            <h4 className="text-xs font-black text-emerald-950">Besoin d'informations supplémentaires ?</h4>
            <p className="text-[11px] text-emerald-700 font-bold">Notre équipe est disponible pour répondre à vos questions.</p>
          </div>
        </div>

        <button className="px-4 py-2 bg-[#00a852] hover:bg-[#009245] text-white text-[11px] font-black rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm shrink-0 self-start sm:self-center">
          <Headphones className="w-4 h-4" />
          <span>Contacter le support</span>
        </button>
      </div>

    </div>
  );
}
