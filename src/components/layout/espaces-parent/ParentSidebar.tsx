import React from 'react';
import { useNavigate } from 'react-router-dom';
import logoEdugabon from '@/assets/logo-edugabon.jpg';
import { 
  LayoutDashboard, 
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
  Headphones,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';
import { useAuth } from '../../providers/AuthProvider';

interface ParentSidebarProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  className?: string;
  onLogoutClick?: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  onCloseMobile?: () => void;
}

export default function ParentSidebar({ 
  activeTab = 'dashboard', 
  onTabChange, 
  className = '',
  onLogoutClick,
  isCollapsed = false,
  onToggleCollapse,
  onCloseMobile
}: ParentSidebarProps) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Tableau de bord',
      icon: LayoutDashboard,
      path: '/espace-parent/dashboard'
    },
    {
      category: 'SUIVI SCOLAIRE',
      items: [
        {
          id: 'child',
          label: 'Mon enfant',
          icon: User,
          path: '/espace-parent/mon-enfant'
        },
        {
          id: 'schedule',
          label: 'Emploi du temps',
          icon: Calendar,
          path: '/espace-parent/emploi-du-temps'
        },
        {
          id: 'progress',
          label: 'Progression',
          icon: TrendingUp,
          path: '/espace-parent/progression'
        },
        {
          id: 'homework',
          label: 'Devoirs & Notes',
          icon: BookOpen,
          path: '/espace-parent/devoirs-notes'
        }
      ]
    },
    {
      category: 'FACTURATION',
      items: [
        {
          id: 'billing',
          label: 'Ma facturation',
          icon: CreditCard,
          path: '/espace-parent/facturation'
        },
        {
          id: 'payments',
          label: 'Historique paiements',
          icon: History,
          path: '/espace-parent/historique-paiements'
        },
        {
          id: 'documents',
          label: 'Reçus & Documents',
          icon: FileCheck,
          path: '/espace-parent/recus-documents'
        }
      ]
    },
    {
      category: 'COMMUNICATION',
      items: [
        {
          id: 'messages',
          label: 'Messagerie',
          icon: MessageSquare,
          path: '/espace-parent/messagerie'
        },
        {
          id: 'announcements',
          label: 'Annonces',
          icon: Bell,
          path: '/espace-parent/annonces'
        }
      ]
    }
  ];

  const handleItemClick = (id: string, path: string) => {
    if (onTabChange) {
      onTabChange(id);
    } else {
      navigate(path);
    }
  };

  const handleLogoutClick = () => {
    if (onLogoutClick) {
      onLogoutClick();
    } else {
      logout();
      navigate('/');
    }
  };

  return (
    <aside 
      id="parent-sidebar"
      className={`fixed top-0 left-0 bottom-0 h-screen bg-[#071630] border-r border-white/5 flex flex-col z-50 transition-all duration-300 overflow-x-hidden ${
        isCollapsed ? 'w-[80px]' : 'w-[260px]'
      } ${className}`}
    >
      {/* Top logo section (white background to match the white top header, aligned in height) */}
      <div className={`h-[72px] bg-white border-b border-gray-100 flex items-center shrink-0 transition-all duration-300 ${
        isCollapsed ? 'justify-center px-2' : 'justify-between px-5'
      }`}>
        <div 
          className="flex items-center gap-2.5 cursor-pointer group/logo relative" 
          onClick={isCollapsed ? onToggleCollapse : () => navigate('/')}
          title={isCollapsed ? "Agrandir la barre" : undefined}
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-[#00a852] shadow-md shadow-emerald-500/10 shrink-0">
            <img src={logoEdugabon} alt="Logo" className="w-5.5 h-5.5" />
          </div>
          
          {!isCollapsed && (
            <div className="flex flex-col leading-none transition-opacity duration-300">
              <div className="flex items-baseline font-black tracking-tight text-xl">
                <span className="text-[#071630]">E-</span>
                <span className="text-[#00a852] ml-0.5">GABON</span>
              </div>
              <span className="text-[9px] text-[#00a852] font-extrabold uppercase tracking-widest mt-0.5 whitespace-nowrap">
                Cours à Domicile
              </span>
            </div>
          )}
        </div>

        {/* Desktop Collapse Arrow Button inside logo area */}
        {!isCollapsed && onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            className="hidden md:flex w-7 h-7 rounded-lg border border-gray-200 bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-800 items-center justify-center cursor-pointer transition-all hover:scale-105 active:scale-95 shadow-xs"
            title="Réduire la barre"
          >
            <ChevronLeft className="w-4.5 h-4.5" />
          </button>
        )}

        {/* Mobile close button X */}
        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            className="md:hidden p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors cursor-pointer"
            title="Fermer"
          >
            <X className="w-5.5 h-5.5" />
          </button>
        )}
      </div>

      {/* Main navigation links */}
      <div className={`flex-1 overflow-y-auto overflow-x-hidden py-6 space-y-5 custom-scrollbar transition-all duration-300 ${
        isCollapsed ? 'px-2' : 'px-4'
      }`}>
        {menuItems.map((group, groupIdx) => {
          if ('category' in group) {
            return (
              <div key={groupIdx} className="space-y-1">
                {isCollapsed ? (
                  <div className="h-[1px] bg-white/10 my-3 mx-2" />
                ) : (
                  <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 mb-2 whitespace-nowrap overflow-hidden text-ellipsis">
                    {group.category}
                  </h4>
                )}
                <div className="space-y-0.5">
                  {group.items?.map((item) => {
                    const IconComponent = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        id={`sidebar-item-${item.id}`}
                        onClick={() => handleItemClick(item.id, item.path)}
                        title={isCollapsed ? item.label : undefined}
                        className={`w-full flex items-center rounded-xl text-xs font-bold transition-all text-left cursor-pointer group relative ${
                          isCollapsed ? 'justify-center p-3' : 'gap-3 px-3.5 py-3'
                        } ${
                          isActive 
                            ? 'bg-[#1a56db] text-white shadow-md shadow-[#1a56db]/20' 
                            : 'text-[#94a3b8] hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <IconComponent className={`w-4.5 h-4.5 shrink-0 ${isActive ? 'text-white' : 'text-[#64748b] group-hover:text-white transition-colors'}`} />
                        {!isCollapsed && <span className="truncate">{item.label}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          } else {
            // Standalone dashboard item at the very top
            const IconComponent = group.icon;
            const isActive = activeTab === group.id;
            return (
              <div key={group.id} className="space-y-0.5">
                <button
                  id={`sidebar-item-${group.id}`}
                  onClick={() => handleItemClick(group.id, group.path)}
                  title={isCollapsed ? group.label : undefined}
                  className={`w-full flex items-center rounded-xl text-xs font-bold transition-all text-left cursor-pointer group relative ${
                    isCollapsed ? 'justify-center p-3' : 'gap-3 px-3.5 py-3'
                  } ${
                    isActive 
                      ? 'bg-[#1a56db] text-white shadow-md shadow-[#1a56db]/20' 
                      : 'text-[#94a3b8] hover:text-white hover:bg-white/5'
                  }`}
                >
                  <IconComponent className={`w-4.5 h-4.5 shrink-0 ${isActive ? 'text-white' : 'text-[#64748b] group-hover:text-white transition-colors'}`} />
                  {!isCollapsed && <span className="truncate">{group.label}</span>}
                </button>
              </div>
            );
          }
        })}

        {/* Dynamic Divider */}
        <div className="h-[1px] bg-white/5 my-4" />

        {/* Bottom utility items */}
        <div className="space-y-0.5">
          <button
            id="sidebar-item-settings"
            onClick={() => handleItemClick('settings', '/espace-parent/parametres')}
            title={isCollapsed ? "Paramètres" : undefined}
            className={`w-full flex items-center rounded-xl text-xs font-bold transition-all text-left cursor-pointer group relative ${
              isCollapsed ? 'justify-center p-3' : 'gap-3 px-3.5 py-3'
            } ${
              activeTab === 'settings' 
                ? 'bg-[#1a56db] text-white shadow-md' 
                : 'text-[#94a3b8] hover:text-white hover:bg-white/5'
            }`}
          >
            <Settings className="w-4.5 h-4.5 text-[#64748b] group-hover:text-white shrink-0 transition-colors" />
            {!isCollapsed && <span>Paramètres</span>}
          </button>
          
          <button
            id="sidebar-item-logout"
            onClick={handleLogoutClick}
            title={isCollapsed ? "Déconnexion" : undefined}
            className={`w-full flex items-center rounded-xl text-xs font-bold text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-all text-left cursor-pointer group relative ${
              isCollapsed ? 'justify-center p-3' : 'gap-3 px-3.5 py-3'
            }`}
          >
            <LogOut className="w-4.5 h-4.5 text-red-400 shrink-0" />
            {!isCollapsed && <span>Déconnexion</span>}
          </button>
        </div>
      </div>

      {/* Very bottom Help widget exactly as in the screen */}
      <div className={`p-4 shrink-0 border-t border-white/5 transition-all duration-300 ${isCollapsed ? 'flex justify-center' : ''}`}>
        {isCollapsed ? (
          <button
            onClick={() => navigate('/contact')}
            className="w-11 h-11 rounded-xl bg-[#0e2246] border border-white/5 flex items-center justify-center text-[#60a5fa] hover:bg-[#152e60] hover:text-white transition-all cursor-pointer group relative"
            title="Besoin d'aide ?"
          >
            <Headphones className="w-5 h-5 shrink-0" />
          </button>
        ) : (
          <div className="p-4 rounded-2xl bg-[#0e2246] border border-white/5 flex flex-col items-center text-center space-y-3">
            <div className="w-9 h-9 rounded-full bg-[#1e3a8a] border border-[#3b82f6]/20 flex items-center justify-center text-white shrink-0">
              <Headphones className="w-4.5 h-4.5 text-[#60a5fa]" />
            </div>
            <div className="space-y-1">
              <h5 className="text-[11px] font-black text-white">Besoin d'aide ?</h5>
              <p className="text-[9px] text-[#94a3b8] font-bold">Notre équipe est là</p>
            </div>
            <button
              onClick={() => navigate('/contact')}
              className="w-full py-2 bg-[#0d1c3a] border border-white/5 text-white hover:bg-[#152e60] transition-colors rounded-xl text-[10px] font-bold cursor-pointer"
            >
              Nous contacter
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
