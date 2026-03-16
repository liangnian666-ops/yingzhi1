import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { ViewId } from './types';
import { HomeView } from './components/HomeView';
import { HardwareView } from './components/HardwareView';
import { VideoDownloadView } from './components/VideoDownloadView';
import { ChatView } from './components/ChatView';
import { RewriteView } from './components/RewriteView';
import { SettingsView } from './components/SettingsView';
import { LoginView } from './components/LoginView';
import { LegalView } from './components/LegalView';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewId>('home');
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('dark');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const applyTheme = (t: 'light' | 'dark' | 'system') => {
      let resolvedTheme: 'light' | 'dark' = 'dark';
      if (t === 'system') {
        resolvedTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      } else {
        resolvedTheme = t;
      }
      document.documentElement.setAttribute('data-theme', resolvedTheme);
    };

    applyTheme(theme);

    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = () => applyTheme('system');
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [theme]);

  const renderView = () => {
    if (!isLoggedIn) {
      return (
        <LoginView 
          onLogin={() => setIsLoggedIn(true)} 
          onOpenLegal={() => setCurrentView('legal')} 
        />
      );
    }

    switch (currentView) {
      case 'home':
        return <HomeView onNavigate={setCurrentView} />;
      case 'hardware':
        return <HardwareView />;
      case 'video-download':
        return <VideoDownloadView />;
      case 'chat':
        return <ChatView />;
      case 'rewrite':
        return <RewriteView />;
      case 'settings':
        return <SettingsView />;
      case 'legal':
        return <LegalView onBack={() => setCurrentView('home')} />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-brand-bg transition-colors duration-300">
            <div className="w-20 h-20 bg-brand-card rounded-3xl flex items-center justify-center text-brand-text/20 mb-6 border border-brand-border shadow-sm">
              <span className="text-4xl">🚧</span>
            </div>
            <h2 className="text-xl font-bold text-brand-text mb-2">功能开发中</h2>
            <p className="text-sm text-brand-text/40 max-w-xs">
              该模块 ({currentView}) 正在全力开发中，敬请期待后续版本更新。
            </p>
            <button 
              onClick={() => setCurrentView('home')}
              className="mt-8 px-6 py-2 bg-brand-primary text-white rounded-xl font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20"
            >
              返回首页
            </button>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen w-full bg-brand-bg overflow-hidden">
      {isLoggedIn && currentView !== 'legal' && (
        <Sidebar 
          currentView={currentView} 
          onViewChange={setCurrentView} 
          theme={theme}
          onThemeChange={setTheme}
        />
      )}
      
      <main className="flex-1 overflow-y-auto relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={isLoggedIn ? currentView : 'login'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
