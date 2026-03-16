import React, { useState } from 'react';
import { LogIn, UserPlus, Key, RefreshCw, Mail, Lock, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CatLogo } from './CatLogo';

interface LoginViewProps {
  onLogin: () => void;
  onOpenLegal: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLogin, onOpenLegal }) => {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [agreed, setAgreed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const handleSendCode = () => {
    if (countdown > 0) return;
    setIsSendingCode(true);
    // Simulate sending code
    setTimeout(() => {
      setIsSendingCode(false);
      setCountdown(60);
      const timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }, 1000);
  };

  const handleAction = () => {
    if (!agreed && mode !== 'forgot') return;
    setIsLoading(true);
    // Simulate loading
    setTimeout(() => {
      if (mode === 'login') {
        onLogin();
      } else {
        setMode('login');
      }
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505] overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-primary/20 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className="w-full max-w-[480px] relative z-10 px-6"
      >
        <div className="bg-brand-card/40 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden">
          {/* Logo & Header */}
          <div className="pt-12 pb-8 px-10 text-center">
            <CatLogo className="w-16 h-16 mx-auto mb-6" />
            <h1 className="text-3xl font-black text-brand-text tracking-tight mb-2">影智 AI 创作套件</h1>
            <p className="text-brand-text/40 text-sm font-medium">释放创意，重塑未来创作边界</p>
          </div>

          {/* Custom Tabs */}
          <div className="px-10 mb-8">
            <div className="bg-white/5 p-1 rounded-2xl flex relative border border-white/5">
              <motion.div 
                layoutId="activeTab"
                className="absolute inset-y-1 bg-brand-primary rounded-xl shadow-lg shadow-brand-primary/20"
                initial={false}
                animate={{ 
                  x: mode === 'login' ? 0 : mode === 'register' ? '100%' : '200%',
                  width: '33.33%'
                }}
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
              <button onClick={() => setMode('login')} className={`flex-1 py-2.5 text-xs font-black uppercase tracking-widest relative z-10 transition-colors ${mode === 'login' ? 'text-white' : 'text-brand-text/40 hover:text-brand-text/60'}`}>登录</button>
              <button onClick={() => setMode('register')} className={`flex-1 py-2.5 text-xs font-black uppercase tracking-widest relative z-10 transition-colors ${mode === 'register' ? 'text-white' : 'text-brand-text/40 hover:text-brand-text/60'}`}>注册</button>
              <button onClick={() => setMode('forgot')} className={`flex-1 py-2.5 text-xs font-black uppercase tracking-widest relative z-10 transition-colors ${mode === 'forgot' ? 'text-white' : 'text-brand-text/40 hover:text-brand-text/60'}`}>找回</button>
            </div>
          </div>

          {/* Form Area */}
          <div className="px-10 pb-12 space-y-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {/* Email Field */}
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text/20 group-focus-within:text-brand-primary transition-colors">
                    <Mail size={18} />
                  </div>
                  <input 
                    type="text" 
                    placeholder={mode === 'login' ? "邮箱地址 / 用户名" : "请输入邮箱地址"}
                    className="w-full bg-white/5 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-sm text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary/50 transition-all placeholder:text-brand-text/20"
                  />
                </div>

                {/* Password Field */}
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text/20 group-focus-within:text-brand-primary transition-colors">
                    <Lock size={18} />
                  </div>
                  <input 
                    type="password" 
                    placeholder={mode === 'forgot' ? "请输入新密码" : "请输入密码"}
                    className="w-full bg-white/5 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-sm text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary/50 transition-all placeholder:text-brand-text/20"
                  />
                </div>

                {/* Confirm Password (Register Only) */}
                {mode === 'register' && (
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text/20 group-focus-within:text-brand-primary transition-colors">
                      <Lock size={18} />
                    </div>
                    <input 
                      type="password" 
                      placeholder="请再次输入密码"
                      className="w-full bg-white/5 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-sm text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary/50 transition-all placeholder:text-brand-text/20"
                    />
                  </div>
                )}

                {/* Image Captcha (Always present for security) */}
                <div className="flex gap-3">
                  <input 
                    type="text" 
                    placeholder="图形验证码"
                    className="flex-1 bg-white/5 border border-white/5 rounded-2xl px-4 py-4 text-sm text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary/50 transition-all placeholder:text-brand-text/20"
                  />
                  <div className="w-32 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-center relative overflow-hidden group cursor-pointer hover:bg-white/10 transition-colors">
                    <span className="font-mono text-lg font-black tracking-widest text-brand-text/40 italic select-none">T B A C</span>
                    <div className="absolute inset-0 bg-brand-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <RefreshCw size={16} className="text-brand-primary animate-spin-slow" />
                    </div>
                  </div>
                </div>

                {/* Email Verification Code (Register & Forgot) */}
                {mode !== 'login' && (
                  <div className="flex gap-3">
                    <input 
                      type="text" 
                      placeholder="邮箱验证码"
                      className="flex-1 bg-white/5 border border-white/5 rounded-2xl px-4 py-4 text-sm text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary/50 transition-all placeholder:text-brand-text/20"
                    />
                    <button 
                      onClick={handleSendCode}
                      disabled={countdown > 0 || isSendingCode}
                      className={`w-32 rounded-2xl text-xs font-bold transition-all border ${
                        countdown > 0 
                        ? 'border-white/5 text-brand-text/20 cursor-not-allowed' 
                        : 'border-brand-primary/30 text-brand-primary hover:bg-brand-primary/10 active:scale-95'
                      }`}
                    >
                      {isSendingCode ? <RefreshCw size={14} className="animate-spin mx-auto" /> : countdown > 0 ? `${countdown}s` : '获取验证码'}
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="pt-4 space-y-6">
              <button 
                onClick={handleAction}
                disabled={(mode !== 'forgot' && !agreed) || isLoading}
                className={`w-full py-4 rounded-2xl font-black text-sm uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 shadow-xl ${
                  (mode === 'forgot' || agreed) && !isLoading
                  ? 'bg-brand-primary text-white hover:bg-blue-600 shadow-brand-primary/20 active:scale-[0.98]' 
                  : 'bg-white/5 text-brand-text/20 cursor-not-allowed'
                }`}
              >
                {isLoading ? (
                  <RefreshCw size={20} className="animate-spin" />
                ) : (
                  <>
                    <LogIn size={20} />
                    {mode === 'login' ? '立即登录' : mode === 'register' ? '提交注册' : '重置密码'}
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-3">
                <button 
                  onClick={() => setAgreed(!agreed)}
                  className={`w-5 h-5 rounded-md border transition-all flex items-center justify-center ${
                    agreed ? 'bg-brand-primary border-brand-primary text-white' : 'border-white/10 bg-white/5'
                  }`}
                >
                  {agreed && <CheckCircle2 size={14} />}
                </button>
                <label className="text-xs text-brand-text/40 font-medium">
                  我已阅读并同意 
                  <button 
                    onClick={onOpenLegal}
                    className="text-brand-primary hover:underline ml-1 font-bold"
                  >
                    用户协议与隐私政策
                  </button>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-[10px] text-brand-text/20 font-black uppercase tracking-[0.3em]">
            © 2026 YINGZHI AI · SECURE ENCRYPTED CONNECTION
          </p>
        </div>
      </motion.div>
    </div>
  );
};

