import React from 'react';
import { Bell, Search, User, Settings, Menu } from 'lucide-react';

const TopBar = ({ toggleSidebar }) => {
  return (
    <header className="h-20 bg-[#0F172A]/80 backdrop-blur-md border-b border-[rgba(255,255,255,0.1)] flex items-center justify-between px-6 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white md:hidden"
        >
          <Menu size={20} />
        </button>
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Search transactions..." 
            className="bg-white/5 border border-white/10 text-white text-sm rounded-full pl-10 pr-4 py-2 w-64 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-gray-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-full bg-white/5 text-gray-400 hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full"></span>
        </button>
        <button className="p-2 rounded-full bg-white/5 text-gray-400 hover:text-white transition-colors">
          <Settings size={20} />
        </button>
        <div className="h-8 w-px bg-white/10 mx-1"></div>
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-9 h-9 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center text-white font-bold">
            AD
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium text-white">Admin User</p>
            <p className="text-xs text-gray-400">Security Team</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
