import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Layers, 
  BookOpen, 
  User,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Sidebar = ({ isOpen, setIsOpen, isMobile, isCollapsed, setIsCollapsed }) => {
  const { logout } = useAuth();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Semester', icon: Layers, path: '/semester' },
    { name: 'Question Bank', icon: BookOpen, path: '/question-bank' },
    { name: 'Profile', icon: User, path: '/profile' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isMobile && isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[100] backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside 
        onMouseEnter={() => !isMobile && (document.body.style.overflow = 'hidden')}
        onMouseLeave={() => !isMobile && (document.body.style.overflow = 'unset')}
        className={`
          fixed top-0 left-0 h-full bg-[#4F46E5] text-white z-[110] transition-all duration-300 flex flex-col
          ${isMobile ? (isOpen ? 'translate-x-0' : '-translate-x-full') : (isCollapsed ? 'w-20' : 'w-72')}
        `}
      >
        {/* Logo Section */}
        <div className={`flex items-center p-6 mb-4 ${isCollapsed ? 'justify-center' : 'justify-between gap-3'}`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center font-bold text-xl shrink-0">
              SG
            </div>
            {!isCollapsed && (
              <span className="font-bold text-xl tracking-tight whitespace-nowrap">
                Studies Guide
              </span>
            )}
          </div>
          {isMobile && (
            <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 flex flex-col gap-2 overflow-y-auto custom-scrollbar">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => 
                `group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 
                ${isActive ? 'bg-white/20 text-white font-bold' : 'text-white/70 hover:bg-white/10 hover:text-white'}
                ${isCollapsed ? 'justify-center' : ''}`
              }
              onClick={() => isMobile && setIsOpen(false)}
            >
              <item.icon className={`w-6 h-6 shrink-0 ${isCollapsed ? '' : ''}`} />
              {!isCollapsed && <span>{item.name}</span>}
              
              {/* Tooltip for collapsed mode */}
              {isCollapsed && !isMobile && (
                <div className="absolute left-24 bg-heading text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                  {item.name}
                </div>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Logout Button - No longer absolute to avoid overlap */}
        <div className="p-4 mt-auto border-t border-white/10">
          <button
            onClick={logout}
            className={`
              w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
              bg-white/10 hover:bg-danger text-white
              ${isCollapsed ? 'justify-center' : ''}
            `}
          >
            <LogOut className="w-6 h-6 shrink-0" />
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>

        {/* Desktop Collapse Toggle */}
        {!isMobile && (
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="absolute -right-3 top-20 w-7 h-7 bg-white border-2 border-primary text-primary rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-[120]"
          >
            {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        )}
      </aside>
    </>
  );
};

export default Sidebar;
