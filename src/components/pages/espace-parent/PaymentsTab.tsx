import React, { useState } from 'react';
import { 
  Download, 
  ChevronDown, 
  Search, 
  Printer, 
  ExternalLink, 
  Info, 
  CheckCircle2, 
  FileText,
  Calendar,
  Smartphone,
  Building,
  CreditCard,
  Briefcase,
  History,
  TrendingUp,
  Percent,
  TrendingDown
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export default function PaymentsTab() {
  const [selectedSchoolYear, setSelectedSchoolYear] = useState('Année scolaire 2023 - 2024');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState('Tous les statuts');

  // Chart data for evolution of cumulative payments
  const paymentEvolutionData = [
    { name: 'Mai 2023', val: 15000, displayVal: '15K' },
    { name: 'Juin', val: 35000, displayVal: '35K' },
    { name: 'Juil.', val: 60000, displayVal: '60K' },
    { name: 'Sept.', val: 110000, displayVal: '110K' },
    { name: 'Nov.', val: 260000, displayVal: '260K' },
    { name: 'Fév.', val: 410000, displayVal: '410K' },
    { name: 'Avr.', val: 460000, displayVal: '460K' }
  ];

  // Pie chart data for payment methods
  const paymentMethodsData = [
    { name: 'Mobile Money', value: 207000, percentage: 45, color: '#3b82f6' },
    { name: 'Virement bancaire', value: 138000, percentage: 30, color: '#1e3a8a' },
    { name: 'Carte bancaire', value: 69000, percentage: 15, color: '#0d9488' },
    { name: 'Espèces', value: 46000, percentage: 10, color: '#eab308' }
  ];

  // Payments History Checklist data matching mockup exactly
  const paymentRecords = [
    {
      date: '18/04/2024',
      ref: 'PAY-2024-0078',
      desc: 'Acompte 3ème Trimestre',
      amount: '50 000 FCFA',
      method: 'Moov Money',
      status: 'Réussi'
    },
    {
      date: '05/02/2024',
      ref: 'PAY-2024-0056',
      desc: '2ème Trimestre (Déc. - Fév.)',
      amount: '150 000 FCFA',
      method: 'Virement',
      status: 'Réussi'
    },
    {
      date: '05/11/2023',
      ref: 'PAY-2023-0034',
      desc: '1er Trimestre (Sept. - Nov.)',
      amount: '150 000 FCFA',
      method: 'Airtel Money',
      status: 'Réussi'
    },
    {
      date: '01/09/2023',
      ref: 'PAY-2023-0012',
      desc: "Frais d'inscription",
      amount: '50 000 FCFA',
      method: 'Carte bancaire',
      status: 'Réussi'
    },
    {
      date: '15/07/2023',
      ref: 'PAY-2023-0008',
      desc: 'Fournitures scolaires',
      amount: '25 000 FCFA',
      method: 'Moov Money',
      status: 'Réussi'
    },
    {
      date: '10/06/2023',
      ref: 'PAY-2023-0005',
      desc: 'Manuels scolaires',
      amount: '20 000 FCFA',
      method: 'Virement',
      status: 'Réussi'
    },
    {
      date: '05/05/2023',
      ref: 'PAY-2023-0001',
      desc: 'Frais de dossier',
      amount: '15 000 FCFA',
      method: 'Airtel Money',
      status: 'Réussi'
    }
  ];

  const handleExport = () => {
    alert("Exportation de l'historique des paiements au format CSV/Excel...");
  };

  const handleDownloadReceipt = (recordRef: string) => {
    alert(`Téléchargement du reçu pour la transaction ${recordRef}`);
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header with Title, subtitle and Export button */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Historique</p>
          <h2 className="text-xl font-black text-[#071630]">Historique paiements</h2>
          <p className="text-xs text-[#94a3b8] font-semibold">Consultez l'historique de tous vos paiements effectués</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-end md:self-auto">
          {/* School Year Select */}
          <div className="relative">
            <select
              value={selectedSchoolYear}
              onChange={(e) => setSelectedSchoolYear(e.target.value)}
              className="pl-4 pr-9 py-2 bg-white border border-gray-200 rounded-xl text-xs font-black text-slate-700 cursor-pointer outline-none focus:border-indigo-500 appearance-none shadow-sm"
            >
              <option value="Année scolaire 2023 - 2024">Année scolaire 2023 - 2024</option>
              <option value="Année scolaire 2022 - 2023">Année scolaire 2022 - 2023</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Status Select */}
          <div className="relative">
            <select
              value={selectedStatusFilter}
              onChange={(e) => setSelectedStatusFilter(e.target.value)}
              className="pl-4 pr-9 py-2 bg-white border border-gray-200 rounded-xl text-xs font-black text-slate-700 cursor-pointer outline-none focus:border-indigo-500 appearance-none shadow-sm"
            >
              <option value="Tous les statuts">Tous les statuts</option>
              <option value="Réussi">Réussi</option>
              <option value="En attente">En attente</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Export Button */}
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-indigo-100 hover:border-indigo-200 text-indigo-600 rounded-xl text-xs font-black shadow-sm transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Exporter</span>
          </button>
        </div>
      </div>

      {/* 2. Top row metric badges */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total paiements */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total paiements</p>
            <h3 className="text-base font-black text-[#00a852]">325 000 FCFA</h3>
            <p className="text-[9px] text-slate-400 font-bold">Montant total payé</p>
          </div>
          <div className="w-10 h-10 bg-emerald-50 text-[#00a852] rounded-xl flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        {/* Nombre de paiements */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Nombre de paiements</p>
            <h3 className="text-base font-black text-[#071630]">7</h3>
            <p className="text-[9px] text-slate-400 font-bold">Transactions réalisées</p>
          </div>
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
        </div>

        {/* Dernier paiement */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Dernier paiement</p>
            <h3 className="text-base font-black text-orange-500">50 000 FCFA</h3>
            <p className="text-[9px] text-slate-400 font-bold">Le 18 Avril 2024</p>
          </div>
          <div className="w-10 h-10 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
        </div>

        {/* Moyenne paiement */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Moyenne paiement</p>
            <h3 className="text-base font-black text-purple-600">46 428 FCFA</h3>
            <p className="text-[9px] text-slate-400 font-bold">Par transaction</p>
          </div>
          <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center shrink-0">
            <Percent className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* 3. Liste des paiements card */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)]">
        <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase block mb-3">Liste des paiements</span>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs font-bold">
            <thead>
              <tr className="border-b border-gray-100 text-slate-400 text-[10px] uppercase tracking-wider">
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Référence</th>
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4">Montant</th>
                <th className="py-3 px-4">Méthode</th>
                <th className="py-3 px-4">Statut</th>
                <th className="py-3 px-4 text-center">Reçu</th>
              </tr>
            </thead>
            <tbody>
              {paymentRecords.map((item, idx) => (
                <tr key={idx} className="border-b border-gray-50 last:border-0 hover:bg-slate-50/30 transition-colors">
                  <td className="py-4 px-4 text-slate-400 font-medium">{item.date}</td>
                  <td className="py-4 px-4 text-slate-400 font-mono text-[11px]">{item.ref}</td>
                  <td className="py-4 px-4 text-slate-800 font-black">{item.desc}</td>
                  <td className="py-4 px-4 text-slate-800 font-extrabold">{item.amount}</td>
                  <td className="py-4 px-4 text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Smartphone className="w-3.5 h-3.5 text-slate-400" />
                      <span>{item.method}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-extrabold">
                      {item.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button
                      onClick={() => handleDownloadReceipt(item.ref)}
                      className="p-1.5 hover:bg-indigo-50 text-indigo-600 rounded-lg transition-colors inline-flex cursor-pointer"
                      title="Télécharger le reçu"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              
              {/* Total Summary Row matching mock exact pixel layout */}
              <tr className="bg-slate-50/50 font-black text-slate-800 border-t border-gray-100">
                <td className="py-4 px-4 text-[11px] uppercase tracking-wider" colSpan={3}>Total</td>
                <td className="py-4 px-4 text-sm font-black text-[#071630]">460 000 FCFA</td>
                <td className="py-4 px-4" colSpan={3}></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. Evolution & Methods Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Évolution des paiements */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)] flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase">Évolution des paiements</span>
            <p className="text-[11px] text-slate-400 font-bold mt-1">Montant payé au fil du temps</p>

            {/* Line Chart showing cumulative payments */}
            <div className="h-[210px] mt-6 w-full text-xs font-bold text-slate-400">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={paymentEvolutionData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    tickLine={false} 
                    axisLine={false} 
                    stroke="#94a3b8" 
                    tick={{ fontSize: 10, fontWeight: 'bold' }}
                  />
                  <YAxis 
                    domain={[0, 500000]} 
                    tickFormatter={(val) => `${val / 1000}k`}
                    tickCount={6} 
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
                    dataKey="val" 
                    stroke="#1a56db" 
                    strokeWidth={3} 
                    dot={{ fill: '#1a56db', strokeWidth: 2, r: 4 }} 
                    activeDot={{ r: 6 }} 
                  />
                </LineChart>
              </ResponsiveContainer>
              <div className="flex items-center justify-center gap-1.5 mt-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1a56db]" />
                <span className="text-[10px] text-slate-400 font-bold">Cumul des paiements (FCFA)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Moyens de paiement utilisés */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)] flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase">Moyens de paiement utilisés</span>
            <p className="text-[11px] text-slate-400 font-bold mt-1">Répartition par méthode de paiement</p>

            <div className="flex flex-col sm:flex-row items-center gap-6 mt-6">
              
              {/* Donut chart for payment method distribution */}
              <div className="relative w-32 h-32 shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={paymentMethodsData}
                      cx="50%"
                      cy="50%"
                      innerRadius={42}
                      outerRadius={56}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {paymentMethodsData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                
                {/* Center text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center leading-tight">
                  <span className="text-[9px] text-slate-400 font-bold uppercase">Total</span>
                  <span className="text-[11px] font-black text-[#071630]">460 000</span>
                  <span className="text-[8px] text-[#071630] font-bold">FCFA</span>
                </div>
              </div>

              {/* Legends list */}
              <div className="flex-1 space-y-2.5 w-full text-[11px] font-black text-slate-500">
                {paymentMethodsData.map((entry, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: entry.color }} />
                      <span className="text-slate-600 truncate max-w-[120px]">{entry.name}</span>
                    </div>
                    <span className="text-[#071630] shrink-0 font-extrabold">
                      {entry.percentage}% <span className="text-[10px] text-slate-400 font-medium">({entry.value.toLocaleString()} F)</span>
                    </span>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* 5. Bottom Informational Alert Info Banner */}
      <div className="bg-[#f0f7ff] border border-[#e0effe] rounded-2xl p-4 flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-600 shrink-0 mt-0.5">
          <Info className="w-4.5 h-4.5" />
        </div>
        <div className="space-y-0.5">
          <h4 className="text-xs font-black text-blue-900">Bon à savoir</h4>
          <p className="text-[11px] text-blue-700 font-bold leading-relaxed">
            Tous vos paiements sont sécurisés et vos reçus sont téléchargeables et disponibles à tout moment dans la section <strong>"Reçus & Documents"</strong>.
          </p>
        </div>
      </div>

    </div>
  );
}
