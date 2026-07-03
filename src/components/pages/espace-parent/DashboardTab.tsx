import React, { useState } from 'react';
import { 
  User, 
  Calendar, 
  TrendingUp, 
  BookOpen, 
  CreditCard, 
  History, 
  FileCheck, 
  MessageSquare, 
  Bell, 
  Settings, 
  LogOut,
  Info,
  CheckCircle,
  FileText,
  Clock,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  Headphones,
  FileSpreadsheet,
  Award,
  BookOpenCheck,
  CheckCircle2,
  X,
  MessageCircle,
  ArrowUpRight
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip 
} from 'recharts';

interface DashboardTabProps {
  onNavigateToSchedule: () => void;
}

export default function DashboardTab({ onNavigateToSchedule }: DashboardTabProps) {
  const [showBanner, setShowBanner] = useState(true);
  const [selectedSubject, setSelectedSubject] = useState('Mathématiques');

  // Notes data for chart
  const notesData = [
    { name: 'S1', score: 10 },
    { name: 'S2', score: 12 },
    { name: 'S3', score: 14 },
    { name: 'S4', score: 13 },
    { name: 'S5', score: 15 },
    { name: 'S6', score: 14 },
    { name: 'S7', score: 16 },
    { name: 'S8', score: 18 }
  ];

  return (
    <div className="space-y-6">
      
      {/* 1. Header Alert Banner */}
      {showBanner && (
        <div id="parent-alert-banner" className="flex items-center justify-between p-4 bg-[#f0f7ff] border border-[#e0effe] rounded-2xl transition-all duration-300">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
              <Info className="w-5 h-5 text-blue-600" />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs font-black text-blue-900">Cours déclaré par l'enseignant</h4>
              <p className="text-[11px] text-blue-700 font-bold">Un cours a été déclaré pour aujourd'hui à 15h00.</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={onNavigateToSchedule}
              className="px-4 py-2 bg-[#1a56db] hover:bg-[#1546b8] text-white text-[11px] font-black rounded-xl transition-all shadow-md shadow-blue-500/10 cursor-pointer"
            >
              Signer la présence
            </button>
            <button 
              onClick={() => setShowBanner(false)}
              className="p-1.5 hover:bg-blue-100 rounded-lg text-blue-400 hover:text-blue-600 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 2. Three-Card Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Card A: Fiche Élève */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase">Fiche Élève</span>
            
            <div className="flex items-center gap-4 mt-4">
              <img 
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=150&h=150&q=80" 
                alt="Kevin NDONG" 
                className="w-14 h-14 rounded-full object-cover border border-gray-100 shadow-sm shrink-0"
              />
              <div>
                <h3 className="text-sm font-black text-[#071630]">Kevin NDONG</h3>
                <span className="inline-flex items-center px-2.5 py-0.5 mt-1 rounded-full bg-[#e6f4ea] text-[#137333] text-[10px] font-extrabold">
                  Collège - 5ème
                </span>
              </div>
            </div>

            <div className="space-y-3 mt-6 text-xs text-slate-600 font-bold">
              <div className="flex justify-between items-center py-1.5 border-b border-gray-50">
                <span className="text-slate-400">École</span>
                <span className="text-[#071630]">Collège Sainte-Marie</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-gray-50">
                <span className="text-slate-400">Âge</span>
                <span className="text-[#071630]">13 ans</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-gray-50">
                <span className="text-slate-400">Enseignant</span>
                <span className="text-indigo-600 font-black">M. NZANG</span>
              </div>
            </div>
          </div>

          <button className="w-full mt-6 py-2.5 border border-indigo-100 hover:border-indigo-200 text-indigo-600 hover:bg-indigo-50/20 rounded-2xl text-[11px] font-black transition-colors cursor-pointer text-center">
            Voir le profil complet
          </button>
        </div>

        {/* Card B: Statut de Facturation */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col justify-between items-center text-center">
          <div className="w-full">
            <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase block text-left">Statut de facturation</span>
            
            <div className="flex flex-col items-center mt-6">
              <div className="w-14 h-14 bg-[#e6f4ea] rounded-full flex items-center justify-center mb-3">
                <CheckCircle className="w-8 h-8 text-[#137333]" />
              </div>
              <h3 className="text-sm font-black text-[#137333] uppercase tracking-wide">Dossier En Règle</h3>
              <p className="text-xs text-slate-500 font-bold mt-1">Votre compte est à jour</p>
              <p className="text-[10px] text-slate-400 font-bold mt-4">Prochain paiement : 05/06/2024</p>
            </div>
          </div>

          <button className="w-full mt-6 py-2.5 bg-[#00a852] hover:bg-[#009146] text-white rounded-2xl text-[11px] font-black flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md shadow-emerald-500/10">
            <FileText className="w-3.5 h-3.5" />
            <span>Générer un reçu</span>
          </button>
        </div>

        {/* Card C: Informations Contrat */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase">Informations Contrat</span>
            
            <div className="space-y-3 mt-4 text-xs text-slate-600 font-bold">
              <div className="flex justify-between items-center py-1.5 border-b border-gray-50">
                <span className="text-slate-400">Offre souscrite</span>
                <span className="text-[#071630] font-extrabold">Forfait 12h / mois</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-gray-50">
                <span className="text-slate-400">Tarif horaire</span>
                <span className="text-[#071630] font-extrabold">2 500 FCFA</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-gray-50">
                <span className="text-slate-400">Heures par mois</span>
                <span className="text-[#071630]">12h</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-gray-50">
                <span className="text-slate-400">Début contrat</span>
                <span className="text-[#071630]">05/05/2024</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-gray-50">
                <span className="text-slate-400">Fin contrat</span>
                <span className="text-[#071630]">04/08/2024</span>
              </div>
            </div>
          </div>

          <button className="w-full mt-6 py-2.5 border border-indigo-100 hover:border-indigo-200 text-indigo-600 hover:bg-indigo-50/20 rounded-2xl text-[11px] font-black transition-colors cursor-pointer text-center">
            Voir détails du contrat
          </button>
        </div>

      </div>

      {/* 3. Résumé du Mois Row */}
      <div className="space-y-3">
        <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase block">Résumé du mois</span>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1 */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between min-h-[90px]">
            <span className="text-[10px] text-slate-400 font-bold">Heures prévues</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-xl font-black text-[#071630]">12h</span>
              <span className="text-[9px] text-slate-400 font-bold uppercase">Ce mois</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between min-h-[90px]">
            <span className="text-[10px] text-slate-400 font-bold">Heures effectuées</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-xl font-black text-[#00a852]">8h</span>
              <span className="text-[9px] text-slate-400 font-bold uppercase">Ce mois</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between min-h-[90px]">
            <span className="text-[10px] text-slate-400 font-bold">Cours validés</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-xl font-black text-[#071630]">6</span>
              <span className="text-[9px] text-slate-400 font-bold uppercase">Ce mois</span>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between min-h-[90px]">
            <span className="text-[10px] text-slate-400 font-bold">Moyenne générale</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-xl font-black text-[#071630]">14,2 <span className="text-xs text-slate-400 font-bold">/20</span></span>
              <span className="text-[9px] text-slate-400 font-bold uppercase">Ce mois</span>
            </div>
          </div>

        </div>
      </div>

      {/* 4. Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Prochains Cours Panel */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase">Prochains Cours</span>
            
            <div className="space-y-3 mt-4">
              {/* Class item 1 */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl border border-gray-50 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 bg-blue-500 rounded-full" />
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-black text-[#071630]">Aujourd'hui, 15h00 - 17h00</h4>
                    <p className="text-[10px] text-slate-400 font-bold">Mathématiques</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-extrabold border border-blue-100">
                  Déclaré
                </span>
              </div>

              {/* Class item 2 */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl border border-gray-50 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 bg-orange-500 rounded-full" />
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-black text-[#071630]">Mercredi 22 Mai, 15h00 - 17h00</h4>
                    <p className="text-[10px] text-slate-400 font-bold">Français</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-[10px] font-extrabold border border-orange-100">
                  À venir
                </span>
              </div>

              {/* Class item 3 */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl border border-gray-50 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 bg-orange-500 rounded-full" />
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-black text-[#071630]">Vendredi 24 Mai, 15h00 - 17h00</h4>
                    <p className="text-[10px] text-slate-400 font-bold">Anglais</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-[10px] font-extrabold border border-orange-100">
                  À venir
                </span>
              </div>
            </div>
          </div>

          <button 
            onClick={onNavigateToSchedule}
            className="w-full mt-6 py-2.5 border border-indigo-100 hover:border-indigo-200 text-indigo-600 hover:bg-indigo-50/20 rounded-2xl text-[11px] font-black transition-colors cursor-pointer text-center"
          >
            Voir tout l'emploi du temps
          </button>
        </div>

        {/* Évolution des Notes Panel with Chart */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase">Évolution des notes</span>
              <div className="relative">
                <select 
                  value={selectedSubject} 
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="px-3 py-1 bg-slate-50 border border-gray-200 rounded-xl text-[11px] font-extrabold text-[#071630] cursor-pointer outline-none focus:border-indigo-500 appearance-none pr-8"
                >
                  <option value="Mathématiques">Mathématiques</option>
                  <option value="Français">Français</option>
                  <option value="Anglais">Anglais</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Custom chart using Recharts */}
            <div className="h-[200px] mt-6 w-full text-xs font-bold text-slate-400">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={notesData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    tickLine={false} 
                    axisLine={false} 
                    stroke="#94a3b8" 
                    tick={{ fontSize: 10, fontWeight: 'bold' }}
                  />
                  <YAxis 
                    domain={[0, 20]} 
                    tickCount={5} 
                    tickLine={false} 
                    axisLine={false} 
                    stroke="#94a3b8"
                    tick={{ fontSize: 10, fontWeight: 'bold' }}
                  />
                  <Tooltip 
                    contentStyle={{ background: '#071630', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '11px', fontWeight: 'bold' }}
                    labelStyle={{ color: '#94a3b8' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#1a56db" 
                    strokeWidth={3} 
                    dot={{ fill: '#1a56db', strokeWidth: 2, r: 4 }} 
                    activeDot={{ r: 6 }} 
                  />
                </LineChart>
              </ResponsiveContainer>
              <div className="flex items-center justify-center gap-1.5 mt-2">
                <span className="w-2 h-2 rounded-full bg-[#1a56db]" />
                <span className="text-[10px] text-slate-400 font-bold">Notes /20</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* 5. Bottom Help Assistance Banner */}
      <div className="bg-[#f0fdf4] border border-[#bbf7d0] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div className="space-y-0.5 text-center sm:text-left">
            <h4 className="text-xs font-black text-emerald-900">Besoin d'assistance ?</h4>
            <p className="text-[11px] text-emerald-700 font-bold">Notre équipe est disponible pour vous accompagner</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-[#00a852] hover:bg-[#009146] text-white text-[11px] font-black rounded-xl transition-all shadow-md shadow-emerald-500/10 shrink-0 cursor-pointer">
          <MessageCircle className="w-4 h-4" />
          <span>Contacter le support</span>
        </button>
      </div>

    </div>
  );
}
