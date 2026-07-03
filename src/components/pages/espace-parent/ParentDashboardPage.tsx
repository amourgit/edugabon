import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { X, LogOut } from 'lucide-react';
import ParentSidebar from '../../layout/espaces-parent/ParentSidebar';
import ParentHeader from '../../layout/espaces-parent/ParentHeader';
import { useAuth } from '../../providers/AuthProvider';

import DashboardTab from './DashboardTab';
import ChildTab from './ChildTab';
import ScheduleTab from './ScheduleTab';
import BillingTab from './BillingTab';
import PaymentsTab from './PaymentsTab';
import ProgressTab from './ProgressTab';
import HomeworkTab from './HomeworkTab';
import DocumentsTab from './DocumentsTab';
import MessagesTab from './MessagesTab';
import AnnouncementsTab from './AnnouncementsTab';
import SettingsTab from './SettingsTab';
import PlaceholderTab from './PlaceholderTab';

export default function ParentDashboardPage() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const handleMenuToggle = () => {
    if (window.innerWidth < 768) {
      setIsMobileSidebarOpen(!isMobileSidebarOpen);
    } else {
      setIsSidebarCollapsed(!isSidebarCollapsed);
    }
  };

  const handleConfirmLogout = () => {
    logout();
    setIsLogoutModalOpen(false);
    navigate('/deconnexion-reussie');
  };

  // Protected route check - if not parent, redirect to auth
  if (!user || user.role !== 'parent') {
    return <Navigate to="/auth" replace />;
  }

  // Map sub-paths to active tab IDs
  const pathToTabMap: Record<string, string> = {
    'dashboard': 'dashboard',
    'mon-enfant': 'child',
    'emploi-du-temps': 'schedule',
    'progression': 'progress',
    'devoirs-notes': 'homework',
    'facturation': 'billing',
    'historique-paiements': 'payments',
    'recus-documents': 'documents',
    'messagerie': 'messages',
    'annonces': 'announcements',
    'parametres': 'settings',
  };

  const tabToPathMap: Record<string, string> = {
    'dashboard': 'dashboard',
    'child': 'mon-enfant',
    'schedule': 'emploi-du-temps',
    'progress': 'progression',
    'homework': 'devoirs-notes',
    'billing': 'facturation',
    'payments': 'historique-paiements',
    'documents': 'recus-documents',
    'messages': 'messagerie',
    'announcements': 'annonces',
    'settings': 'parametres',
  };

  // Determine active tab based on URL path
  const pathParts = location.pathname.split('/');
  const currentPathSegment = decodeURIComponent(pathParts[pathParts.length - 1] || 'dashboard');
  const activeTab = pathToTabMap[currentPathSegment] || 'dashboard';

  // Redirect root `/espace-parent` or `/espace-parent/` to `/espace-parent/dashboard`
  useEffect(() => {
    const cleanPath = location.pathname.replace(/\/$/, '');
    if (cleanPath === '/espace-parent' || cleanPath === '') {
      navigate('/espace-parent/dashboard', { replace: true });
    }
  }, [location.pathname, navigate]);

  // Map active tabs to human-readable screen titles
  const tabTitles: Record<string, string> = {
    dashboard: 'Tableau de bord',
    child: 'Mon enfant',
    schedule: 'Emploi du temps',
    progress: 'Progression',
    homework: 'Devoirs & Notes',
    billing: 'Ma facturation',
    payments: 'Historique paiements',
    documents: 'Reçus & Documents',
    messages: 'Messagerie',
    announcements: 'Annonces',
    settings: 'Paramètres'
  };

  const handleTabChange = (tabId: string) => {
    const targetPath = tabToPathMap[tabId] || 'dashboard';
    navigate(`/espace-parent/${targetPath}`);
    setIsMobileSidebarOpen(false); // Close mobile menu after selecting
  };

  // Render the matching tab content
  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardTab onNavigateToSchedule={() => handleTabChange('schedule')} />;
      case 'child':
        return <ChildTab />;
      case 'schedule':
        return <ScheduleTab />;
      case 'billing':
        return <BillingTab />;
      case 'payments':
        return <PaymentsTab />;
      case 'progress':
        return <ProgressTab />;
      case 'homework':
        return <HomeworkTab />;
      case 'documents':
        return <DocumentsTab />;
      case 'messages':
        return <MessagesTab />;
      case 'announcements':
        return <AnnouncementsTab />;
      case 'settings':
        return <SettingsTab />;
      default:
        return <PlaceholderTab title={tabTitles[activeTab] || 'Section Parent'} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans select-none relative overflow-x-hidden">
      {/* 1. Parent Sidebar (Fixed) */}
      <ParentSidebar 
        activeTab={activeTab} 
        onTabChange={handleTabChange}
        onLogoutClick={() => setIsLogoutModalOpen(true)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        className={
          isMobileSidebarOpen 
            ? 'translate-x-0' 
            : '-translate-x-full md:translate-x-0'
        }
      />

      {/* Backdrop for mobile sidebar */}
      {isMobileSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 md:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* 2. Parent Header (Fixed, offset by sidebar width on desktop) */}
      <ParentHeader 
        title={tabTitles[activeTab] || 'Tableau de bord'}
        onMenuToggle={handleMenuToggle}
        onLogoutClick={() => setIsLogoutModalOpen(true)}
        isSidebarCollapsed={isSidebarCollapsed}
        className="z-30"
      />

      {/* 3. Main content workspace (scrollable, offset by sidebar and header height) */}
      <main 
        id="parent-main-content-panel"
        className={`pt-[72px] ${
          isSidebarCollapsed ? 'md:pl-[80px]' : 'md:pl-[260px]'
        } ${activeTab === 'messages' ? 'h-screen overflow-hidden' : 'min-h-screen'} transition-all duration-300`}
      >
        {activeTab === 'messages' ? (
          <div className="w-full h-full min-h-0 overflow-hidden">
            {renderTabContent()}
          </div>
        ) : (
          <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">
            {renderTabContent()}
          </div>
        )}
      </main>

      {/* Logout Confirmation Modal */}
      {isLogoutModalOpen && (
        <div id="logout-modal" className="fixed inset-0 flex items-center justify-center z-[100] p-4">
          {/* Dark overlay backdrop with blur */}
          <div 
            className="absolute inset-0 bg-[#071630]/60 backdrop-blur-xs transition-opacity duration-300"
            onClick={() => setIsLogoutModalOpen(false)}
          />
          
          {/* Modal Container Panel */}
          <div className="bg-white rounded-[32px] w-full max-w-md p-8 relative z-10 shadow-2xl border border-slate-100 flex flex-col items-center text-center animate-scale-in">
            
            {/* Close button X */}
            <button 
              onClick={() => setIsLogoutModalOpen(false)}
              className="absolute top-6 right-6 p-1.5 hover:bg-slate-100 text-slate-400 hover:text-slate-600 rounded-full cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Logout doors icon inside soft light-orange circle */}
            <div className="w-20 h-20 bg-amber-50/80 rounded-full flex items-center justify-center text-amber-500 mb-5 relative shrink-0">
              <div className="w-14 h-14 bg-amber-100/50 rounded-full flex items-center justify-center">
                <LogOut className="w-7 h-7 stroke-[2.5]" />
              </div>
            </div>

            {/* Title & Subtitle */}
            <h3 className="text-xl font-black text-[#071630]">
              Déconnexion
            </h3>
            <p className="text-xs text-slate-500 font-bold mt-2.5 max-w-xs leading-relaxed">
              Êtes-vous sûr de vouloir vous déconnecter de votre espace parent ?
            </p>

            {/* Safety advisory message in soft amber box */}
            <div className="w-full bg-amber-50/60 border border-amber-100/80 rounded-2xl p-4 flex gap-3 text-left mt-6 mb-8 shrink-0">
              <div className="w-6 h-6 rounded-lg bg-amber-500 text-white flex items-center justify-center shrink-0 font-black text-xs">
                A
              </div>
              <p className="text-[10px] text-amber-800 font-bold leading-relaxed">
                Pour des raisons de sécurité, nous vous recommandons de vous déconnecter après chaque session.
              </p>
            </div>

            {/* Action buttons (Annuler / Se deconnecter) */}
            <div className="flex gap-3 w-full">
              <button 
                onClick={() => setIsLogoutModalOpen(false)}
                className="flex-1 py-3 border border-gray-200 hover:border-gray-300 text-slate-700 hover:bg-slate-50 rounded-xl text-xs font-black transition-colors cursor-pointer"
              >
                Annuler
              </button>
              
              <button 
                onClick={handleConfirmLogout}
                className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-black flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md shadow-red-500/10 hover:shadow-lg hover:shadow-red-500/15"
              >
                <span>Se déconnecter</span>
                <LogOut className="w-4 h-4 rotate-180" />
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
