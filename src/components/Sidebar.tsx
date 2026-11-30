import React from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Kanban, 
  Users, 
  Sparkles, 
  Terminal, 
  Layers, 
  ShieldCheck,
  Zap
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUserRole: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, currentUserRole }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'content', label: 'Content Hub', icon: FileText, badge: '200+' },
    { id: 'workflow', label: 'Publishing Kanban', icon: Kanban },
    { id: 'subscribers', label: 'Subscribers & MRR', icon: Users, badge: '350' },
    { id: 'ai-studio', label: 'AI Content Studio', icon: Sparkles, highlight: true },
    { id: 'api-explorer', label: 'API & GraphQL Hub', icon: Terminal, badge: '15+' },
    { id: 'components', label: 'Component Library', icon: Layers, badge: '20+' },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0 select-none">
      {/* Brand Header */}
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
          <Zap className="w-5 h-5 fill-current" />
        </div>
        <div>
          <h1 className="font-bold text-slate-100 text-lg tracking-tight flex items-center gap-1.5">
            ContentFlow
          </h1>
          <span className="text-xs text-indigo-400 font-medium flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" /> Enterprise CMS
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-3 mb-2">
          Main Workspace
        </div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-indigo-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                  isActive ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-300'
                }`}>
                  {item.badge}
                </span>
              )}
              {item.highlight && !item.badge && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Role Indicator Footer */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/40">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></div>
            <span className="text-xs text-slate-400">Active Role:</span>
          </div>
          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            {currentUserRole}
          </span>
        </div>
      </div>
    </aside>
  );
};
