import React, { useState } from 'react';
import { 
  ChevronDown, 
  Calendar, 
  BookOpen, 
  CheckCircle, 
  Download, 
  Clock, 
  ArrowRight, 
  ExternalLink,
  MessageSquare,
  AlertCircle,
  FileSpreadsheet,
  Layers,
  Award
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

export default function HomeworkTab() {
  const [activeSubTab, setActiveSubTab] = useState('devoirs'); // 'devoirs', 'notes', 'bulletins'
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState('Toutes les matières');

  // Subjects for filters
  const subjects = [
    'Toutes les matières',
    'Mathématiques',
    'Français',
    'Anglais',
    'SVT',
    'Physique-Chimie',
    'Histoire-Géo'
  ];

  // Devoirs à faire list matching the mockup
  const pendingHomeworkList = [
    {
      dateDay: '24',
      dateMonth: 'MAI',
      subject: 'Mathématiques',
      title: 'Exercices sur les équations du 1er degré',
      dueDate: 'À rendre avant le 24 Mai 2024 à 17h00',
      status: 'À faire',
      statusColor: '#fff7ed',
      statusText: '#9a3412'
    },
    {
      dateDay: '25',
      dateMonth: 'MAI',
      subject: 'Français',
      title: 'Rédaction : Ma journée préférée',
      dueDate: 'À rendre avant le 25 Mai 2024 à 17h00',
      status: 'À faire',
      statusColor: '#fff7ed',
      statusText: '#9a3412'
    },
    {
      dateDay: '27',
      dateMonth: 'MAI',
      subject: 'Anglais',
      title: 'Vocabulary worksheet',
      dueDate: 'À rendre avant le 27 Mai 2024 à 17h00',
      status: 'À faire',
      statusColor: '#fff7ed',
      statusText: '#9a3412'
    }
  ];

  // Dernières notes list matching mockup exactly
  const latestGrades = [
    {
      subject: 'Mathématiques',
      grade: '16 /20',
      date: '20 Mai 2024',
      badge: 'Très bien',
      badgeColor: 'bg-emerald-50 text-[#137333]'
    },
    {
      subject: 'Français',
      grade: '13 /20',
      date: '18 Mai 2024',
      badge: 'Bien',
      badgeColor: 'bg-blue-50 text-blue-600'
    },
    {
      subject: 'Anglais',
      grade: '14 /20',
      date: '17 Mai 2024',
      badge: 'Bien',
      badgeColor: 'bg-blue-50 text-blue-600'
    },
    {
      subject: 'SVT',
      grade: '15 /20',
      date: '16 Mai 2024',
      badge: 'Très bien',
      badgeColor: 'bg-emerald-50 text-[#137333]'
    },
    {
      subject: 'Physique-Chimie',
      grade: '12 /20',
      date: '15 Mai 2024',
      badge: 'Assez bien',
      badgeColor: 'bg-orange-50 text-[#9a3412]'
    }
  ];

  // Resume par matiere average grade donut data matching mockup
  const subjectAverages = [
    { name: 'Mathématiques', value: 16.5, percentage: 16.5, color: '#1a56db' },
    { name: 'Français', value: 14.0, percentage: 14.0, color: '#ec4899' },
    { name: 'Anglais', value: 13.0, percentage: 13.0, color: '#f59e0b' },
    { name: 'SVT', value: 15.0, percentage: 15.0, color: '#10b981' },
    { name: 'Physique-Chimie', value: 12.5, percentage: 12.5, color: '#a855f7' },
    { name: 'Histoire-Géo', value: 14.5, percentage: 14.5, color: '#0d9488' }
  ];

  // Recent teacher comments matching mockup exactly
  const recentTeacherComments = [
    {
      author: 'M. NZANG - Mathématiques',
      date: '20 Mai 2024',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80',
      text: 'Excellent travail ! Kevin montre une très bonne compréhension des concepts.'
    },
    {
      author: 'Mme. OBAME - Français',
      date: '18 Mai 2024',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
      text: 'Bon effort dans la rédaction. Continuez à travailler votre expression écrite.'
    },
    {
      author: 'M. EVOUNA - Anglais',
      date: '17 Mai 2024',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&h=150&q=80',
      text: 'Good improvement. Keep practicing your vocabulary.'
    }
  ];

  const handleAction = (taskTitle: string) => {
    alert(`Ouverture des détails pour le devoir : "${taskTitle}"`);
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header with custom selectors and segment pill navigation */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Suivi Scolaire</p>
          <h2 className="text-xl font-black text-[#071630]">Devoirs & Notes</h2>
          <p className="text-xs text-[#94a3b8] font-semibold">Consultez les devoirs, notes et commentaires de votre enfant</p>
        </div>

        {/* Filters Panel exactly as mockup */}
        <div className="flex flex-wrap items-center gap-3.5 self-end md:self-auto">
          {/* Main Select Filter Dropdown */}
          <div className="relative">
            <select
              value={selectedSubjectFilter}
              onChange={(e) => setSelectedSubjectFilter(e.target.value)}
              className="pl-4 pr-10 py-2.5 bg-white border border-gray-200 rounded-xl text-xs font-black text-slate-700 cursor-pointer outline-none focus:border-indigo-500 appearance-none shadow-sm"
            >
              {subjects.map((sub, idx) => (
                <option key={idx} value={sub}>{sub}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Segment Tab Controls */}
      <div className="flex border-b border-gray-100 pb-px">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveSubTab('devoirs')}
            className={`px-5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeSubTab === 'devoirs' 
                ? 'bg-indigo-550 bg-[#1a56db] text-white shadow-sm shadow-blue-500/10' 
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
          >
            Devoirs
          </button>
          <button
            onClick={() => setActiveSubTab('notes')}
            className={`px-5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeSubTab === 'notes' 
                ? 'bg-[#1a56db] text-white shadow-sm shadow-blue-500/10' 
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
          >
            Notes
          </button>
          <button
            onClick={() => setActiveSubTab('bulletins')}
            className={`px-5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeSubTab === 'bulletins' 
                ? 'bg-[#1a56db] text-white shadow-sm shadow-blue-500/10' 
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
          >
            Bulletins
          </button>
        </div>
      </div>

      {/* Tab Render Conditionals */}
      {activeSubTab === 'devoirs' && (
        <>
          {/* 2. Devoirs à faire Panel */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)]">
            <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase block mb-4">Devoirs à faire</span>
            
            <div className="space-y-4">
              {pendingHomeworkList.map((hw, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-2xl bg-slate-50/60 border border-slate-100/50 gap-4 hover:border-indigo-100 transition-all">
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    {/* Compact Date Box */}
                    <div className="w-12 h-12 bg-white border border-gray-100 rounded-xl flex flex-col items-center justify-center text-center shrink-0 shadow-sm leading-tight">
                      <span className="text-sm font-black text-[#071630]">{hw.dateDay}</span>
                      <span className="text-[8px] text-slate-400 font-bold">{hw.dateMonth}</span>
                    </div>

                    <div className="space-y-1 flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-black text-indigo-600 uppercase">{hw.subject}</span>
                        <span className="text-[9px] px-2 py-0.5 rounded-full bg-orange-50 text-[#9a3412] font-black">{hw.status}</span>
                      </div>
                      <h4 className="text-xs font-black text-[#071630] truncate">{hw.title}</h4>
                      <p className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{hw.dueDate}</span>
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleAction(hw.title)}
                    className="w-full sm:w-auto px-4 py-2 border border-indigo-100 hover:border-indigo-200 text-indigo-600 rounded-xl text-[10px] font-black transition-all cursor-pointer text-center whitespace-nowrap bg-white"
                  >
                    Voir détails
                  </button>
                </div>
              ))}
            </div>

            <div className="flex justify-center mt-6">
              <button className="text-[11px] font-black text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer">
                <span>Voir tous les devoirs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 3. Notes & Donut Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Dernières notes */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)] flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase block mb-4">Dernières notes</span>
                
                <div className="space-y-3">
                  {latestGrades.map((g, idx) => (
                    <div key={idx} className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
                      <div className="space-y-0.5">
                        <p className="text-xs font-black text-slate-700">{g.subject}</p>
                        <p className="text-[9px] text-slate-400 font-bold">{g.date}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-black text-[#071630]">{g.grade}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-black ${g.badgeColor}`}>
                          {g.badge}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full mt-6 py-2.5 border border-indigo-100 hover:border-indigo-200 text-indigo-600 hover:bg-indigo-50/20 rounded-2xl text-[11px] font-black transition-colors cursor-pointer text-center">
                Voir toutes les notes
              </button>
            </div>

            {/* Résumé par matière */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)] flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase">Résumé par matière</span>
                
                <div className="flex flex-col sm:flex-row items-center gap-6 mt-6">
                  
                  {/* Recharts Donut */}
                  <div className="relative w-32 h-32 shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={subjectAverages}
                          cx="50%"
                          cy="50%"
                          innerRadius={42}
                          outerRadius={56}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {subjectAverages.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    
                    {/* Donut inner text */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center leading-tight">
                      <span className="text-[8px] text-slate-400 font-bold uppercase">Moyenne générale</span>
                      <span className="text-xs font-black text-[#071630]">14,2 <span className="text-[9px] text-slate-400">/20</span></span>
                      <span className="text-[7px] text-[#00a852] font-black uppercase">En progression</span>
                    </div>
                  </div>

                  {/* Right hand grade legends */}
                  <div className="flex-1 space-y-2 w-full text-[11px] font-bold text-slate-500">
                    {subjectAverages.map((entry, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: entry.color }} />
                          <span className="text-slate-600 font-black truncate max-w-[120px]">{entry.name}</span>
                        </div>
                        <span className="text-[#071630] font-black">
                          {entry.percentage.toString().replace('.', ',')}
                        </span>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            </div>

          </div>

          {/* 4. Commentaires récents Row */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)]">
            <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase block mb-4">Commentaires récents</span>
            
            <div className="space-y-4">
              {recentTeacherComments.map((com, idx) => (
                <div key={idx} className="flex items-start gap-3.5 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                  <img 
                    src={com.avatar} 
                    alt={com.author} 
                    className="w-8 h-8 rounded-full object-cover shrink-0"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-black text-[#071630]">{com.author}</span>
                      <span className="text-[10px] text-slate-400 font-bold">• {com.date}</span>
                    </div>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed italic">
                      "{com.text}"
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full mt-6 py-2.5 border border-indigo-100 hover:border-indigo-200 text-indigo-600 hover:bg-indigo-50/20 rounded-2xl text-[11px] font-black transition-colors cursor-pointer text-center">
              Voir tous les commentaires
            </button>
          </div>
        </>
      )}

      {/* Custom placeholder for inactive tabs (Notes/Bulletins) if needed */}
      {activeSubTab !== 'devoirs' && (
        <div className="p-12 border-2 border-dashed border-gray-200 rounded-3xl bg-white text-center space-y-4">
          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto text-2xl font-black">
            📝
          </div>
          <div className="space-y-1.5">
            <h2 className="text-xl font-black text-[#071630]">
              Espace {activeSubTab === 'notes' ? 'Notes' : 'Bulletins'}
            </h2>
            <p className="text-xs text-slate-400 font-medium max-w-md mx-auto">
              Retrouvez l'historique complet, les relevés de notes détaillés et les rapports de bulletins de Kevin NDONG.
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
