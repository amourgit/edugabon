import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Send, 
  Phone, 
  MoreVertical, 
  Paperclip, 
  Smile, 
  Mic, 
  ChevronLeft, 
  Check, 
  CheckCheck, 
  FileText, 
  Download, 
  Lock, 
  Plus, 
  MessageSquare, 
  HelpCircle,
  Sparkles,
  Info,
  ChevronDown
} from 'lucide-react';

interface Message {
  id: number;
  isMe: boolean;
  text: string;
  time: string;
  attachment?: {
    name: string;
    size: string;
  };
  image?: string;
  isRead?: boolean;
}

interface Thread {
  id: number;
  sender: string;
  subject: string;
  time: string;
  unreadCount: number;
  preview: string;
  role: string;
  isOnline: boolean;
  avatar: string;
  isVerified?: boolean;
  messages: Message[];
}

export default function MessagesTab() {
  const [selectedThreadId, setSelectedThreadId] = useState<number>(1);
  const [replyText, setReplyText] = useState<string>('');
  const [chatSearch, setChatSearch] = useState<string>('');
  const [mobileView, setMobileView] = useState<'list' | 'chat'>('list');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  
  // Chat scroll container reference
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Stateful Threads & Messages
  const [threads, setThreads] = useState<Thread[]>([
    {
      id: 1,
      sender: 'M. NZANG',
      subject: 'Devoir maison - Mathématiques',
      time: '10:30',
      unreadCount: 2,
      preview: 'Bonjour Mme. Ndong, veuillez trouver le...',
      role: 'Mathématiques',
      isOnline: true,
      isVerified: true,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80',
      messages: [
        {
          id: 101,
          isMe: false,
          text: `Bonjour Mme. Ndong,\n\nVeuillez trouver ci-joint le devoir maison de Mathématiques assigné à Kevin. La date limite de remise est fixée au 27 Mai 2024.\n\nN'hésitez pas à me contacter si vous avez des questions.\n\nCordialement,`,
          time: '10:30',
          attachment: {
            name: 'Devoir_Maths_20_Mai.pdf',
            size: 'PDF - 2.4 Mo'
          }
        }
      ]
    },
    {
      id: 2,
      sender: 'Mme. OBAME',
      subject: 'Réunion parents - 25 Mai',
      time: 'Hier',
      unreadCount: 1,
      preview: 'Nous organisons une réunion de parents...',
      role: 'Français',
      isOnline: false,
      isVerified: true,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
      messages: [
        {
          id: 201,
          isMe: false,
          text: `Chers parents, nous organisons une réunion générale ce samedi 25 mai à 10h.`,
          time: 'Hier à 15:40'
        }
      ]
    },
    {
      id: 3,
      sender: 'EDUGABON Secrétariat',
      subject: 'Offre Spéciale d\'Étude',
      time: '20 Mai',
      unreadCount: 0,
      preview: 'Profitez de nos remises exceptionnelles...',
      role: 'Administration',
      isOnline: true,
      isVerified: true,
      avatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=150&h=150&q=80',
      messages: [
        {
          id: 301,
          isMe: false,
          text: `Chers parents,\n\nBoostez la réussite scolaire de Kevin pour ce 3ème trimestre ! Nous lançons une campagne de soutien scolaire personnalisé avec nos tuteurs.`,
          time: '20 Mai, 14:15',
          image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80'
        }
      ]
    },
    {
      id: 4,
      sender: 'M. EVOUNA',
      subject: 'Progrès de Kevin',
      time: '19 Mai',
      unreadCount: 0,
      preview: 'Kevin montre de bons progrès en anglais...',
      role: 'Anglais',
      isOnline: false,
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&h=150&q=80',
      messages: [
        {
          id: 401,
          isMe: false,
          text: `Bonjour, je tiens à vous informer que Kevin participe très bien en classe d'anglais. Il ose enfin s'exprimer à haute voix.`,
          time: '19 Mai, 14:15'
        }
      ]
    },
    {
      id: 5,
      sender: 'M. BIKOUE',
      subject: 'Résultats du contrôle de Physique',
      time: '19 Mai',
      unreadCount: 0,
      preview: 'Les résultats du dernier contrôle sont...',
      role: 'Physique-Chimie',
      isOnline: false,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
      messages: [
        {
          id: 501,
          isMe: false,
          text: `Le dernier devoir de physique est corrigé. Kevin a obtenu 12.5/20. C'est en progrès constant par rapport au trimestre dernier.`,
          time: '19 Mai, 11:30'
        }
      ]
    }
  ]);

  const activeThread = threads.find(t => t.id === selectedThreadId) || threads[0];

  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  const showToast = (message: string, type: 'success' | 'info' = 'info') => {
    setToast({ message, type });
  };

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Auto scroll to chat end
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeThread.messages, isTyping]);

  // Mark active thread messages as read on view
  useEffect(() => {
    if (activeThread.unreadCount > 0) {
      setThreads(prev => prev.map(t => {
        if (t.id === activeThread.id) {
          return { ...t, unreadCount: 0 };
        }
        return t;
      }));
    }
  }, [selectedThreadId]);

  // Handle message send
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    const userMessageText = replyText.trim();
    const newMsg: Message = {
      id: Date.now(),
      isMe: true,
      text: userMessageText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isRead: true
    };

    // Update active thread messages
    setThreads(prev => prev.map(t => {
      if (t.id === activeThread.id) {
        return {
          ...t,
          preview: `You: ${userMessageText}`,
          time: 'À l\'instant',
          messages: [...t.messages, newMsg]
        };
      }
      return t;
    }));

    setReplyText('');

    // Simulate Teacher automated response
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      let replyResponse = "Bien reçu ! Je reviens vers vous dès que possible.";
      
      if (activeThread.sender.includes('NZANG')) {
        replyResponse = "Merci pour votre message Mme Ndong. Nous allons suivre l'avancement de Kevin de près.";
      } else if (activeThread.sender.includes('OBAME')) {
        replyResponse = "Parfait, je note notre rendez-vous. Merci pour votre implication !";
      } else if (activeThread.sender.includes('EDUGABON')) {
        replyResponse = "Merci de votre intérêt ! Un conseiller d'orientation d'EDUGABON vous appellera sous peu.";
      } else if (activeThread.sender.includes('EVOUNA')) {
        replyResponse = "Thank you very much. Kevin is a pleasure to have in class!";
      } else if (activeThread.sender.includes('BIKOUE')) {
        replyResponse = "Merci. N'hésitez pas à lui faire refaire les exercices d'application du chapitre 4.";
      }

      const teacherMsg: Message = {
        id: Date.now() + 1,
        isMe: false,
        text: replyResponse,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setThreads(prev => prev.map(t => {
        if (t.id === activeThread.id) {
          return {
            ...t,
            preview: replyResponse,
            time: 'À l\'instant',
            messages: [...t.messages, teacherMsg]
          };
        }
        return t;
      }));
    }, 2000);
  };

  // Switch threads on mobile view
  const handleSelectThread = (id: number) => {
    setSelectedThreadId(id);
    setMobileView('chat');
  };

  return (
    <div className="w-full h-full relative">
      {/* Toast Notification Banner */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            style={{ x: '-50%' }}
            className="absolute top-4 left-1/2 z-[999] px-4 py-2.5 rounded-xl text-xs font-black shadow-lg border flex items-center gap-2 bg-slate-900 text-white border-slate-800"
          >
            {toast.type === 'success' ? (
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            ) : (
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse shrink-0" />
            )}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
      {/* 
        Secure Professional Messaging Workspace
        Fits the dashboard design language using clean borders and a premium dual-pane interface.
      */}
      <div className="w-full h-full bg-white overflow-hidden flex flex-col relative z-10">

        {/* Core Layout Split Pane */}
        <div className="flex-1 min-h-0 flex items-stretch overflow-hidden relative bg-white">
            
          {/* 
            LEFT PANEL: Conversation Threads List 
            Responsive: hides on mobile when active chat is opened
          */}
          <div className={`h-full max-h-full min-h-0 border-r border-slate-200/80 bg-white flex flex-col shrink-0 transition-all duration-300 ${
            mobileView === 'chat' 
              ? 'hidden lg:flex lg:w-[350px] xl:w-[380px]' 
              : 'flex w-full lg:w-[350px] xl:w-[380px]'
          }`}>
            
            {/* Header */}
            <div className="bg-[#f8fafc] px-4 py-3.5 flex items-center justify-between shrink-0 select-none border-b border-slate-200/60">
              {/* User avatar and profile name */}
              <div className="flex items-center gap-2.5">
                <img 
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80" 
                  alt="Mme. Ndong" 
                  className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm shrink-0"
                />
                <div className="leading-none">
                  <p className="text-xs font-black text-[#071630]">Mme. Ndong</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase mt-0.5">Parent de Kevin</p>
                </div>
              </div>

              {/* Toolbar actions */}
              <div className="flex items-center gap-3 text-slate-500">
                <button className="p-1 hover:bg-slate-100 rounded-full transition-colors cursor-pointer" title="Statuts">
                  <div className="w-5 h-5 rounded-full border-2 border-dashed border-slate-400 flex items-center justify-center text-[10px]" />
                </button>
                <button className="p-1 hover:bg-slate-100 rounded-full transition-colors cursor-pointer" title="Communautés">
                  <UsersIcon />
                </button>
                <button className="p-1 hover:bg-slate-100 rounded-full transition-colors cursor-pointer" title="Nouveau message">
                  <MessageSquare className="w-4.5 h-4.5" />
                </button>
                <button className="p-1 hover:bg-slate-100 rounded-full transition-colors cursor-pointer" title="Menu">
                  <MoreVertical className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            {/* Search chat input panel */}
            <div className="px-3 py-2 border-b border-slate-100 flex items-center gap-2 shrink-0 bg-white">
              <div className="relative flex-1">
                <input 
                  type="text" 
                  placeholder="Rechercher ou démarrer une discussion"
                  value={chatSearch}
                  onChange={(e) => setChatSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-1.5 bg-[#f8fafc] border border-transparent rounded-xl text-xs font-bold text-slate-700 outline-none focus:bg-white focus:border-[#1a56db]/20 transition-all placeholder:text-slate-400 placeholder:font-semibold"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
              {/* Filter funnel icon */}
              <button className="p-2 bg-slate-50 hover:bg-slate-100 border border-slate-100 rounded-xl text-slate-500 cursor-pointer" title="Filtrer les messages non lus">
                <FilterIcon />
              </button>
            </div>

            {/* Chat list block */}
            <div className="flex-1 overflow-y-auto custom-scrollbar bg-white divide-y divide-slate-50 min-h-0">
              {threads
                .filter(t => t.sender.toLowerCase().includes(chatSearch.toLowerCase()) || t.subject.toLowerCase().includes(chatSearch.toLowerCase()))
                .map((t) => {
                  const isSelected = selectedThreadId === t.id;
                  const lastMsg = t.messages[t.messages.length - 1];
                  return (
                    <div 
                      key={t.id}
                      onClick={() => handleSelectThread(t.id)}
                      className={`px-4 py-3 flex items-center gap-3 cursor-pointer transition-colors relative ${
                        isSelected 
                          ? 'bg-[#f0f7ff]' 
                          : 'bg-white hover:bg-slate-50/70'
                      }`}
                    >
                      {/* Selected Indicator Strip */}
                      {isSelected && (
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#1a56db]" />
                      )}

                      {/* Contact Avatar */}
                      <div className="relative shrink-0 select-none">
                        <img 
                          src={t.avatar} 
                          alt={t.sender} 
                          className="w-12 h-12 rounded-full object-cover border border-slate-100 shadow-sm"
                        />
                        {t.isOnline && (
                          <span className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white" />
                        )}
                      </div>

                      {/* Text Previews */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between mb-0.5">
                          <div className="flex items-center gap-1 min-w-0">
                            <h4 className="text-xs font-black text-slate-800 truncate">{t.sender}</h4>
                            {t.isVerified && (
                              <span className="text-blue-600 shrink-0" title="Compte vérifié">
                                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                </svg>
                              </span>
                            )}
                          </div>
                          <span className={`text-[10px] font-bold shrink-0 ${t.unreadCount > 0 ? 'text-[#1a56db]' : 'text-slate-400'}`}>
                            {t.time}
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <p className={`text-[11px] truncate pr-2 ${t.unreadCount > 0 ? 'text-slate-800 font-bold' : 'text-slate-400 font-semibold'}`}>
                            {lastMsg?.isMe ? (
                              <span className="text-slate-500 font-bold mr-1">
                                <CheckCheck className="w-3.5 h-3.5 inline text-blue-500 mr-0.5 -mt-0.5" />
                                Vous :
                              </span>
                            ) : null}
                            {lastMsg?.text}
                          </p>

                          {/* Unread circle badge */}
                          {t.unreadCount > 0 && (
                            <span className="bg-[#1a56db] text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                              {t.unreadCount}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              
              {threads.length === 0 && (
                <div className="p-8 text-center text-slate-400 font-bold text-xs">
                  Aucune conversation trouvée
                </div>
              )}
            </div>

            {/* Left sidebar secure footer */}
            <div className="p-3 bg-[#f8fafc] border-t border-slate-200/60 flex items-center justify-center gap-1 text-[10px] text-slate-400 font-bold select-none shrink-0">
              <Lock className="w-3 h-3 text-blue-600 shrink-0" />
              <span>Vos conversations de messagerie sont chiffrées et confidentielles.</span>
            </div>
          </div>

          {/* 
            RIGHT PANEL: Chat Workspace
            Responsive: Hides on mobile when active chat is NOT opened
          */}
          <div className={`h-full max-h-full min-h-0 flex-1 flex flex-col bg-slate-50 relative overflow-hidden transition-all duration-300 ${
            mobileView === 'list' 
              ? 'hidden lg:flex' 
              : 'flex'
          }`}>
            
            {/* Chat Header */}
            <div className="bg-white px-3 sm:px-4 py-3 flex items-center justify-between border-b border-slate-200/60 relative z-20 shrink-0 select-none">
              <div className="flex items-center gap-2.5 min-w-0">
                {/* Back button on mobile only */}
                <button 
                  onClick={() => setMobileView('list')}
                  className="p-1.5 hover:bg-slate-100 rounded-full lg:hidden text-slate-600 transition-colors cursor-pointer shrink-0"
                  title="Retour"
                >
                  <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
                </button>

                {/* Avatar & Contact Info */}
                <img 
                  src={activeThread.avatar} 
                  alt={activeThread.sender} 
                  className="w-10 h-10 rounded-full object-cover border border-slate-200 shadow-sm shrink-0"
                />
                
                <div className="min-w-0 leading-tight">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-xs font-black text-slate-800 truncate">{activeThread.sender}</h3>
                    {activeThread.isVerified && (
                      <span className="text-blue-600 shrink-0">
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                        </svg>
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-500 font-bold truncate">
                    {activeThread.role} • {activeThread.isOnline ? 'En ligne' : 'Hors ligne'}
                  </p>
                </div>
              </div>

              {/* Right header icons */}
              <div className="flex items-center gap-3 text-slate-500 shrink-0">
                <button className="p-1.5 hover:bg-slate-100 rounded-full transition-colors cursor-pointer" title="Rechercher dans le chat">
                  <Search className="w-4.5 h-4.5" />
                </button>
                <button className="p-1.5 hover:bg-slate-100 rounded-full transition-colors cursor-pointer" title="Appeler">
                  <Phone className="w-4.5 h-4.5" />
                </button>
                <button className="p-1.5 hover:bg-slate-100 rounded-full transition-colors cursor-pointer" title="Plus d'options">
                  <MoreVertical className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 relative z-10 custom-scrollbar bg-slate-50 min-h-0">
                
                {/* Encryption Badge Message */}
                <div className="flex justify-center select-none">
                  <div className="bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-xl text-[9px] sm:text-[10px] text-blue-800 font-bold shadow-xs text-center max-w-sm flex items-start gap-1.5">
                    <Lock className="w-3 h-3 text-blue-600 mt-0.5 shrink-0" />
                    <span>Les messages de la messagerie EDUGABON sont chiffrés pour assurer la confidentialité absolue de vos échanges.</span>
                  </div>
                </div>

                {/* Daily Date Badge */}
                <div className="flex justify-center select-none">
                  <span className="bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-md text-[9px] text-slate-400 font-black tracking-wider shadow-xs uppercase border border-slate-100">
                    Aujourd'hui
                  </span>
                </div>

                {/* Message Items Map */}
                {activeThread.messages.map((msg) => (
                  <div 
                    key={msg.id} 
                    className={`flex w-full ${msg.isMe ? 'justify-end' : 'justify-start'}`}
                  >
                    {/* Speech Bubble */}
                    <div className={`max-w-[85%] sm:max-w-[70%] p-2.5 rounded-xl shadow-xs relative ${
                      msg.isMe 
                        ? 'bg-[#e0ecff] text-slate-800 rounded-tr-none border border-blue-100/30' 
                        : 'bg-white border border-slate-200/60 text-slate-800 rounded-tl-none'
                    }`}>
                      
                      {/* Caret Triangle */}
                      <div className={`absolute top-0 w-2.5 h-2.5 ${
                        msg.isMe 
                          ? 'right-[-8px] bg-[#e0ecff] [clip-path:polygon(0_0,0_100%,100%_0)] border-r border-blue-100/30' 
                          : 'left-[-8px] bg-white [clip-path:polygon(100%_0,0_0,100%_100%)] border-l border-slate-200/60'
                      }`} />

                      {/* Offer block */}
                      {msg.image && (
                        <div className="mb-2 bg-slate-50 border border-slate-100 rounded-lg overflow-hidden shadow-xs">
                          <img 
                            src={msg.image} 
                            alt="EDUGABON Soutien" 
                            className="w-full aspect-video object-cover"
                          />
                          <div className="p-3 bg-white border-t border-slate-100">
                            <span className="bg-red-500 text-white text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider">OFFRE SPÉCIALE</span>
                            <h4 className="text-[11px] font-black text-[#071630] mt-1 leading-tight">Soutien Scolaire Intensif - MATCH DE RÉVISION</h4>
                            <p className="text-[9px] text-slate-500 font-semibold leading-relaxed mt-1">Soutenez Kevin avec 6 séances de coaching intensif pour seulement 35 000 FCFA au lieu de 60 000 FCFA !</p>
                            
                            <button 
                              onClick={() => showToast("Réservation du programme de soutien lancée ! Un conseiller d'EDUGABON va vous appeler.", "success")}
                              className="w-full mt-2.5 py-1.5 bg-[#1a56db] hover:bg-[#1546b5] text-white text-[10px] font-black rounded-lg shadow-sm transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                            >
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>Profiter de l'offre !</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Message Text */}
                      <p className="text-xs font-semibold whitespace-pre-wrap leading-relaxed pb-3">
                        {msg.text}
                      </p>

                      {/* Attachment card block if exists */}
                      {msg.attachment && (
                        <div className="mb-2.5 p-2 bg-[#f8fafc] border border-slate-200/50 rounded-xl flex items-center justify-between gap-3 shadow-xs">
                          <div className="flex items-center gap-2 min-w-0">
                            <div className="w-8 h-8 bg-red-100 text-red-500 rounded-lg flex items-center justify-center shrink-0">
                              <FileText className="w-4 h-4" />
                            </div>
                            <div className="min-w-0 leading-tight">
                              <p className="text-[10px] font-black text-slate-800 truncate">{msg.attachment.name}</p>
                              <p className="text-[8px] text-slate-400 font-bold">{msg.attachment.size}</p>
                            </div>
                          </div>
                          <button 
                            onClick={() => showToast(`Téléchargement du document : ${msg.attachment?.name}`, "success")}
                            className="p-1 hover:bg-slate-200 text-slate-500 rounded-md shrink-0 cursor-pointer"
                            title="Télécharger"
                          >
                            <Download className="w-4.5 h-4.5" />
                          </button>
                        </div>
                      )}

                      {/* Floating Time at bottom-right */}
                      <div className="absolute bottom-1 right-2 flex items-center gap-1 shrink-0 select-none">
                        <span className="text-[9px] text-slate-400 font-bold uppercase leading-none">
                          {msg.time}
                        </span>
                        {msg.isMe && (
                          <CheckCheck className="w-3.5 h-3.5 text-blue-500" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Typing indicator */}
                {isTyping && (
                  <div className="flex w-full justify-start select-none">
                    <div className="bg-white border border-slate-100 text-slate-800 p-3 rounded-lg rounded-tl-none shadow-xs relative">
                      <div className="absolute top-0 left-[-8px] bg-white w-2.5 h-2.5 [clip-path:polygon(100%_0,0_0,100%_100%)] border-l border-slate-100" />
                      
                      <div className="flex items-center gap-1.5 py-0.5 px-1">
                        <span className="text-[10px] text-slate-400 font-black tracking-wide mr-1 uppercase">
                          {activeThread.sender} écrit
                        </span>
                        <span className="w-1.5 h-1.5 bg-[#1a56db] rounded-full animate-bounce [animation-delay:-0.3s]" />
                        <span className="w-1.5 h-1.5 bg-[#1a56db] rounded-full animate-bounce [animation-delay:-0.15s]" />
                        <span className="w-1.5 h-1.5 bg-[#1a56db] rounded-full animate-bounce" />
                      </div>
                    </div>
                  </div>
                )}

                <div ref={chatEndRef} />
            </div>

            {/* Chat Footer Box */}
            <form 
              onSubmit={handleSendMessage} 
              className="bg-white px-4 py-2.5 flex items-center gap-3 relative z-20 shrink-0 border-t border-slate-200/60 select-none"
            >
              {/* Emoji Trigger */}
              <button 
                type="button" 
                onClick={() => showToast("Sélecteur d'émoticônes (Simulé)", "info")}
                className="p-1.5 hover:bg-slate-100 text-slate-500 rounded-full transition-colors cursor-pointer shrink-0"
                title="Émojis"
              >
                <Smile className="w-5.5 h-5.5" />
              </button>

              {/* Attachment Trigger */}
              <button 
                type="button" 
                onClick={() => showToast("Sélecteur de fichier (Simulé)", "info")}
                className="p-1.5 hover:bg-slate-100 text-slate-500 rounded-full transition-colors cursor-pointer shrink-0"
                title="Pièce jointe"
              >
                <Paperclip className="w-5.5 h-5.5 transform rotate-45" />
              </button>

              {/* Typing area */}
              <div className="flex-1">
                <input 
                  type="text" 
                  placeholder="Tapez un message"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200/60 rounded-xl text-xs font-bold text-slate-700 outline-none shadow-xs placeholder:text-slate-400 placeholder:font-semibold focus:border-blue-500/30"
                />
              </div>

              {/* Send Button */}
              {replyText.trim().length > 0 ? (
                <button 
                  type="submit"
                  className="p-3 bg-[#1a56db] hover:bg-[#1546b5] text-white rounded-full transition-all shadow-md shadow-blue-500/15 cursor-pointer shrink-0 flex items-center justify-center transform active:scale-95"
                  title="Envoyer le message"
                >
                  <Send className="w-4.5 h-4.5" />
                </button>
              ) : (
                <button 
                  type="button"
                  onClick={() => showToast("Enregistrement de note vocale démarré ! (Simulé)", "info")}
                  className="p-3 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-full transition-all cursor-pointer shrink-0 flex items-center justify-center transform active:scale-95"
                  title="Message vocal"
                >
                  <Mic className="w-4.5 h-4.5" />
                </button>
              )}
            </form>

          </div>

        </div>

      </div>
    </div>
  );
}

// Custom simple Icons to avoid external library dependencies or missing lucide exports
function UsersIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function FilterIcon() {
  return (
    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
    </svg>
  );
}
