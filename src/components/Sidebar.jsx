import { NavLink, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import {
  LayoutDashboard,
  Users,
  Kanban,
  Activity,
  CheckSquare,
  CalendarDays,
  UserCog,
  Package,
  Contact,
  Megaphone,
  Mail,
  Zap,
  Settings,
  Cog,
  Bot,
  Info,
  ChevronsLeft,
  ChevronsRight,
  X,
} from 'lucide-react';

const mainNav = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/leads', label: 'Leads', icon: Users },
  { to: '/kanban', label: 'Kanban Board', icon: Kanban },
  { to: '/activities', label: 'Activities', icon: Activity },
  { to: '/tasks', label: 'Tasks', icon: CheckSquare },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays },
];

const managementNav = [
  { to: '/users', label: 'Users', icon: UserCog },
  { to: '/products', label: 'Products', icon: Package },
  { to: '/customers', label: 'Customers', icon: Contact },
  { to: '/lead-sources', label: 'Lead Sources', icon: Megaphone },
  { to: '/email-templates', label: 'Templates', icon: Mail },
  { to: '/email-triggers', label: 'Triggers', icon: Zap },
];

const settingsNav = [
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/system-settings', label: 'System', icon: Cog },
  { to: '/ai-assistant', label: 'AI Assistant', icon: Bot },
  { to: '/about', label: 'About', icon: Info },
];

export default function Sidebar() {
  const location = useLocation();
  const { sidebarOpen, closeSidebar, sidebarCollapsed, toggleCollapse } = useTheme();

  const renderLink = ({ to, label, icon: Icon }) => {
    const isActive = location.pathname === to;
    return (
      <NavLink
        key={to}
        to={to}
        onClick={closeSidebar}
        title={sidebarCollapsed ? label : undefined}
        className={`group flex items-center ${sidebarCollapsed ? 'justify-center' : ''} gap-3 px-3 py-2 text-[13px] rounded-lg transition-all duration-200
          ${isActive
            ? 'bg-primary text-white font-semibold shadow-sm shadow-primary/20'
            : 'text-slate-400 hover:bg-white/5 hover:text-white'
          }`}
      >
        <Icon size={18} strokeWidth={isActive ? 2.2 : 1.6} className="shrink-0" />
        {!sidebarCollapsed && <span className="truncate">{label}</span>}
      </NavLink>
    );
  };

  const renderSection = (title, items) => (
    <div>
      {!sidebarCollapsed && (
        <p className="px-3 mb-1.5 text-[10px] font-bold text-slate-600 uppercase tracking-[0.15em]">
          {title}
        </p>
      )}
      {sidebarCollapsed && <div className="border-t border-white/5 my-2" />}
      <div className="space-y-0.5">{items.map(renderLink)}</div>
    </div>
  );

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden" onClick={closeSidebar} />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full bg-sidebar flex flex-col z-50 border-r border-white/5
          transition-all duration-300 ease-in-out
          lg:relative lg:translate-x-0 lg:shrink-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          ${sidebarCollapsed ? 'w-[68px]' : 'w-[240px]'}
        `}
      >
        {/* Logo Header */}
        <div className={`flex items-center ${sidebarCollapsed ? 'justify-center' : 'justify-between'} px-4 h-14 border-b border-white/5 shrink-0`}>
          {!sidebarCollapsed && (
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-cyan-400 flex items-center justify-center shadow-lg shadow-primary/20">
                <LayoutDashboard size={16} className="text-white" />
              </div>
              <div>
                <span className="text-white font-bold text-sm tracking-tight">CRM Pro</span>
                <p className="text-[9px] text-slate-500 -mt-0.5 font-medium">Management Suite</p>
              </div>
            </div>
          )}
          {sidebarCollapsed && (
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-cyan-400 flex items-center justify-center shadow-lg shadow-primary/20">
              <LayoutDashboard size={16} className="text-white" />
            </div>
          )}
          {/* Close button on mobile */}
          <button onClick={closeSidebar} className="text-slate-400 hover:text-white transition-colors lg:hidden">
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-2.5 space-y-5">
          {renderSection('Main', mainNav)}
          {renderSection('Management', managementNav)}
          {renderSection('Other', settingsNav)}
        </nav>

        {/* Desktop Collapse Toggle */}
        <div className="hidden lg:flex items-center justify-center py-1 border-t border-white/5 shrink-0">
          <button
            onClick={toggleCollapse}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/5 transition-all"
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? <ChevronsRight size={16} /> : <ChevronsLeft size={16} />}
          </button>
        </div>
      </aside>
    </>
  );
}
