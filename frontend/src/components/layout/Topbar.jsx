import { Menu, User, LogOut, Bell } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLocation } from 'react-router-dom';

const Topbar = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/dashboard') return 'Dashboard';
    if (path === '/semester') return 'Semester Management';
    if (path === '/question-bank') return 'Question Bank';
    if (path.includes('/question-bank/view')) return 'View Questions';
    return 'Studies Guide';
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border px-4 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 hover:bg-background rounded-lg text-secondary"
        >
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-xl md:text-2xl font-bold text-heading truncate">
          {getPageTitle()}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-3 px-3 py-1.5 rounded-full border border-border bg-background/50">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm">
            {user?.name?.[0] || 'A'}
          </div>
          <span className="text-sm font-semibold text-heading truncate max-w-[120px]">
            {user?.name || 'Admin'}
          </span>
        </div>
        
        <button
          onClick={logout}
          className="p-2 text-secondary hover:text-danger hover:bg-danger/10 rounded-lg transition-colors sm:hidden"
        >
          <LogOut className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
};

export default Topbar;
