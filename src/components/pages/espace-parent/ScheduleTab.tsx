import React, { useState } from 'react';
import { 
  Calendar, 
  Printer, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight, 
  Info, 
  CheckCircle, 
  BookOpen, 
  FileText, 
  Clock, 
  HelpCircle,
  MapPin,
  User,
  Shield,
  PenTool,
  Check,
  AlertCircle,
  Headphones,
  ArrowRight
} from 'lucide-react';

interface CalendarCourse {
  id: string;
  subject: string;
  time: string;
  dayIndex: number; // 0 for Lundi, 1 for Mardi...
  dayLabel: string;
  dateLabel: string;
  teacher: string;
  status: 'declared' | 'upcoming' | 'validated' | 'cancelled';
  statusText: string;
  location: string;
}

export default function ScheduleTab() {
  const [selectedWeek, setSelectedWeek] = useState('Semaine du 20 au 26 Mai 2024');
  const [activeView, setActiveView] = useState<'week' | 'month'>('week');
  
  // Interactive selected course state, defaults to Mathématiques
  const [selectedCourse, setSelectedCourse] = useState<CalendarCourse>({
    id: 'maths-1',
    subject: 'Mathématiques',
    time: '15h00 - 17h00',
    dayIndex: 0,
    dayLabel: 'Lundi 20 Mai 2024',
    dateLabel: 'Aujourd\'hui - Lundi 20 Mai 2024',
    teacher: 'M. NZANG',
    status: 'declared',
    statusText: 'À signer',
    location: 'Domicile'
  });

  // All weekly courses as represented in the design mockup
  const weeklyCourses: CalendarCourse[] = [
    {
      id: 'maths-1',
      subject: 'Mathématiques',
      time: '15h00 - 17h00',
      dayIndex: 0, // Lundi 20
      dayLabel: 'Lundi 20',
      dateLabel: 'Aujourd\'hui - Lundi 20 Mai 2024',
      teacher: 'M. NZANG',
      status: 'declared',
      statusText: 'À signer',
      location: 'Domicile'
    },
    {
      id: 'french-1',
      subject: 'Français',
      time: '14h00 - 16h00',
      dayIndex: 1, // Mardi 21
      dayLabel: 'Mardi 21',
      dateLabel: 'Mardi 21 Mai 2024',
      teacher: 'Mme. DUPONT',
      status: 'validated',
      statusText: 'Validé',
      location: 'Domicile'
    },
    {
      id: 'french-2',
      subject: 'Français',
      time: '15h00 - 17h00',
      dayIndex: 2, // Mercredi 22
      dayLabel: 'Mercredi 22',
      dateLabel: 'Mercredi 22 Mai 2024',
      teacher: 'Mme. DUPONT',
      status: 'upcoming',
      statusText: 'À venir',
      location: 'Domicile'
    },
    {
      id: 'english-1',
      subject: 'Anglais',
      time: '15h00 - 17h00',
      dayIndex: 4, // Vendredi 24
      dayLabel: 'Vendredi 24',
      dateLabel: 'Vendredi 24 Mai 2024',
      teacher: 'M. NZANG',
      status: 'validated',
      statusText: 'Validé',
      location: 'Domicile'
    }
  ];

  const daysOfWeek = [
    { label: 'Lundi 20', shortLabel: 'Lun 20', index: 0 },
    { label: 'Mardi 21', shortLabel: 'Mar 21', index: 1 },
    { label: 'Mercredi 22', shortLabel: 'Mer 22', index: 2 },
    { label: 'Jeudi 23', shortLabel: 'Jeu 23', index: 3 },
    { label: 'Vendredi 24', shortLabel: 'Ven 24', index: 4 },
    { label: 'Samedi 25', shortLabel: 'Sam 25', index: 5 },
    { label: 'Dimanche 26', shortLabel: 'Dim 26', index: 6 }
  ];

  const timeSlots = [
    '08h00 - 10h00',
    '10h00 - 12h00',
    '12h00 - 14h00',
    '14h00 - 16h00',
    '16h00 - 18h00',
    '18h00 - 20h00'
  ];

  // Helper to retrieve status color styling matching the pixels exactly
  const getCourseStyles = (status: string, isSelected: boolean) => {
    const ringClass = isSelected ? 'ring-2 ring-indigo-600 ring-offset-1 scale-[1.02]' : '';
    switch (status) {
      case 'declared': // Blue style (À signer)
        return `bg-[#eff6ff] border border-[#bfdbfe] text-[#1e40af] ${ringClass}`;
      case 'validated': // Green style (Validé)
        return `bg-[#f0fdf4] border border-[#bbf7d0] text-[#166534] ${ringClass}`;
      case 'upcoming': // Orange style (À venir)
        return `bg-[#fff7ed] border border-[#fed7aa] text-[#9a3412] ${ringClass}`;
      case 'cancelled': // Gray style (Annulé)
        return `bg-[#f8fafc] border border-[#e2e8f0] text-[#64748b] ${ringClass}`;
      default:
        return `bg-gray-50 border border-gray-200 text-gray-700 ${ringClass}`;
    }
  };

  const handleSignPresence = () => {
    // Interactive action when signing presence
    alert(`La présence pour le cours de ${selectedCourse.subject} a été signée avec succès.`);
    // Update local state status to validated
    if (selectedCourse.id === 'maths-1') {
      setSelectedCourse({
        ...selectedCourse,
        status: 'validated',
        statusText: 'Validé'
      });
    }
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header Tools / Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Planification</p>
          <h2 className="text-xl font-black text-[#071630]">Emploi du temps</h2>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-auto">
          {/* Week Dropdown */}
          <div className="relative">
            <select
              value={selectedWeek}
              onChange={(e) => setSelectedWeek(e.target.value)}
              className="pl-4 pr-9 py-2 bg-white border border-gray-200 rounded-xl text-xs font-black text-slate-700 cursor-pointer outline-none focus:border-indigo-500 appearance-none shadow-sm"
            >
              <option value="Semaine du 20 au 26 Mai 2024">Semaine du 20 au 26 Mai 2024</option>
              <option value="Semaine du 27 Mai au 02 Juin 2024">Semaine du 27 Mai au 02 Juin 2024</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Print button */}
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 hover:border-gray-300 text-slate-600 rounded-xl text-xs font-black shadow-sm transition-colors cursor-pointer">
            <Printer className="w-4 h-4" />
            <span>Imprimer</span>
          </button>
        </div>
      </div>

      {/* 2. Quick Stat Info Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        
        {/* Total hours */}
        <div className="bg-white rounded-2xl p-3 sm:p-4 border border-gray-100 shadow-sm flex flex-col justify-between min-w-0">
          <p className="text-[9px] sm:text-[10px] text-slate-400 font-bold uppercase tracking-wider truncate">Total heures / semaine</p>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mt-1 sm:mt-2 gap-0.5 min-w-0">
            <span className="text-sm sm:text-base md:text-xl font-black text-[#1a56db]">6h</span>
            <span className="text-[8px] sm:text-[10px] text-slate-400 font-extrabold uppercase truncate">3 séances</span>
          </div>
        </div>

        {/* Next class */}
        <div className="bg-white rounded-2xl p-3 sm:p-4 border border-gray-100 shadow-sm flex flex-col justify-between min-w-0">
          <p className="text-[9px] sm:text-[10px] text-slate-400 font-bold uppercase tracking-wider truncate">Prochain cours</p>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mt-1 sm:mt-2 gap-0.5 min-w-0">
            <span className="text-sm sm:text-base md:text-xl font-black text-emerald-600 truncate">Aujourd'hui</span>
            <span className="text-[8px] sm:text-[10px] text-slate-400 font-extrabold uppercase truncate">15h00-17h00</span>
          </div>
        </div>

        {/* Subject of the day */}
        <div className="bg-white rounded-2xl p-3 sm:p-4 border border-gray-100 shadow-sm flex flex-col justify-between min-w-0">
          <p className="text-[9px] sm:text-[10px] text-slate-400 font-bold uppercase tracking-wider truncate">Matière du jour</p>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mt-1 sm:mt-2 gap-0.5 min-w-0">
            <span className="text-sm sm:text-base md:text-xl font-black text-[#071630] truncate">Mathématiques</span>
            <span className="text-[8px] sm:text-[10px] text-slate-400 font-extrabold uppercase truncate">M. NZANG</span>
          </div>
        </div>

        {/* Presence status */}
        <div className="bg-white rounded-2xl p-3 sm:p-4 border border-gray-100 shadow-sm flex flex-col justify-between min-w-0">
          <p className="text-[9px] sm:text-[10px] text-slate-400 font-bold uppercase tracking-wider truncate">Statut présence</p>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mt-1 sm:mt-2 gap-0.5 min-w-0">
            <span className="text-sm sm:text-base md:text-xl font-black text-orange-500 truncate">À signer</span>
            <span className="text-[8px] sm:text-[10px] text-slate-400 font-extrabold uppercase truncate">1 déclaré</span>
          </div>
        </div>

      </div>

      {/* 3. Filter Options & Legends Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-1 border-b border-gray-100 pb-3">
        {/* Toggle Buttons */}
        <div className="flex items-center bg-gray-100 p-0.5 rounded-xl self-start">
          <button 
            onClick={() => setActiveView('week')}
            className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
              activeView === 'week' 
                ? 'bg-[#1a56db] text-white shadow-sm' 
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Vue semaine
          </button>
          <button 
            onClick={() => setActiveView('month')}
            className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
              activeView === 'month' 
                ? 'bg-[#1a56db] text-white shadow-sm' 
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Vue mois
          </button>
        </div>

        {/* Legend dots */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-[10px] sm:text-[11px] font-black text-slate-500">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[#eff6ff] border border-blue-300 rounded-full" />
            <span>Déclaré</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[#fff7ed] border border-orange-300 rounded-full" />
            <span>À venir</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[#f0fdf4] border border-emerald-300 rounded-full" />
            <span>Validé</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[#f8fafc] border border-gray-300 rounded-full" />
            <span>Annulé</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator for mobile */}
      <div className="flex sm:hidden items-center gap-1.5 text-[10px] font-bold text-[#1a56db] bg-[#1a56db]/5 px-3 py-2 rounded-xl border border-[#1a56db]/10 select-none">
        <Info className="w-3.5 h-3.5 shrink-0" />
        <span>Glissez vers la droite pour voir tous les jours de la semaine.</span>
      </div>

      {/* 4. The Schedule Table Grid */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)] overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full border-collapse table-fixed min-w-[880px]">
            {/* Table Header */}
            <thead>
              <tr className="border-b border-gray-100 bg-slate-50/50">
                <th className="w-20 sm:w-28 p-2.5 sm:p-4 text-left text-[10px] sm:text-[11px] font-black text-slate-400 uppercase tracking-wider">
                  Heure
                </th>
                {daysOfWeek.map((day) => (
                  <th key={day.index} className="p-2 sm:p-4 text-center text-[10px] sm:text-[11px] font-black text-slate-500 uppercase tracking-wider">
                    <span className="hidden sm:inline">{day.label}</span>
                    <span className="sm:hidden">{day.shortLabel}</span>
                  </th>
                ))}
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {timeSlots.map((slot) => {
                // Parse slot hours
                const slotStart = parseInt(slot.split('h')[0]);

                return (
                  <tr key={slot} className="border-b border-gray-50 last:border-0 hover:bg-slate-50/20 transition-colors">
                    {/* Hour Column */}
                    <td className="p-2.5 sm:p-4 text-left text-[10px] sm:text-xs font-bold text-slate-400 bg-slate-50/20">
                      {slot}
                    </td>

                    {/* Day Columns */}
                    {daysOfWeek.map((day) => {
                      // Find course matching day and slot
                      const course = weeklyCourses.find(c => {
                        const courseStart = parseInt(c.time.split('h')[0]);
                        return c.dayIndex === day.index && (
                          courseStart === slotStart || 
                          (slotStart === 14 && courseStart === 15) || // Put 15h course in the 14h-16h slot
                          (slotStart === 16 && courseStart === 15) // Or visual placeholder
                        );
                      });

                      // To prevent double rendering the 15h-17h course on both slots, render only when slot is 14h-16h or 16h-18h
                      const shouldRender = course ? (
                        course.time === '15h00 - 17h00' 
                          ? slotStart === 14 // Render in the 14h-16h cell as a span
                          : true
                      ) : false;

                      return (
                        <td key={day.index} className="p-1 sm:p-2 h-20 sm:h-24 align-middle border-r last:border-0 border-gray-50/55 relative">
                          {shouldRender && course && (
                            <button
                              onClick={() => setSelectedCourse(course)}
                              className={`absolute inset-x-1 inset-y-1 sm:inset-x-2 sm:inset-y-1.5 p-1 sm:p-2 rounded-lg sm:rounded-xl text-left flex flex-col justify-between transition-all cursor-pointer ${getCourseStyles(
                                course.status,
                                selectedCourse.id === course.id
                              )}`}
                            >
                              <div className="space-y-0.5 min-w-0 w-full">
                                <h4 className="text-[10px] sm:text-[11px] font-black leading-tight truncate w-full">{course.subject}</h4>
                                <p className="text-[8px] sm:text-[9px] font-bold opacity-80 leading-none truncate w-full">{course.time}</p>
                              </div>
                              <span className="text-[8px] sm:text-[9px] font-extrabold px-1 sm:px-1.5 py-0.5 rounded bg-white/40 self-start truncate max-w-full">
                                {course.statusText}
                              </span>
                            </button>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. Bottom Split: selected class details & reminders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Detail Panel */}
        <div className="bg-white rounded-3xl p-4 sm:p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase">Détail du cours sélectionné</span>
            
            <div className="flex items-center gap-3.5 mt-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-50 text-blue-600 rounded-xl sm:rounded-2xl flex items-center justify-center font-black text-lg sm:text-xl shrink-0">
                📚
              </div>
              <div className="space-y-0.5 min-w-0">
                <h3 className="text-sm sm:text-base font-black text-[#071630] truncate">{selectedCourse.subject}</h3>
                <p className="text-[10px] sm:text-xs text-[#94a3b8] font-bold truncate">{selectedCourse.dateLabel}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-y-3 sm:gap-y-4 gap-x-4 sm:gap-x-6 mt-5 text-[11px] sm:text-xs text-slate-600 font-bold">
              <div className="space-y-0.5 pb-1.5 border-b border-gray-50">
                <span className="text-[9px] sm:text-[10px] text-slate-400 uppercase tracking-wide font-black">Heure</span>
                <p className="text-slate-800 font-extrabold text-xs sm:text-sm">{selectedCourse.time}</p>
              </div>

              <div className="space-y-0.5 pb-1.5 border-b border-gray-50">
                <span className="text-[9px] sm:text-[10px] text-slate-400 uppercase tracking-wide font-black">Enseignant</span>
                <p className="text-indigo-600 font-extrabold text-xs sm:text-sm truncate">{selectedCourse.teacher}</p>
              </div>

              <div className="space-y-0.5 pb-1.5 border-b border-gray-50">
                <span className="text-[9px] sm:text-[10px] text-slate-400 uppercase tracking-wide font-black">Statut</span>
                <p className={`font-extrabold text-xs sm:text-sm ${selectedCourse.status === 'validated' ? 'text-emerald-600' : 'text-orange-500'}`}>
                  {selectedCourse.statusText}
                </p>
              </div>

              <div className="space-y-0.5 pb-1.5 border-b border-gray-50">
                <span className="text-[9px] sm:text-[10px] text-slate-400 uppercase tracking-wide font-black">Lieu</span>
                <p className="text-slate-800 font-extrabold text-xs sm:text-sm truncate">{selectedCourse.location}</p>
              </div>
            </div>
          </div>

          {selectedCourse.status === 'declared' ? (
            <button
              onClick={handleSignPresence}
              className="w-full mt-5 py-2.5 sm:py-3 bg-[#1a56db] hover:bg-[#1546b8] text-white rounded-xl sm:rounded-2xl text-[11px] sm:text-xs font-black flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-500/10 cursor-pointer"
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>Signer la présence</span>
            </button>
          ) : (
            <div className="mt-5 p-3 bg-emerald-50 border border-emerald-100 rounded-xl sm:rounded-2xl flex items-center gap-2.5 text-[10px] sm:text-xs font-black text-emerald-800">
              <CheckCircle className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-[#137333] shrink-0" />
              <span>Ce cours est validé et signé pour le calcul de facturation.</span>
            </div>
          )}
        </div>

        {/* Rules & Reminders Panel */}
        <div className="bg-white rounded-3xl p-4 sm:p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col justify-between space-y-5 sm:space-y-6">
          <div>
            <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase">Règles & Rappels</span>
            
            <div className="space-y-3.5 sm:space-y-4 mt-4 text-[11px] sm:text-xs text-slate-600 font-bold">
              <div className="flex items-start gap-2.5 sm:gap-3">
                <div className="w-5.5 h-5.5 sm:w-6 sm:h-6 bg-slate-100 text-slate-500 rounded-full flex items-center justify-center shrink-0 text-[10px] font-black">
                  ✓
                </div>
                <p className="leading-relaxed">Veuillez signer la présence après chaque cours dispensé.</p>
              </div>

              <div className="flex items-start gap-2.5 sm:gap-3">
                <div className="w-5.5 h-5.5 sm:w-6 sm:h-6 bg-slate-100 text-slate-500 rounded-full flex items-center justify-center shrink-0 text-[10px] font-black">
                  ✓
                </div>
                <p className="leading-relaxed">Les cours doivent être validés pour le calcul des heures.</p>
              </div>

              <div className="flex items-start gap-2.5 sm:gap-3">
                <div className="w-5.5 h-5.5 sm:w-6 sm:h-6 bg-slate-100 text-slate-500 rounded-full flex items-center justify-center shrink-0 text-[10px] font-black">
                  ✓
                </div>
                <p className="leading-relaxed">En cas d'absence, merci de prévenir 2h à l'avance.</p>
              </div>
            </div>
          </div>

          {/* Minimal green assist banner */}
          <div className="p-3.5 sm:p-4 bg-[#f0fdf4] border border-[#bbf7d0] rounded-xl sm:rounded-2xl flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-7.5 h-7.5 sm:w-8 sm:h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center text-emerald-600 shrink-0">
                <Headphones className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <div className="space-y-0.5">
                <h5 className="text-[9px] sm:text-[10px] font-black text-emerald-900 leading-tight">Besoin d'aide ?</h5>
                <p className="text-[8px] sm:text-[9px] text-emerald-700 font-bold">Contactez notre support</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-emerald-500 shrink-0" />
          </div>
        </div>

      </div>

    </div>
  );
}
