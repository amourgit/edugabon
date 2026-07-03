import React from 'react';
import { 
  Menu, 
  MessageSquare, 
  Bell, 
  ChevronDown, 
  Search,
  User,
  LogOut,
  Settings
} from 'lucide-react';
import { useAuth } from '../../providers/AuthProvider';
import { useNavigate } from 'react-router-dom';

interface ParentHeaderProps {
  onMenuToggle?: () => void;
  className?: string;
  title?: string;
  onLogoutClick?: () => void;
  isSidebarCollapsed?: boolean;
}

export default function ParentHeader({ 
  onMenuToggle, 
  className = '', 
  title, 
  onLogoutClick,
  isSidebarCollapsed = false
}: ParentHeaderProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = React.useState(false);

  // Fallback to Mme. Ndong as seen in the mockup screenshot
  const userName = user?.name || 'Mme. Ndong';
  const userAvatar = user?.avatar || 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=150&h=150&q=80';

  const handleLogout = () => {
    if (onLogoutClick) {
      onLogoutClick();
    } else {
      logout();
      navigate('/');
    }
  };

  return (
    <header 
      id="parent-header"
      className={`fixed top-0 right-0 left-0 ${
        isSidebarCollapsed ? 'md:left-[80px]' : 'md:left-[260px]'
      } h-[72px] bg-white border-b border-gray-100 flex items-center justify-between px-6 z-40 transition-all duration-300 ${className}`}
    >
      {/* Left side: Hamburger Toggle & Context title */}
      <div className="flex items-center gap-4">
        <button 
          id="sidebar-toggle-btn"
          onClick={onMenuToggle}
          className="p-2 -ml-2 rounded-lg text-[#071630] hover:bg-gray-50 transition-colors focus:outline-none cursor-pointer"
        >
          <Menu className="w-5.5 h-5.5" />
        </button>

        {title && (
          <h1 className="text-lg font-black text-[#071630] hidden sm:block tracking-tight">
            {title}
          </h1>
        )}
      </div>

      {/* Right side: Tools & Profile Dropdown */}
      <div className="flex items-center gap-4.5">
        
        {/* Messages */}
        <button 
          id="header-messages-btn"
          onClick={() => navigate('/espace-parent/messagerie')}
          className="p-2.5 rounded-full text-slate-500 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all relative cursor-pointer"
        >
          <MessageSquare className="w-5 h-5" />
        </button>

        {/* Notifications Bell with Badge '3' exactly as in the mockup */}
        <button 
          id="header-notifications-btn"
          onClick={() => navigate('/espace-parent/annonces')}
          className="p-2.5 rounded-full text-slate-500 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all relative cursor-pointer"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-4.5 h-4.5 bg-red-500 text-white rounded-full text-[9px] font-black flex items-center justify-center border-2 border-white leading-none">
            3
          </span>
        </button>

        {/* Vertical divider line */}
        <div className="h-7 w-[1px] bg-gray-100 hidden sm:block" />

        {/* Profile Dropdown Badge */}
        <div className="relative">
          <button 
            id="parent-profile-dropdown-btn"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-3 py-1 px-1.5 rounded-xl hover:bg-gray-50 transition-all text-left cursor-pointer focus:outline-none"
          >
            {/* Avatar exactly resembling the Mme. Ndong thumbnail */}
            <div className="relative">
              <img 
                src={userAvatar} 
                alt={userName} 
                className="w-10 h-10 rounded-full object-cover border border-gray-100"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#00a852] rounded-full border-2 border-white" />
            </div>

            {/* Profile labels */}
            <div className="hidden sm:flex flex-col leading-tight pr-1">
              <span className="text-[13px] font-extrabold text-[#071630] tracking-wide">
                {userName}
              </span>
              <span className="text-[11px] text-[#94a3b8] font-bold">
                Parent
              </span>
            </div>

            <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Elegant Dropdown Card Menu */}
          {dropdownOpen && (
            <>
              <div 
                className="fixed inset-0 z-40 cursor-default" 
                onClick={() => setDropdownOpen(false)} 
              />
              <div 
                id="parent-header-dropdown-menu"
                className="absolute right-0 mt-2.5 w-52 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2.5 z-50 animate-scale-up text-left"
              >
                <div className="px-4 py-2 border-b border-gray-50 pb-2.5 mb-2">
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Connecté en tant que</p>
                  <p className="text-xs font-black text-slate-800 truncate mt-0.5">{userName}</p>
                </div>

                <button 
                  onClick={() => { setDropdownOpen(false); navigate('/espace-parent/dashboard'); }}
                  className="w-full px-4 py-2 text-xs font-bold text-slate-700 hover:text-indigo-600 hover:bg-indigo-50 flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <User className="w-4 h-4 text-gray-400" />
                  <span>Mon Tableau de bord</span>
                </button>

                <button 
                  onClick={() => { setDropdownOpen(false); navigate('/espace-parent/parametres'); }}
                  className="w-full px-4 py-2 text-xs font-bold text-slate-700 hover:text-indigo-600 hover:bg-indigo-50 flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <Settings className="w-4 h-4 text-gray-400" />
                  <span>Paramètres</span>
                </button>

                <div className="h-[1px] bg-gray-50 my-2" />

                <button 
                  onClick={() => { setDropdownOpen(false); handleLogout(); }}
                  className="w-full px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Déconnexion</span>
                </button>
              </div>
            </>
          )}
        </div>

      </div>
    </header>
  );
}
