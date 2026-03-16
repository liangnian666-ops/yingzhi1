import React, { useState } from 'react';
import { NAVIGATION, ViewId, NavItem } from '../types';
import { ChevronDown, ChevronRight, Sun, Moon, Monitor } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CatLogo } from './CatLogo';

interface SidebarProps {
  currentView: ViewId;
  onViewChange: (id: ViewId) => void;
  theme: 'light' | 'dark' | 'system';
  onThemeChange: (theme: 'light' | 'dark' | 'system') => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  currentView, 
  onViewChange, 
  theme, 
  onThemeChange 
}) => {
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['material', 'individual-process', 'subtitle-extract']);

  const toggleGroup = (id: string) => {
    setExpandedGroups(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const cycleTheme = () => {
    if (theme === 'light') onThemeChange('dark');
    else if (theme === 'dark') onThemeChange('system');
    else onThemeChange('light');
  };

  const renderNavItem = (item: NavItem, depth = 0) => {
    const isGroup = !!item.children;
    const isExpanded = expandedGroups.includes(item.id);
    const isActive = currentView === item.id || (isGroup && item.children?.some(c => c.id === currentView || (c.children?.some(cc => cc.id === currentView))));

    return (
      <div key={item.id} className="w-full">
        <button
          onClick={() => isGroup ? toggleGroup(item.id) : onViewChange(item.id)}
          className={`
            w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200
            ${isActive && !isGroup ? 'sidebar-item-active' : 'hover:bg-brand-active/50 text-brand-text/70'}
            ${depth > 0 ? 'pl-10 text-sm' : ''}
            ${depth > 1 ? 'pl-14 text-xs' : ''}
          `}
        >
          <item.icon size={depth > 0 ? 16 : 18} className={isActive && !isGroup ? 'text-brand-primary' : 'opacity-50'} />
          <span className="flex-1 text-left truncate">{item.label}</span>
          {isGroup && (
            <motion.div
              animate={{ rotate: isExpanded ? 90 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronRight size={14} className="opacity-30" />
            </motion.div>
          )}
        </button>
        
        <AnimatePresence>
          {isGroup && isExpanded && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-1 space-y-1"
            >
              {item.children?.map(child => renderNavItem(child, depth + 1))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <aside className="w-64 h-screen bg-brand-sidebar border-r border-brand-border flex flex-col shrink-0 transition-colors duration-300">
      <div className="p-6 flex items-center gap-3">
        <CatLogo className="w-10 h-10" />
        <div>
          <h1 className="font-bold text-brand-text leading-tight">影智 AI</h1>
          <p className="text-[10px] opacity-50 font-medium tracking-wider uppercase">创作套件 v1.0 <span className="ml-1 bg-orange-500/10 text-orange-500 px-1 rounded">PRO</span></p>
        </div>
      </div>

      <div className="px-4 mb-6">
        <div className="p-3 bg-brand-card rounded-xl border border-brand-border flex items-center gap-3 shadow-sm">
          <div className="w-10 h-10 bg-brand-bg rounded-full flex items-center justify-center text-brand-text/30 overflow-hidden border border-brand-border">
            <img src="https://picsum.photos/seed/user/100/100" alt="Avatar" referrerPolicy="no-referrer" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm text-brand-text truncate">Twoyears</p>
            <p className="text-[10px] text-orange-500 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
              VIP · 永久
            </p>
          </div>
          <button 
            onClick={cycleTheme}
            className="p-1.5 hover:bg-brand-bg rounded-lg transition-colors text-brand-text/50 flex items-center gap-1"
            title={`Current: ${theme}`}
          >
            {theme === 'light' ? <Sun size={14} /> : theme === 'dark' ? <Moon size={14} /> : <Monitor size={14} />}
          </button>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 space-y-1 pb-6 scrollbar-thin">
        {NAVIGATION.map(item => renderNavItem(item))}
      </nav>

      <div className="p-4 border-t border-brand-border space-y-2">
        <div className="flex items-center gap-2 text-[10px] opacity-50">
          <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
          本地后端 <span className="opacity-50">已连接</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] opacity-50">
          <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
          Ollama <span className="opacity-50">已就绪</span>
        </div>
      </div>
    </aside>
  );
};
