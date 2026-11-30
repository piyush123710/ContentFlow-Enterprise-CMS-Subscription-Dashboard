import React from 'react';
import { 
  Bell, 
  Search, 
  Sparkles, 
  Shield, 
  UserCheck, 
  Globe, 
  ChevronDown 
} from 'lucide-react';
import { UserRole } from '../types';

interface NavbarProps {
  currentUserRole: string;
  setCurrentUserRole: (role: string) => void;
  users: UserRole[];
  onOpenAiModal: () => void;
  onOpenNewContent: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUserRole,
  setCurrentUserRole,
  users,
  onOpenAiModal,
  onOpenNewContent,
  searchQuery,
  setSearchQuery,
}) => {
  const [roleDropdownOpen, setRoleDropdownOpen] = React.useState(false);
  const currentUser = users.find(u => u.role === currentUserRole) || users[0];

  return (
    <header className="h-16 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Global Search Bar */}
      <div className="flex items-center gap-4 w-96">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search content, articles, tags, subscribers..."
            className="w-full bg-slate-950/60 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
          />
        </div>
      </div>

      {/* Right Actions & Role Switcher */}
      <div className="flex items-center gap-4">
        {/* AI Quick Assistant Trigger */}
        <button
          onClick={onOpenAiModal}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs font-semibold shadow-lg shadow-indigo-600/20 hover:from-indigo-500 hover:to-violet-500 transition-all cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '4s' }} />
          <span>AI Assistant</span>
        </button>

        {/* New Content Button */}
        <button
          onClick={onOpenNewContent}
          className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all cursor-pointer"
        >
          + New Article
        </button>

        <div className="h-6 w-px bg-slate-800"></div>

        {/* Notifications */}
        <button className="relative p-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-all">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500"></span>
        </button>

        {/* Role Switcher Dropdown */}
        <div className="relative">
          <button
            onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
            className="flex items-center gap-3 pl-2 pr-3 py-1.5 rounded-xl bg-slate-950/40 border border-slate-800 hover:border-slate-700 transition-all cursor-pointer"
          >
            <img
              src={currentUser?.avatar || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150"}
              alt={currentUser?.name}
              className="w-7 h-7 rounded-lg object-cover"
            />
            <div className="text-left">
              <div className="text-xs font-semibold text-slate-200 leading-none">{currentUser?.name}</div>
              <div className="text-[10px] text-indigo-400 mt-0.5">{currentUser?.role}</div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-1" />
          </button>

          {roleDropdownOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl py-2 z-50">
              <div className="px-3 py-1.5 text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                Switch User Role
              </div>
              {users.map((u) => (
                <button
                  key={u.id}
                  onClick={() => {
                    setCurrentUserRole(u.role);
                    setRoleDropdownOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2 text-xs text-left hover:bg-slate-800 transition-all ${
                    currentUserRole === u.role ? 'text-indigo-400 font-semibold bg-indigo-500/10' : 'text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <img src={u.avatar} alt={u.name} className="w-5 h-5 rounded-md object-cover" />
                    <div>
                      <div>{u.name}</div>
                      <span className="text-[10px] text-slate-500">{u.role}</span>
                    </div>
                  </div>
                  {currentUserRole === u.role && <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
