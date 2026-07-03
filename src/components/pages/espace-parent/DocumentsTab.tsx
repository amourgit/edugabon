import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Eye, 
  Search, 
  ChevronRight, 
  HardDrive, 
  Folder, 
  Layers, 
  Plus, 
  Info, 
  ExternalLink,
  CheckCircle,
  HelpCircle,
  Mail,
  ChevronDown
} from 'lucide-react';

export default function DocumentsTab() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('Tous');

  // Documents list matching mockup exactly
  const recentDocuments = [
    {
      name: 'Reçu de paiement - Mai 2024',
      category: 'Reçu',
      date: '20/05/2024',
      size: '158 Ko',
      tagColor: 'bg-emerald-50 text-emerald-600'
    },
    {
      name: 'Contrat de scolarité 2023-2024',
      category: 'Contrat',
      date: '05/09/2023',
      size: '512 Ko',
      tagColor: 'bg-blue-50 text-blue-600'
    },
    {
      name: 'Reçu de paiement - Avril 2024',
      category: 'Reçu',
      date: '18/04/2024',
      size: '142 Ko',
      tagColor: 'bg-emerald-50 text-emerald-600'
    },
    {
      name: 'Bulletin 2ème Trimestre',
      category: 'Bulletin',
      date: '20/03/2024',
      size: '1.2 Mo',
      tagColor: 'bg-purple-50 text-purple-600'
    },
    {
      name: 'Reçu de paiement - Mars 2024',
      category: 'Reçu',
      date: '20/03/2024',
      size: '145 Ko',
      tagColor: 'bg-emerald-50 text-emerald-600'
    }
  ];

  const categories = [
    { name: 'Reçu de paiement', count: 11 },
    { name: 'Contrats', count: 2 },
    { name: 'Bulletins scolaires', count: 4 },
    { name: 'Attestations', count: 3 },
    { name: 'Autres documents', count: 4 }
  ];

  const storageDetails = [
    { name: 'Reçu', size: '1.2 Go', color: 'bg-[#1a56db]' },
    { name: 'Contrats', size: '800 Mo', color: 'bg-[#3b82f6]' },
    { name: 'Bulletins', size: '300 Mo', color: 'bg-[#a855f7]' },
    { name: 'Autres', size: '100 Mo', color: 'bg-[#10b981]' }
  ];

  const handleDownload = (docName: string) => {
    alert(`Téléchargement de : ${docName}`);
  };

  const handlePreview = (docName: string) => {
    alert(`Prévisualisation de : ${docName}`);
  };

  const handleAction = (actionName: string) => {
    alert(`Déclenchement de l'action : ${actionName}`);
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header with custom description */}
      <div className="space-y-1">
        <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Documents</p>
        <h2 className="text-xl font-black text-[#071630]">Reçus & Documents</h2>
        <p className="text-xs text-[#94a3b8] font-semibold">Accédez à tous vos documents officiels et reçus de paiement</p>
      </div>

      {/* 2. Top Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Documents totaux */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between min-h-[90px]">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Documents totaux</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-xl font-black text-[#1a56db]">24</span>
            <span className="text-[9px] text-blue-500 font-black uppercase">Tous documents</span>
          </div>
        </div>

        {/* Card 2: Reçus de paiement */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between min-h-[90px]">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Reçus de paiement</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-xl font-black text-[#00a852]">11</span>
            <span className="text-[9px] text-emerald-600 font-black uppercase">Total reçus</span>
          </div>
        </div>

        {/* Card 3: Contrats */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between min-h-[90px]">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Contrats</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-xl font-black text-orange-500">2</span>
            <span className="text-[9px] text-orange-600 font-black uppercase">Contrats signés</span>
          </div>
        </div>

        {/* Card 4: Autres documents */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between min-h-[90px]">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Autres documents</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-xl font-black text-purple-600">11</span>
            <span className="text-[9px] text-purple-600 font-black uppercase">Divers documents</span>
          </div>
        </div>

      </div>

      {/* 3. Documents récents Card */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)]">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase">Documents récents</span>
          <button 
            onClick={() => alert('Affichage de la liste complète de tous les documents')}
            className="px-4 py-1.5 border border-indigo-100 hover:border-indigo-200 text-indigo-600 rounded-xl text-[10px] font-black transition-colors cursor-pointer bg-white"
          >
            Voir tous les documents
          </button>
        </div>

        {/* Table of documents */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs font-bold">
            <thead>
              <tr className="border-b border-gray-100 text-slate-400 text-[10px] uppercase tracking-wider">
                <th className="py-3 px-4">Nom du document</th>
                <th className="py-3 px-4">Catégorie</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Taille</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {recentDocuments.map((doc, idx) => (
                <tr key={idx} className="border-b border-gray-50 last:border-0 hover:bg-slate-50/30 transition-colors">
                  <td className="py-4 px-4 text-slate-800 font-black flex items-center gap-3">
                    <FileText className="w-4 h-4 text-indigo-500 shrink-0" />
                    <span>{doc.name}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${doc.tagColor}`}>
                      {doc.category}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-slate-400">{doc.date}</td>
                  <td className="py-4 px-4 text-slate-500">{doc.size}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-center gap-2.5">
                      <button 
                        onClick={() => handlePreview(doc.name)}
                        className="p-1.5 hover:bg-slate-100 text-slate-500 hover:text-[#071630] rounded-lg transition-colors cursor-pointer"
                        title="Prévisualiser"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDownload(doc.name)}
                        className="p-1.5 hover:bg-indigo-50 text-indigo-600 rounded-lg transition-colors cursor-pointer"
                        title="Télécharger"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. Split section: Catégories & Espace de Stockage */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Catégories de documents */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)] flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase block mb-4">Catégories de documents</span>
            
            <div className="space-y-3">
              {categories.map((cat, idx) => (
                <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0 hover:bg-slate-50/10 transition-colors">
                  <div className="flex items-center gap-2.5">
                    <Folder className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="text-xs font-black text-slate-700">{cat.name}</span>
                  </div>
                  <span className="text-[11px] font-black text-slate-400 bg-slate-50 px-2 py-0.5 rounded-md">
                    {cat.count} documents
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full mt-6 py-2.5 border border-indigo-100 hover:border-indigo-200 text-indigo-600 hover:bg-indigo-50/20 rounded-2xl text-[11px] font-black transition-colors cursor-pointer text-center">
            Voir toutes les catégories
          </button>
        </div>

        {/* Espace de stockage */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)] flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase block mb-1">Espace de stockage</span>
            
            <div className="mt-4">
              <h4 className="text-sm font-black text-[#071630]">2,4 Go utilisés</h4>
              <p className="text-[10px] text-slate-400 font-bold mt-0.5">sur 5 Go disponibles</p>
            </div>

            {/* Custom progress bar matching mock exactly */}
            <div className="w-full h-3 bg-slate-100 rounded-full mt-4 overflow-hidden flex">
              <div className="h-full bg-[#1a56db]" style={{ width: '24%' }} />
              <div className="h-full bg-[#3b82f6]" style={{ width: '16%' }} />
              <div className="h-full bg-[#a855f7]" style={{ width: '6%' }} />
              <div className="h-full bg-[#10b981]" style={{ width: '2%' }} />
            </div>
            <p className="text-[9px] text-slate-400 font-bold text-right mt-1.5">48% d'espace utilisé</p>

            {/* Storage breakdown */}
            <div className="grid grid-cols-2 gap-4 mt-5">
              {storageDetails.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${item.color}`} />
                  <div className="leading-none text-[11px] font-bold text-slate-500">
                    <span className="text-slate-700 block font-black">{item.name}</span>
                    <span className="text-[10px] text-slate-400 mt-0.5 inline-block">{item.size}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* 5. Actions rapides Row */}
      <div className="space-y-3">
        <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase block">Actions rapides</span>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card A */}
          <div 
            onClick={() => handleAction('Télécharger tout')}
            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col items-center text-center justify-between space-y-4 cursor-pointer hover:border-indigo-200 transition-all group min-h-[140px]"
          >
            <div className="w-10 h-10 bg-indigo-50 group-hover:bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center transition-colors">
              <Download className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs font-black text-slate-800">Télécharger tout</h4>
              <p className="text-[10px] text-slate-400 font-bold">Format ZIP</p>
            </div>
          </div>

          {/* Card B */}
          <div 
            onClick={() => handleAction('Demande d\'attestation')}
            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col items-center text-center justify-between space-y-4 cursor-pointer hover:border-indigo-200 transition-all group min-h-[140px]"
          >
            <div className="w-10 h-10 bg-indigo-50 group-hover:bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center transition-colors">
              <FileText className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs font-black text-slate-800">Demande d'attestation</h4>
              <p className="text-[10px] text-slate-400 font-bold">Nouvelle demande</p>
            </div>
          </div>

          {/* Card C */}
          <div 
            onClick={() => handleAction('Imprimer un reçu')}
            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col items-center text-center justify-between space-y-4 cursor-pointer hover:border-indigo-200 transition-all group min-h-[140px]"
          >
            <div className="w-10 h-10 bg-indigo-50 group-hover:bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center transition-colors">
              <Layers className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs font-black text-slate-800">Imprimer un reçu</h4>
              <p className="text-[10px] text-slate-400 font-bold">Sélectionner</p>
            </div>
          </div>

          {/* Card D */}
          <div 
            onClick={() => handleAction('Partager un document')}
            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col items-center text-center justify-between space-y-4 cursor-pointer hover:border-indigo-200 transition-all group min-h-[140px]"
          >
            <div className="w-10 h-10 bg-indigo-50 group-hover:bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center transition-colors">
              <Mail className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs font-black text-slate-800">Partager un document</h4>
              <p className="text-[10px] text-slate-400 font-bold">Envoyer par email</p>
            </div>
          </div>

        </div>
      </div>

      {/* 6. Bottom Help Support Blue-Green Request Banner */}
      <div className="bg-[#f0fdf4] border border-[#bbf7d0] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 shrink-0">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div className="space-y-0.5 text-center sm:text-left">
            <h4 className="text-xs font-black text-emerald-900">Besoin d'un document manquant ?</h4>
            <p className="text-[11px] text-emerald-700 font-bold">Notre équipe est là pour, nous vous aiderons à l'obtenir.</p>
          </div>
        </div>
        <button 
          onClick={() => alert(`Demande de document supplémentaire initiée...`)}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#00a852] hover:bg-[#009146] text-white text-[11px] font-black rounded-xl transition-all shadow-md shadow-emerald-500/10 shrink-0 cursor-pointer"
        >
          <span>Demander un document</span>
        </button>
      </div>

    </div>
  );
}
