import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  ShieldAlert, 
  BarChart3, 
  BrainCircuit, 
  FileText, 
  ChevronLeft,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

const navItems = [
  { path: '/', name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { path: '/predict', name: 'Fraud Detection', icon: <ShieldAlert size={20} /> },
  { path: '/analytics', name: 'Analytics', icon: <BarChart3 size={20} /> },
  { path: '/insights', name: 'Model Insights', icon: <BrainCircuit size={20} /> },
  { path: '/reports', name: 'Reports', icon: <FileText size={20} /> },
];

const Sidebar = ({ isCollapsed, toggleSidebar }) => {
  return (
    <motion.div 
      animate={{ width: isCollapsed ? '80px' : '260px' }}
      className="h-screen bg-[#0F172A] border-r border-[rgba(255,255,255,0.1)] flex flex-col justify-between sticky top-0 z-50 flex-shrink-0"
    >
      <div>
        <div className="flex items-center justify-between p-4 h-20 border-b border-[rgba(255,255,255,0.05)]">
          {!isCollapsed && (
            <div className="flex items-center gap-2 overflow-hidden">
              <ShieldCheck className="text-primary flex-shrink-0" size={28} />
              <span className="font-bold text-xl text-white tracking-wide whitespace-nowrap">FraudShield <span className="text-accent">AI</span></span>
            </div>
          )}
          {isCollapsed && (
            <div className="mx-auto">
              <ShieldCheck className="text-primary" size={28} />
            </div>
          )}
        </div>

        <nav className="p-4 space-y-2 mt-4">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => 
                `flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary/20 text-primary border border-primary/30' 
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`
              }
              title={isCollapsed ? item.name : ""}
            >
              <div className="flex-shrink-0">{item.icon}</div>
              {!isCollapsed && <span className="font-medium whitespace-nowrap">{item.name}</span>}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-[rgba(255,255,255,0.05)]">
        <button 
          onClick={toggleSidebar}
          className="w-full flex items-center justify-center p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
        >
          {isCollapsed ? <ChevronRight size={20} /> : <div className="flex items-center gap-2"><ChevronLeft size={20} /> <span>Collapse</span></div>}
        </button>
      </div>
    </motion.div>
  );
};

export default Sidebar;
