import React, { useState } from 'react';
import { ViewId } from '../types';
import { LogIn, UserPlus, Key, ShieldCheck, X } from 'lucide-react';
import { motion } from 'motion/react';

interface AuthViewProps {
  mode: 'login' | 'register';
  onNavigate: (view: ViewId) => void;
  onAuthSuccess: () => void;
}

export const AuthView: React.FC<AuthViewProps> = ({ mode, onNavigate, onAuthSuccess }) => {
  const [isAgreed, setIsAgreed] = useState(false);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-bg transition-colors duration-300">
      <div className="w-full max-w-4xl bg-brand-card border border-brand-border rounded-[2rem] shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-8 py-6 border-b border-brand-border flex justify-between items-center bg-brand-sidebar">
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <button 
                onClick={() => onNavigate('login')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all ${mode === 'login' ? 'bg-brand-primary text-white shadow-lg' : 'text-brand-text/50 hover:bg-brand-active'}`}
              >
                <LogIn size={18} />
                登录
              </button>
              <button 
                onClick={() => onNavigate('register')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all ${mode === 'register' ? 'bg-brand-primary text-white shadow-lg' : 'text-brand-text/50 hover:bg-brand-active'}`}
              >
                <UserPlus size={18} />
                注册
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-brand-text/50 hover:bg-brand-active transition-all">
                <Key size={18} />
                找回密码
              </button>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('home')}
            className="p-2 hover:bg-brand-active rounded-full text-brand-text/30 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-12 space-y-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-brand-text/40 uppercase tracking-widest ml-1">账号 (用户名 / 邮箱)</label>
              <input 
                type="text" 
                placeholder="例如: test_user 或 you@example.com"
                className="w-full bg-brand-bg border border-brand-border rounded-2xl px-6 py-4 text-brand-text focus:outline-none focus:ring-4 focus:ring-brand-primary/10 focus:border-brand-primary transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-brand-text/40 uppercase tracking-widest ml-1">密码</label>
              <input 
                type="password" 
                placeholder="请输入登录密码"
                className="w-full bg-brand-bg border border-brand-border rounded-2xl px-6 py-4 text-brand-text focus:outline-none focus:ring-4 focus:ring-brand-primary/10 focus:border-brand-primary transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-brand-text/40 uppercase tracking-widest ml-1">图形验证码</label>
              <div className="flex gap-4">
                <input 
                  type="text" 
                  placeholder="请输入右侧图形中的字符"
                  className="flex-1 bg-brand-bg border border-brand-border rounded-2xl px-6 py-4 text-brand-text focus:outline-none focus:ring-4 focus:ring-brand-primary/10 focus:border-brand-primary transition-all"
                />
                <div className="w-32 bg-brand-sidebar border border-brand-border rounded-2xl flex items-center justify-center font-mono text-xl tracking-widest text-brand-text/60 select-none italic">
                  T B A C
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <input 
              type="checkbox" 
              id="agree"
              checked={isAgreed}
              onChange={(e) => setIsAgreed(e.target.checked)}
              className="w-5 h-5 rounded border-brand-border text-brand-primary focus:ring-brand-primary/20"
            />
            <label htmlFor="agree" className="text-sm text-brand-text/60 font-medium">
              我已阅读并同意 
              <button onClick={() => onNavigate('terms')} className="text-brand-primary hover:underline mx-1 font-bold">用户协议</button> 
              与 
              <button onClick={() => onNavigate('privacy')} className="text-brand-primary hover:underline mx-1 font-bold">隐私政策</button>
            </label>
          </div>

          <button 
            onClick={() => isAgreed && onAuthSuccess()}
            disabled={!isAgreed}
            className={`w-full py-5 rounded-[1.5rem] font-black text-lg shadow-xl transition-all flex items-center justify-center gap-3 ${isAgreed ? 'bg-brand-primary text-white hover:scale-[1.02] active:scale-[0.98] shadow-brand-primary/30' : 'bg-brand-text/10 text-brand-text/30 cursor-not-allowed'}`}
          >
            {mode === 'login' ? '立即登录' : '立即注册'}
            <ShieldCheck size={24} />
          </button>
        </div>

        {/* Footer */}
        <div className="px-12 py-6 bg-brand-sidebar/50 border-t border-brand-border flex justify-center">
          <p className="text-xs text-brand-text/30 font-medium">© 2026 影智 AI 创作套件 · 科技改变创作</p>
        </div>
      </div>
    </div>
  );
};
