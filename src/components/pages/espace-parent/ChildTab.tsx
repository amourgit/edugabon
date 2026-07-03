import React, { useState } from 'react';
import { 
  User, 
  GraduationCap, 
  Calendar, 
  Clock, 
  Award, 
  TrendingUp, 
  BookOpen, 
  School, 
  CheckCircle2, 
  AlertCircle,
  FileCheck,
  ChevronRight,
  Phone,
  Mail,
  Compass,
  FileText,
  Activity,
  Heart,
  Plus,
  Flame,
  Star,
  CheckCircle,
  BookOpenCheck,
  MessageSquare,
  ChevronDown
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
  Legend
} from 'recharts';

interface ChildData {
  id: string;
  name: string;
  firstName: string;
  lastName: string;
  avatar: string;
  level: string;
  school: string;
  age: number;
  birthDate: string;
  birthPlace: string;
  registrationDate: string;
  status: 'active' | 'pending' | 'suspended';
  mainTeacher: {
    name: string;
    subject: string;
    phone: string;
    email: string;
    avatar: string;
  };
  metrics: {
    average: number;
    rank: string;
    attendance: number;
    completedHours: number;
    weeklyHours: number;
  };
  subjects: Array<{
    name: string;
    grade: number;
    color: string;
    teacher: string;
    frequency: string;
  }>;
  recentGrades: Array<{
    subject: string;
    exam: string;
    grade: number;
    outOf: number;
    date: string;
    coef: number;
    appreciation: string;
  }>;
  skills: Array<{
    name: string;
    percentage: number;
    color: string;
  }>;
  homeworks: Array<{
    id: string;
    subject: string;
    title: string;
    dueDate: string;
    status: 'pending' | 'submitted' | 'late' | 'graded';
    grade?: string;
  }>;
}

const childrenData: ChildData[] = [
  {
    id: 'kevin',
    name: 'Kevin NDONG',
    firstName: 'Kevin',
    lastName: 'NDONG',
    avatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=150&h=150&q=80',
    level: 'Collège - 5ème',
    school: 'Collège Sainte-Marie, Libreville',
    age: 13,
    birthDate: '12 Avril 2013',
    birthPlace: 'Libreville, Gabon',
    registrationDate: '10 Septembre 2023',
    status: 'active',
    mainTeacher: {
      name: 'M. NZANG',
      subject: 'Mathématiques',
      phone: '+241 77 12 34 56',
      email: 'nzang.maths@edugabon.com',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80'
    },
    metrics: {
      average: 14.2,
      rank: '5e / 28',
      attendance: 92,
      completedHours: 48,
      weeklyHours: 6
    },
    subjects: [
      { name: 'Mathématiques', grade: 16.5, color: '#1a56db', teacher: 'M. NZANG', frequency: '2x par semaine' },
      { name: 'Français', grade: 14.0, color: '#ec4899', teacher: 'Mme. OBAME', frequency: '2x par semaine' },
      { name: 'Anglais', grade: 13.0, color: '#f59e0b', teacher: 'M. EVOUNA', frequency: '1x par semaine' },
      { name: 'SVT', grade: 15.0, color: '#10b981', teacher: 'Mme. MEYE', frequency: 'A la demande' },
      { name: 'Physique-Chimie', grade: 12.5, color: '#a855f7', teacher: 'M. BIKOUE', frequency: '1x par semaine' }
    ],
    recentGrades: [
      { subject: 'Mathématiques', exam: 'Devoir surveillé N°2', grade: 17, outOf: 20, date: '28/06/2026', coef: 2, appreciation: 'Excellent travail, rigoureux.' },
      { subject: 'Français', exam: 'Rédaction libre', grade: 13.5, outOf: 20, date: '25/06/2026', coef: 1, appreciation: 'Bonne structure, attention à l\'orthographe.' },
      { subject: 'Physique-Chimie', exam: 'Interrogation écrite', grade: 12, outOf: 20, date: '18/06/2026', coef: 1, appreciation: 'En progrès, continuez les efforts.' },
      { subject: 'Anglais', exam: 'Compréhension orale', grade: 14, outOf: 20, date: '15/06/2026', coef: 1.5, appreciation: 'Bonne participation.' }
    ],
    skills: [
      { name: 'Raisonnement logique', percentage: 85, color: '#1a56db' },
      { name: 'Expression écrite', percentage: 75, color: '#ec4899' },
      { name: 'Méthodologie & Rigueur', percentage: 80, color: '#f59e0b' },
      { name: 'Autonomie de travail', percentage: 70, color: '#10b981' },
      { name: 'Concentration en cours', percentage: 88, color: '#a855f7' }
    ],
    homeworks: [
      { id: 'hw-1', subject: 'Mathématiques', title: 'Exercices 5 et 8 p.112 (Géométrie)', dueDate: 'Demain à 15h00', status: 'pending' },
      { id: 'hw-2', subject: 'Français', title: 'Lecture chapitre 4 et résumé écrit', dueDate: 'Dans 3 jours', status: 'submitted' },
      { id: 'hw-3', subject: 'Anglais', title: 'Vocabulaire des métiers (Liste 3)', dueDate: 'Samedi prochain', status: 'pending' },
      { id: 'hw-4', subject: 'Physique-Chimie', title: 'Schéma d\'un circuit en série', dueDate: '12/07/2026', status: 'submitted' }
    ]
  },
  {
    id: 'cynthia',
    name: 'Cynthia NDONG',
    firstName: 'Cynthia',
    lastName: 'NDONG',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80',
    level: 'Primaire - CM2',
    school: 'École Publique du Centre, Libreville',
    age: 10,
    birthDate: '25 Août 2016',
    birthPlace: 'Gamba, Gabon',
    registrationDate: '15 Septembre 2023',
    status: 'active',
    mainTeacher: {
      name: 'Mme. OBAME',
      subject: 'Français & Général',
      phone: '+241 66 98 76 54',
      email: 'obame.primaire@edugabon.com',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&h=120&q=80'
    },
    metrics: {
      average: 15.8,
      rank: '2e / 31',
      attendance: 96,
      completedHours: 32,
      weeklyHours: 4
    },
    subjects: [
      { name: 'Français', grade: 16.2, color: '#ec4899', teacher: 'Mme. OBAME', frequency: '2x par semaine' },
      { name: 'Mathématiques', grade: 15.5, color: '#1a56db', teacher: 'Mme. OBAME', frequency: '1x par semaine' },
      { name: 'Sciences de la Vie', grade: 17.0, color: '#10b981', teacher: 'Mme. OBAME', frequency: 'A la demande' },
      { name: 'Histoire-Géo', grade: 14.5, color: '#f59e0b', teacher: 'Mme. OBAME', frequency: '1x par semaine' }
    ],
    recentGrades: [
      { subject: 'Français', exam: 'Dictée préparée N°4', grade: 18, outOf: 20, date: '29/06/2026', coef: 2, appreciation: 'Pratiquement sans faute. Très belle écriture.' },
      { subject: 'Mathématiques', exam: 'Calcul mental et divisions', grade: 15, outOf: 20, date: '26/06/2026', coef: 1, appreciation: 'Très bons réflexes de calcul.' },
      { subject: 'Sciences de la Vie', exam: 'Schéma de la graine', grade: 17, outOf: 20, date: '19/06/2026', coef: 1, appreciation: 'Dessin soigné et légendes parfaites.' }
    ],
    skills: [
      { name: 'Lecture fluide', percentage: 95, color: '#ec4899' },
      { name: 'Calcul rapide', percentage: 78, color: '#1a56db' },
      { name: 'Expression orale', percentage: 90, color: '#10b981' },
      { name: 'Curiosité scientifique', percentage: 92, color: '#a855f7' },
      { name: 'Rangement & Organisation', percentage: 85, color: '#f59e0b' }
    ],
    homeworks: [
      { id: 'hw-5', subject: 'Français', title: 'Apprendre la poésie "Le cancre"', dueDate: 'Demain à 14h00', status: 'pending' },
      { id: 'hw-6', subject: 'Mathématiques', title: 'Table de multiplication par 9', dueDate: 'Dans 2 jours', status: 'submitted' },
      { id: 'hw-7', subject: 'Sciences', title: 'Colorier les étapes de la photosynthèse', dueDate: 'Lundi prochain', status: 'pending' }
    ]
  }
];

export default function ChildTab() {
  const [selectedChildId, setSelectedChildId] = useState<string>('kevin');
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const currentChild = childrenData.find(c => c.id === selectedChildId) || childrenData[0];

  // Helper for Status Badge
  const renderStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-black">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Suivi Actif
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 text-xs font-black">
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            En attente
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-500/10 text-slate-600 text-xs font-black">
            <span className="w-2 h-2 rounded-full bg-slate-500"></span>
            Suspendu
          </span>
        );
    }
  };

  // Prepare chart data format
  const chartData = currentChild.subjects.map(s => ({
    subject: s.name,
    Moyenne: s.grade,
    Seuil: 10
  }));

  return (
    <div className="space-y-6" id="child-tab-container">
      {/* 1. Header with Title and Modern Child Selector Switch */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[10px] text-[#00a852] font-extrabold uppercase tracking-widest block">
            Espace Scolarité
          </span>
          <h2 className="text-xl font-black text-[#071630]">Fiche de suivi de l'enfant</h2>
          <p className="text-xs text-slate-500 font-bold">
            Consultez les informations de scolarité, performances et notes en temps réel de vos enfants.
          </p>
        </div>

        {/* Premium Child Switcher Dropdown */}
        <div className="relative">
          <button
            id="child-select-dropdown-trigger"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-3 px-4 py-2.5 bg-white border border-slate-200 hover:border-slate-300 rounded-2xl text-xs font-black text-[#071630] transition-all duration-200 cursor-pointer shadow-sm select-none active:scale-98"
          >
            <img 
              src={currentChild.avatar} 
              alt={currentChild.name} 
              className="w-7 h-7 rounded-full object-cover border border-slate-100 shrink-0" 
            />
            <div className="text-left">
              <span className="block text-[10px] text-slate-400 font-bold uppercase leading-none mb-0.5">Élève Suivi</span>
              <span className="block text-xs font-black text-[#071630]">{currentChild.name}</span>
            </div>
            <ChevronDown className={`w-4 h-4 text-slate-400 ml-2 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {isDropdownOpen && (
            <>
              {/* Backdrop to close dropdown on outside click */}
              <div 
                className="fixed inset-0 z-40 cursor-default" 
                onClick={() => setIsDropdownOpen(false)}
              />
              
              <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200/80 rounded-2xl shadow-xl shadow-slate-100/50 z-50 overflow-hidden py-1.5 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="px-4 py-2 border-b border-slate-50 mb-1.5">
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">
                    Sélectionner un enfant
                  </span>
                </div>
                {childrenData.map((child) => {
                  const isSelected = child.id === selectedChildId;
                  return (
                    <button
                      key={child.id}
                      onClick={() => {
                        setSelectedChildId(child.id);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-4 py-2.5 text-left transition-colors cursor-pointer text-xs font-bold ${
                        isSelected 
                          ? 'bg-[#00a852]/5 text-[#00a852]' 
                          : 'text-slate-600 hover:bg-slate-50 hover:text-[#071630]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img 
                          src={child.avatar} 
                          alt={child.name} 
                          className="w-7 h-7 rounded-full object-cover border border-slate-100 shrink-0" 
                        />
                        <div className="truncate">
                          <p className="font-black text-[#071630] truncate">{child.name}</p>
                          <p className="text-[9px] text-slate-400 font-bold leading-none mt-0.5">{child.level}</p>
                        </div>
                      </div>
                      {isSelected && (
                        <CheckCircle2 className="w-4 h-4 text-[#00a852] shrink-0 ml-2" />
                      )}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>

      {/* 2. Top-Level Summary Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Moyenne générale KPI */}
        <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.01)] flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50/30 rounded-full -mr-6 -mt-6 transition-transform group-hover:scale-110 duration-500"></div>
          <div className="flex justify-between items-start">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Moyenne Générale</span>
            <div className="w-7 h-7 rounded-lg bg-indigo-50 flex items-center justify-center">
              <Award className="w-4 h-4 text-indigo-600" />
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-baseline">
              <span className="text-2xl font-black text-[#071630]">{currentChild.metrics.average}</span>
              <span className="text-xs text-slate-400 font-bold ml-1">/20</span>
            </div>
            <span className="inline-flex items-center gap-0.5 mt-2 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[9px] font-black">
              <TrendingUp className="w-3 h-3" /> En progression
            </span>
          </div>
        </div>

        {/* Classement KPI */}
        <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.01)] flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50/30 rounded-full -mr-6 -mt-6 transition-transform group-hover:scale-110 duration-500"></div>
          <div className="flex justify-between items-start">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Rang de la classe</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center">
              <Compass className="w-4 h-4 text-[#00a852]" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-2xl font-black text-[#071630]">{currentChild.metrics.rank}</span>
            <div className="mt-2 text-[9px] text-emerald-700 font-black flex items-center gap-1">
              <Star className="w-3 h-3 text-[#00a852]" /> Excellent rang
            </div>
          </div>
        </div>

        {/* Assiduité KPI */}
        <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.01)] flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute top-0 right-0 w-24 h-24 bg-pink-50/30 rounded-full -mr-6 -mt-6 transition-transform group-hover:scale-110 duration-500"></div>
          <div className="flex justify-between items-start">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Taux d'assiduité</span>
            <div className="w-7 h-7 rounded-lg bg-pink-50 flex items-center justify-center">
              <Clock className="w-4 h-4 text-pink-600" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-2xl font-black text-[#071630]">{currentChild.metrics.attendance}%</span>
            <div className="mt-2 text-[9px] text-pink-700 font-black flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-pink-500" /> Présence exemplaire
            </div>
          </div>
        </div>

        {/* Heures validées KPI */}
        <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.01)] flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50/30 rounded-full -mr-6 -mt-6 transition-transform group-hover:scale-110 duration-500"></div>
          <div className="flex justify-between items-start">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Volume d'heures</span>
            <div className="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center">
              <FileCheck className="w-4 h-4 text-amber-600" />
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-baseline">
              <span className="text-2xl font-black text-[#071630]">{currentChild.metrics.completedHours}h</span>
              <span className="text-xs text-slate-400 font-bold ml-1">réalisées</span>
            </div>
            <span className="inline-flex items-center gap-1 mt-2 text-[9px] text-amber-700 font-black">
              <Activity className="w-3 h-3" /> {currentChild.metrics.weeklyHours}h hebdomadaires
            </span>
          </div>
        </div>
      </div>

      {/* 3. Main Dashboard Grid split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Card A: Detailed Student Bio Profile */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] p-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-5">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#00a852]"></div>
                <h3 className="text-xs font-black text-[#071630] uppercase tracking-wider">Fiche d'identité académique</h3>
              </div>
              {renderStatusBadge(currentChild.status)}
            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              {/* Large Avatar */}
              <div className="relative">
                <img 
                  src={currentChild.avatar} 
                  alt={currentChild.name} 
                  className="w-20 h-20 rounded-2xl object-cover border-2 border-white shadow-md ring-4 ring-slate-100/50"
                />
                <div className="absolute -bottom-2 -right-2 bg-[#00a852] text-white p-1 rounded-lg shadow-sm">
                  <GraduationCap className="w-4 h-4" />
                </div>
              </div>

              {/* Bio Grid */}
              <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-4 text-xs font-bold w-full">
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase">Nom complet</span>
                  <p className="text-[#071630] text-sm font-black">{currentChild.name}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase">Niveau scolaire</span>
                  <p className="text-[#00a852] text-sm font-black">{currentChild.level}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase">Établissement d'origine</span>
                  <p className="text-[#071630] font-black flex items-center gap-1.5">
                    <School className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    {currentChild.school.split(',')[0]}
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase">Date de naissance</span>
                  <p className="text-[#071630]">{currentChild.birthDate}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase">Lieu de naissance</span>
                  <p className="text-[#071630]">{currentChild.birthPlace}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase">Date d'inscription</span>
                  <p className="text-[#071630]">{currentChild.registrationDate}</p>
                </div>
              </div>
            </div>

            {/* Quick action buttons on profile */}
            <div className="mt-6 pt-5 border-t border-gray-100 flex flex-wrap gap-3">
              <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-black rounded-xl transition-all cursor-pointer">
                <FileText className="w-3.5 h-3.5 text-slate-400" />
                <span>Certificat de Scolarité</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-black rounded-xl transition-all cursor-pointer">
                <BookOpenCheck className="w-3.5 h-3.5 text-slate-400" />
                <span>Contrat de soutien</span>
              </button>
              <button className="ml-auto text-xs text-[#1a56db] hover:text-[#1546b8] font-black cursor-pointer flex items-center gap-1">
                <span>Signaler une absence</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card B: Subject Grade Performance Chart */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-4 mb-5 gap-3">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-600"></div>
                <h3 className="text-xs font-black text-[#071630] uppercase tracking-wider">Moyennes par matière</h3>
              </div>
              <span className="text-[10px] text-slate-400 font-extrabold bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                Seuil de passage : 10,0 /20
              </span>
            </div>

            {/* Recharts Bar Chart */}
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                  barSize={32}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="subject" 
                    tick={{ fill: '#64748b', fontSize: 10, fontWeight: 700 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis 
                    domain={[0, 20]} 
                    tick={{ fill: '#64748b', fontSize: 10, fontWeight: 700 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ 
                      background: '#071630', 
                      borderRadius: '12px', 
                      color: '#ffffff', 
                      border: 'none',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                      fontFamily: 'sans-serif',
                      fontSize: '11px',
                      fontWeight: '700'
                    }}
                  />
                  <Bar dataKey="Moyenne" fill="#1a56db" radius={[6, 6, 0, 0]}>
                    {
                      chartData.map((entry, index) => {
                        const sub = currentChild.subjects[index];
                        return <Bar key={`cell-${index}`} dataKey="Moyenne" fill={sub?.color || '#1a56db'} />;
                      })
                    }
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Subjects detailed matrix layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
              {currentChild.subjects.map((sub, index) => (
                <div key={index} className="p-3.5 bg-slate-50/50 rounded-2xl border border-slate-100 flex items-center justify-between">
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-xs font-black text-[#071630] truncate">{sub.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold truncate">{sub.teacher}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span 
                      className="text-xs font-black px-2.5 py-1 rounded-xl block text-white"
                      style={{ backgroundColor: sub.color }}
                    >
                      {sub.grade.toFixed(1)}
                    </span>
                    <span className="text-[9px] text-slate-400 font-black mt-1 block">{sub.frequency}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card C: Recent Exam Grades Log */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] p-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-5">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                <h3 className="text-xs font-black text-[#071630] uppercase tracking-wider">Carnet de notes récent</h3>
              </div>
              <span className="text-[10px] text-slate-400 font-extrabold uppercase">Derniers devoirs notés</span>
            </div>

            <div className="space-y-3">
              {currentChild.recentGrades.map((grade, idx) => {
                const isGood = grade.grade >= 14;
                const isAverage = grade.grade >= 10 && grade.grade < 14;
                return (
                  <div 
                    key={idx} 
                    className="p-4 rounded-2xl border border-gray-50 bg-white hover:bg-slate-50/50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-[9px] font-black">
                          {grade.subject}
                        </span>
                        <span className="text-[10px] text-slate-400 font-bold">{grade.date}</span>
                      </div>
                      <h4 className="text-xs font-black text-[#071630]">{grade.exam}</h4>
                      <p className="text-[10px] text-slate-500 font-semibold">« {grade.appreciation} »</p>
                    </div>

                    <div className="flex items-center gap-4 self-end md:self-center">
                      <div className="text-right text-[10px] text-slate-400 font-bold leading-none">
                        <span>Coef: {grade.coef}</span>
                      </div>
                      <div className={`px-4 py-2.5 rounded-xl text-center shrink-0 min-w-[70px] ${
                        isGood 
                          ? 'bg-emerald-500/10 text-emerald-700' 
                          : isAverage 
                          ? 'bg-amber-500/10 text-amber-700' 
                          : 'bg-red-500/10 text-red-700'
                      }`}>
                        <span className="text-sm font-black block">{grade.grade}</span>
                        <span className="text-[9px] font-bold block opacity-75">/ {grade.outOf}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Sidebar Area (1 Column) */}
        <div className="space-y-6">
          
          {/* Main Teacher / Tutor Info Card */}
          <div className="bg-[#071630] text-white rounded-3xl p-6 relative overflow-hidden shadow-lg border border-white/5">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/2 rounded-full -mr-10 -mt-10"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/2 rounded-full -ml-8 -mb-8"></div>
            
            <span className="text-[10px] text-[#00a852] font-extrabold uppercase tracking-widest block mb-4">
              Professeur Référent
            </span>

            <div className="flex items-center gap-4">
              <img 
                src={currentChild.mainTeacher.avatar} 
                alt={currentChild.mainTeacher.name} 
                className="w-14 h-14 rounded-2xl object-cover border border-white/10 shadow-lg"
              />
              <div className="space-y-0.5">
                <h4 className="text-sm font-black text-white">{currentChild.mainTeacher.name}</h4>
                <p className="text-xs text-[#94a3b8] font-bold">{currentChild.mainTeacher.subject}</p>
                <span className="inline-flex items-center px-2 py-0.5 mt-1.5 rounded bg-[#00a852]/20 text-[#00a852] text-[9px] font-extrabold uppercase">
                  Tuteur Principal
                </span>
              </div>
            </div>

            <div className="space-y-3.5 mt-6 pt-5 border-t border-white/5 text-xs text-[#94a3b8] font-bold">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-white shrink-0">
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">Téléphone</span>
                  <a href={`tel:${currentChild.mainTeacher.phone}`} className="text-white hover:underline">
                    {currentChild.mainTeacher.phone}
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-white shrink-0">
                  <Mail className="w-3.5 h-3.5 text-blue-400" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">Email direct</span>
                  <a href={`mailto:${currentChild.mainTeacher.email}`} className="text-white hover:underline">
                    {currentChild.mainTeacher.email}
                  </a>
                </div>
              </div>
            </div>

            <button className="w-full mt-6 py-2.5 bg-[#1a56db] hover:bg-[#1546b8] text-white rounded-2xl text-[11px] font-black flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md shadow-blue-600/10 active:scale-98">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Envoyer un message</span>
            </button>
          </div>

          {/* Core Skills Profile Progress bars */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] p-6">
            <div className="flex items-center gap-2 border-b border-gray-100 pb-4 mb-5">
              <div className="w-2.5 h-2.5 rounded-full bg-pink-500"></div>
              <h3 className="text-xs font-black text-[#071630] uppercase tracking-wider">Compétences développées</h3>
            </div>

            <div className="space-y-4">
              {currentChild.skills.map((skill, index) => (
                <div key={index} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-slate-700">{skill.name}</span>
                    <span className="text-[#071630] font-black">{skill.percentage}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-1000"
                      style={{ 
                        width: `${skill.percentage}%`,
                        backgroundColor: skill.color 
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 p-3.5 bg-slate-50 rounded-2xl border border-slate-100 text-[10px] text-slate-500 font-bold leading-relaxed flex items-start gap-2.5">
              <Flame className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5" />
              <p>
                Ces compétences sont évaluées régulièrement par les tuteurs au terme de chaque rapport de séance.
              </p>
            </div>
          </div>

          {/* Homeworks checklist tracker */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] p-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-5">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                <h3 className="text-xs font-black text-[#071630] uppercase tracking-wider">Devoirs de la semaine</h3>
              </div>
              <span className="text-[10px] text-amber-600 font-extrabold bg-amber-50 px-2 py-0.5 rounded">
                {currentChild.homeworks.filter(h => h.status === 'pending').length} restants
              </span>
            </div>

            <div className="space-y-3">
              {currentChild.homeworks.map((hw) => {
                const isPending = hw.status === 'pending';
                return (
                  <div key={hw.id} className="flex items-start gap-3 p-3 bg-slate-50/50 rounded-2xl border border-slate-100 transition-colors">
                    <div className="mt-0.5 shrink-0">
                      {isPending ? (
                        <div className="w-4 h-4 rounded-full border-2 border-slate-300 flex items-center justify-center"></div>
                      ) : (
                        <CheckCircle className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 leading-tight space-y-0.5">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[9px] font-black text-slate-400 uppercase">{hw.subject}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                        <span className="text-[9px] font-bold text-[#1a56db]">{hw.dueDate}</span>
                      </div>
                      <p className="text-xs font-bold text-slate-800 truncate">{hw.title}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
