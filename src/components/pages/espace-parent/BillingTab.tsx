import React, { useState } from 'react';
import { 
  CreditCard, 
  Download, 
  HelpCircle, 
  Info, 
  CheckCircle, 
  X, 
  Wallet, 
  Calendar, 
  FileText, 
  Smartphone, 
  Building, 
  MessageCircle, 
  ChevronRight,
  TrendingUp,
  Percent,
  Plus
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip 
} from 'recharts';

export default function BillingTab() {
  const [showBanner, setShowBanner] = useState(true);

  // Donut chart data for fee distribution (Mars - Mai 2024: 150,000 FCFA)
  const distributionData = [
    { name: 'Cours particuliers', value: 90000, percentage: 60, color: '#1a56db' },
    { name: 'Frais administratifs', value: 30000, percentage: 20, color: '#3b82f6' },
    { name: 'Supports pédagogiques', value: 15000, percentage: 10, color: '#a855f7' },
    { name: 'Autres frais', value: 15000, percentage: 10, color: '#10b981' }
  ];

  // Payments timeline/schedule data
  const billingSchedule = [
    {
      description: '1er Trimestre (Sept. - Nov.)',
      dueDate: '05/11/2023',
      amount: '150 000 FCFA',
      status: 'paid',
      statusLabel: 'Payé'
    },
    {
      description: '2ème Trimestre (Déc. - Fév.)',
      dueDate: '05/02/2024',
      amount: '150 000 FCFA',
      status: 'paid',
      statusLabel: 'Payé'
    },
    {
      description: '3ème Trimestre (Mars - Mai)',
      dueDate: '05/05/2024',
      amount: '150 000 FCFA',
      status: 'pending',
      statusLabel: 'En attente'
    },
    {
      description: "Frais d'inscription",
      dueDate: '01/09/2023',
      amount: '50 000 FCFA',
      status: 'paid',
      statusLabel: 'Payé'
    }
  ];

  const handlePayNow = (itemDesc: string) => {
    alert(`Redirection vers l'interface de paiement sécurisée pour : ${itemDesc}`);
  };

  return (
    <div className="space-y-6">
      
      {/* Top section titles */}
      <div className="space-y-1">
        <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Facturation</p>
        <h2 className="text-xl font-black text-[#071630]">Ma facturation</h2>
        <p className="text-xs text-[#94a3b8] font-semibold">Consultez votre situation financière et vos factures</p>
      </div>

      {/* 1. Quick Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Solde à payer */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Solde à payer</p>
            <h3 className="text-lg font-black text-red-500">125 000 FCFA</h3>
            <p className="text-[9px] text-slate-400 font-bold">Échéance : 05/06/2024</p>
          </div>
          <div className="w-10 h-10 bg-red-50 text-red-500 rounded-xl flex items-center justify-center shrink-0">
            <Wallet className="w-5 h-5" />
          </div>
        </div>

        {/* Total facturé */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total facturé</p>
            <h3 className="text-lg font-black text-[#071630]">450 000 FCFA</h3>
            <p className="text-[9px] text-slate-400 font-bold">Année scolaire 2023 - 2024</p>
          </div>
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
        </div>

        {/* Total payé */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total payé</p>
            <h3 className="text-lg font-black text-[#00a852]">325 000 FCFA</h3>
            <p className="text-[9px] text-emerald-600 font-extrabold">72% du total</p>
          </div>
          <div className="w-10 h-10 bg-emerald-50 text-[#00a852] rounded-xl flex items-center justify-center shrink-0">
            <CheckCircle className="w-5 h-5" />
          </div>
        </div>

        {/* Paiements en attente */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Paiements en attente</p>
            <h3 className="text-lg font-black text-orange-500">1 facture</h3>
            <p className="text-[9px] text-slate-400 font-bold">En attente de règlement</p>
          </div>
          <div className="w-10 h-10 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* 2. Échéancier de paiement Card */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)]">
        <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase">Échéancier de paiement</span>
        
        <div className="overflow-x-auto mt-4">
          <table className="w-full border-collapse text-left text-xs font-bold">
            <thead>
              <tr className="border-b border-gray-100 text-slate-400 text-[10px] uppercase tracking-wider">
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4">Date d'échéance</th>
                <th className="py-3 px-4">Montant</th>
                <th className="py-3 px-4">Statut</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {billingSchedule.map((item, idx) => (
                <tr key={idx} className="border-b border-gray-50 last:border-0 hover:bg-slate-50/30 transition-colors">
                  <td className="py-4 px-4 text-slate-800 font-black">{item.description}</td>
                  <td className="py-4 px-4 text-slate-400">{item.dueDate}</td>
                  <td className="py-4 px-4 text-slate-800 font-extrabold">{item.amount}</td>
                  <td className="py-4 px-4">
                    {item.status === 'paid' ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-extrabold">
                        {item.statusLabel}
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-600 text-[10px] font-extrabold">
                        {item.statusLabel}
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-center">
                    {item.status === 'paid' ? (
                      <button 
                        onClick={() => alert(`Téléchargement de la facture : ${item.description}`)}
                        className="p-1.5 hover:bg-indigo-50 text-indigo-600 rounded-lg transition-colors inline-flex cursor-pointer"
                        title="Télécharger la facture"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        onClick={() => handlePayNow(item.description)}
                        className="px-4 py-1.5 bg-[#1a56db] hover:bg-[#1546b8] text-white text-[10px] font-black rounded-lg transition-all shadow-sm cursor-pointer"
                      >
                        Payer
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. Lower Section: Details and distribution of pending invoices */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Détail de la facture en attente */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)] flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase">Détail de la facture en attente</span>
            
            <div className="mt-5 space-y-4">
              <div className="grid grid-cols-2 gap-4 pb-3 border-b border-gray-50 text-xs">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Facture N°</p>
                  <p className="text-[#071630] font-black mt-0.5">FAC-2023-0456</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Sous-total</p>
                  <p className="text-[#071630] font-extrabold mt-0.5">150 000 FCFA</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pb-3 border-b border-gray-50 text-xs">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Période</p>
                  <p className="text-slate-800 font-bold mt-0.5">Mars - Mai 2024</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Réduction</p>
                  <p className="text-emerald-600 font-black mt-0.5">- 25 000 FCFA</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pb-1 text-xs">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Date d'échéance</p>
                  <p className="text-slate-500 font-bold mt-0.5">05/05/2024</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Total à payer</p>
                  <p className="text-red-500 font-black text-sm mt-0.5">125 000 FCFA</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Répartition des frais */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)] flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase">Répartition des frais</span>
            
            <div className="flex flex-col sm:flex-row items-center gap-6 mt-4">
              
              {/* Donut Chart with Recharts */}
              <div className="relative w-32 h-32 shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={distributionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={42}
                      outerRadius={56}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {distributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                
                {/* Center text of donut chart */}
                <div className="absolute inset-0 flex flex-col items-center justify-center leading-tight">
                  <span className="text-[9px] text-slate-400 font-bold uppercase">Total</span>
                  <span className="text-[11px] font-black text-[#071630]">150 000</span>
                  <span className="text-[8px] text-[#071630] font-bold">FCFA</span>
                </div>
              </div>

              {/* Legend checklist */}
              <div className="flex-1 space-y-2 w-full text-[11px] font-black text-slate-500">
                {distributionData.map((entry, index) => (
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

      {/* 4. Moyens de paiement Row */}
      <div className="space-y-3">
        <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase block">Moyens de paiement</span>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Mobile Money */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col justify-between text-center space-y-4">
            <div className="space-y-2">
              <span className="text-[9px] text-slate-400 font-bold uppercase block">Paiement mobile</span>
              
              <div className="flex justify-center items-center gap-3.5 py-1.5">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/d/df/Moov_Africa_Logo.png" 
                  alt="Moov Money" 
                  className="h-6 object-contain rounded"
                  onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
                />
                <span className="text-xs font-black text-slate-800">Moov / Airtel</span>
              </div>
              <p className="text-[10px] text-slate-500 font-bold">Payez facilement via Mobile Money</p>
            </div>
            
            <button
              onClick={() => handlePayNow('Mobile Money')}
              className="w-full py-2 bg-[#1a56db] hover:bg-[#1546b8] text-white text-[10px] font-black rounded-xl transition-all cursor-pointer"
            >
              Payer
            </button>
          </div>

          {/* Virement bancaire */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col justify-between text-center space-y-4">
            <div className="space-y-2">
              <span className="text-[9px] text-slate-400 font-bold uppercase block">Virement bancaire</span>
              <div className="flex justify-center items-center gap-2.5 py-1.5">
                <Building className="w-5 h-5 text-indigo-600" />
                <span className="text-xs font-black text-slate-800">Compte Educagabon</span>
              </div>
              <p className="text-[10px] text-slate-500 font-bold">Effectuez un virement bancaire</p>
            </div>
            
            <button
              onClick={() => handlePayNow('Virement Bancaire')}
              className="w-full py-2 bg-[#1a56db] hover:bg-[#1546b8] text-white text-[10px] font-black rounded-xl transition-all cursor-pointer"
            >
              Payer
            </button>
          </div>

          {/* Carte bancaire */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col justify-between text-center space-y-4">
            <div className="space-y-2">
              <span className="text-[9px] text-slate-400 font-bold uppercase block">Carte bancaire</span>
              <div className="flex justify-center items-center gap-3 py-1.5">
                <span className="text-xs font-black text-slate-800">Visa / Mastercard</span>
              </div>
              <p className="text-[10px] text-slate-500 font-bold">Payez par carte bancaire</p>
            </div>
            
            <button
              onClick={() => handlePayNow('Carte Bancaire')}
              className="w-full py-2 bg-[#1a56db] hover:bg-[#1546b8] text-white text-[10px] font-black rounded-xl transition-all cursor-pointer"
            >
              Payer
            </button>
          </div>

        </div>
      </div>

      {/* 5. Bottom Help Assistance Banner */}
      <div className="bg-[#f0fdf4] border border-[#bbf7d0] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 shrink-0">
            <Info className="w-5 h-5" />
          </div>
          <div className="space-y-0.5 text-center sm:text-left">
            <h4 className="text-xs font-black text-emerald-900">Besoin d'assistance ?</h4>
            <p className="text-[11px] text-emerald-700 font-bold">Notre équipe est disponible pour vous accompagner</p>
          </div>
        </div>
        <button 
          onClick={() => alert(`Ouverture du chat d'assistance...`)}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#00a852] hover:bg-[#009146] text-white text-[11px] font-black rounded-xl transition-all shadow-md shadow-emerald-500/10 shrink-0 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Contacter le support</span>
        </button>
      </div>

    </div>
  );
}
