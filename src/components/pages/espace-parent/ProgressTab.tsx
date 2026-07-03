import React, { useState } from 'react';
import { 
  User, 
  ChevronDown, 
  TrendingUp, 
  BookOpen, 
  Calendar, 
  Award, 
  ArrowUpRight, 
  CheckCircle2, 
  AlertCircle, 
  Search, 
  Filter, 
  Info,
  Clock,
  BookOpenCheck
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

export default function ProgressTab() {
  const [selectedChild, setSelectedChild] = useState('kevin');
  const [selectedYear, setSelectedYear] = useState('2023-2024');
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  // Evolution of averages data for chart
  const weeklyAverageData = [
    { name: 'S1', score: 11.2 },
    { name: 'S2', score: 12.8 },
    { name: 'S3', score: 12.0 },
    { name: 'S4', score: 13.5 },
    { name: 'S5', score: 12.8 },
    { name: 'S6', score: 14.5 },
    { name: 'S7', score: 13.8 },
    { name: 'S8', score: 15.2 }
  ];

  // Subject grades list matching right column
  const mainSubjects = [
    { name: 'Mathématiques', grade: '16,5', color: '#1a56db' },
    { name: 'Français', grade: '14,0', color: '#ec4899' },
    { name: 'Anglais', grade: '13,0', color: '#f59e0b' },
    { name: 'SVT', grade: '15,0', color: '#10b981' },
    { name: 'Physique-Chimie', grade: '12,5', color: '#a855f7' }
  ];

  // Detail table data
  const subjectsDetail = [
    {
      subject: 'Mathématiques',
      average: '16,5 /20',
      evolution: '+ 1,2',
      isPositive: true,
      appreciation: 'Très bien',
      teacher: 'M. NZANG'
    },
    {
      subject: 'Français',
      average: '14,0 /20',
      evolution: '+ 0,8',
      isPositive: true,
      appreciation: 'Bien',
      teacher: 'Mme. OBAME'
    },
    {
      subject: 'Anglais',
      average: '13,0 /20',
      evolution: '+ 0,5',
      isPositive: true,
      appreciation: 'Bien',
      teacher: 'M. EVOUNA'
    },
    {
      subject: 'SVT',
      average: '15,0 /20',
      evolution: '+ 1,0',
      isPositive: true,
      appreciation: 'Très bien',
      teacher: 'Mme. MEYE'
    },
    {
      subject: 'Physique-Chimie',
      average: '12,5 /20',
      evolution: '- 0,2',
      isPositive: false,
      appreciation: 'Assez bien',
      teacher: 'M. BIKOUE'
    },
    {
      subject: 'Histoire-Géo',
      average: '14,5 /20',
      evolution: '+ 0,7',
      isPositive: true,
      appreciation: 'Bien',
      teacher: 'Mme. NDONG'
    }
  ];

  // Teacher feedback
  const teacherAppreciations = [
    {
      id: 1,
      text: "Kevin est un élève sérieux et assidu. Continuez ainsi !",
      author: "M. NZANG - Mathématiques"
    },
    {
      id: 2,
      text: "De bons résultats. Il doit encore améliorer sa participation.",
      author: "Mme. OBAME - Français"
    }
  ];

  // Skills developed
  const skillsList = [
    { name: 'Raisonnement logique', percentage: 85, color: '#1a56db' },
    { name: 'Expression écrite', percentage: 75, color: '#ec4899' },
    { name: 'Méthodologie', percentage: 80, color: '#f59e0b' },
    { name: 'Autonomie', percentage: 70, color: '#10b981' },
    { name: 'Travail en équipe', percentage: 65, color: '#a855f7' }
  ];

  return (
    <div className="space-y-6">
      
      {/* 1. Header and Selectors */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Suivi Scolaire</p>
          <h2 className="text-xl font-black text-[#071630]">Progression scolaire</h2>
          <p className="text-xs text-[#94a3b8] font-semibold">Suivi détaillé de l'évolution académique de votre enfant</p>
        </div>

        {/* Filters Panel exactly as mockup */}
        <div className="flex flex-col sm:flex-row items-center gap-3.5 self-stretch md:self-auto">
          {/* Child Selector badge card */}
          <div className="relative bg-white border border-gray-100 rounded-2xl px-3 py-1.5 flex items-center gap-3 shadow-sm flex-1 sm:flex-initial min-w-[210px] cursor-pointer hover:border-gray-200 transition-colors">
            <img 
              src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=150&h=150&q=80" 
              alt="Kevin NDONG" 
              className="w-8 h-8 rounded-full object-cover"
            />
            <div className="flex-1 leading-tight text-left">
              <p className="text-xs font-black text-[#071630]">Kevin NDONG</p>
              <p className="text-[9px] text-slate-400 font-bold">Collège - 5ème</p>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>

          {/* School Year Selector dropdown */}
          <div className="relative flex-1 sm:flex-initial">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full sm:w-auto pl-4 pr-10 py-3 bg-white border border-gray-200 rounded-xl text-xs font-black text-slate-700 cursor-pointer outline-none focus:border-indigo-500 appearance-none shadow-sm"
            >
              <option value="2023-2024">Année scolaire 2023 - 2024</option>
              <option value="2022-2023">Année scolaire 2022 - 2023</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* 2. Stat KPIs Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Moyenne générale */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between min-h-[90px]">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Moyenne générale</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-xl font-black text-[#071630]">14,2 <span className="text-xs text-slate-400 font-bold">/20</span></span>
            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#e6f4ea] text-[#137333] text-[9px] font-extrabold">
              En progression
            </span>
          </div>
        </div>

        {/* Rang dans la classe */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between min-h-[90px]">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Rang dans la classe</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-xl font-black text-[#071630]">5 <span className="text-xs text-slate-400 font-bold">/ 28</span></span>
            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#f3e8ff] text-[#6b21a8] text-[9px] font-extrabold">
              Top 20%
            </span>
          </div>
        </div>

        {/* Assiduité */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between min-h-[90px]">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Assiduité</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-xl font-black text-[#071630]">92%</span>
            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#e6f4ea] text-[#137333] text-[9px] font-extrabold">
              Très bonne
            </span>
          </div>
        </div>

        {/* Appréciation générale */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between min-h-[90px]">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Appréciation générale</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-xl font-black text-orange-600">Bien</span>
            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#fff7ed] text-[#9a3412] text-[9px] font-extrabold">
              Encourageant
            </span>
          </div>
        </div>

      </div>

      {/* 3. Evolution Chart and main subjects Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Evolution Chart Panel (takes 2 cols) */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)] lg:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase">Évolution des moyennes</span>
              <div className="relative">
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="px-3.5 py-1 bg-slate-50 border border-gray-200 rounded-xl text-[10px] font-extrabold text-[#071630] cursor-pointer outline-none appearance-none pr-8"
                >
                  <option value="week">Par semaines</option>
                  <option value="month">Par trimestres</option>
                </select>
                <ChevronDown className="w-3 h-3 text-slate-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
            
            <div className="h-[210px] mt-6 w-full text-xs font-bold text-slate-400">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyAverageData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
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
                <span className="w-2.5 h-2.5 rounded-full bg-[#1a56db]" />
                <span className="text-[10px] text-slate-400 font-bold">Semaines scolaires</span>
              </div>
            </div>
          </div>
        </div>

        {/* Matières principales Panel (takes 1 col) */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)] flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase">Matières principales</span>
            
            <div className="space-y-4 mt-5">
              {mainSubjects.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between py-1 border-b border-gray-50 last:border-0">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs font-black text-slate-700">{item.name}</span>
                  </div>
                  <span className="text-xs font-black text-[#071630]">{item.grade} <span className="text-[10px] text-slate-400 font-bold">/20</span></span>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full mt-6 py-2.5 border border-indigo-100 hover:border-indigo-200 text-indigo-600 hover:bg-indigo-50/20 rounded-2xl text-[11px] font-black transition-colors cursor-pointer text-center">
            Voir toutes les matières
          </button>
        </div>

      </div>

      {/* 4. Table: Détail par matière */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)]">
        <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase block mb-3">Détail par matière</span>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs font-bold">
            <thead>
              <tr className="border-b border-gray-100 text-slate-400 text-[10px] uppercase tracking-wider">
                <th className="py-3 px-4">Matière</th>
                <th className="py-3 px-4">Moyenne</th>
                <th className="py-3 px-4">Évolution</th>
                <th className="py-3 px-4">Appréciation</th>
                <th className="py-3 px-4">Enseignant</th>
              </tr>
            </thead>
            <tbody>
              {subjectsDetail.map((item, idx) => (
                <tr key={idx} className="border-b border-gray-50 last:border-0 hover:bg-slate-50/30 transition-colors">
                  <td className="py-3.5 px-4 text-slate-800 font-black">{item.subject}</td>
                  <td className="py-3.5 px-4 text-slate-800 font-extrabold">{item.average}</td>
                  <td className={`py-3.5 px-4 font-black ${item.isPositive ? 'text-[#137333]' : 'text-red-500'}`}>
                    {item.evolution}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                      item.appreciation === 'Très bien' 
                        ? 'bg-emerald-50 text-emerald-600' 
                        : item.appreciation === 'Bien' 
                        ? 'bg-blue-50 text-blue-600' 
                        : 'bg-orange-50 text-orange-600'
                    }`}>
                      {item.appreciation}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-indigo-600 font-black">{item.teacher}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. Bottom Split: appreciations & skills progress */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Appréciations des enseignants */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)] flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase block mb-4">Appréciations des enseignants</span>
            
            <div className="space-y-4">
              {teacherAppreciations.map((item) => (
                <div key={item.id} className="p-4 rounded-2xl bg-slate-50/60 border border-slate-100/50 flex gap-3 items-start">
                  <div className="w-7 h-7 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center shrink-0 font-extrabold text-xs">
                    “
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs text-slate-600 font-bold leading-relaxed italic">"{item.text}"</p>
                    <p className="text-[10px] text-indigo-600 font-black">{item.author}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full mt-6 py-2.5 border border-indigo-100 hover:border-indigo-200 text-indigo-600 hover:bg-indigo-50/20 rounded-2xl text-[11px] font-black transition-colors cursor-pointer text-center">
            Voir toutes les appréciations
          </button>
        </div>

        {/* Compétences développées */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)] flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase block mb-4">Compétences développées</span>
            
            <div className="space-y-3.5">
              {skillsList.map((skill, idx) => (
                <div key={idx} className="space-y-1 text-xs">
                  <div className="flex justify-between font-bold text-slate-600">
                    <span className="font-black text-[11px] text-slate-700">{skill.name}</span>
                    <span className="font-extrabold text-[11px]">{skill.percentage}%</span>
                  </div>
                  {/* Process track */}
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500" 
                      style={{ 
                        width: `${skill.percentage}%`,
                        backgroundColor: skill.color 
                      }} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
