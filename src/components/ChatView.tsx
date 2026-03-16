import React, { useState } from 'react';
import { MessageSquare, Send, Trash2, Globe, Zap, History, Plus, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

export const ChatView: React.FC = () => {
  const [input, setInput] = useState('');

  return (
    <div className="flex h-full bg-brand-bg transition-colors duration-300">
      {/* History Sidebar */}
      <div className="w-64 border-r border-brand-border bg-brand-sidebar/50 flex flex-col shrink-0">
        <div className="p-4 border-b border-brand-border flex justify-between items-center">
          <div className="flex items-center gap-2 text-xs font-black text-brand-text/40 uppercase tracking-widest">
            <History size={14} />
            会话历史
          </div>
          <button className="p-1.5 hover:bg-brand-active rounded-lg transition-colors">
            <RefreshCwIcon size={14} className="text-brand-text/40" />
          </button>
        </div>
        <div className="p-4">
          <button className="w-full py-3 bg-brand-primary/10 border border-brand-primary/20 text-brand-primary rounded-xl text-xs font-black flex items-center justify-center gap-2 hover:bg-brand-primary/20 transition-all shadow-lg shadow-blue-500/10 uppercase tracking-widest">
            <Plus size={16} />
            新建对话
          </button>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <div className="w-14 h-14 bg-brand-card rounded-2xl flex items-center justify-center text-brand-text/20 mb-4 border border-brand-border">
            <MessageSquare size={24} />
          </div>
          <p className="text-[10px] text-brand-text/40 font-black uppercase tracking-widest leading-relaxed">发送消息后<br />将自动创建会话</p>
        </div>
        <div className="p-4 border-t border-brand-border">
          <div className="flex items-center gap-2 text-[10px] text-brand-text/40 font-black uppercase tracking-widest">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
            AI 引擎就绪
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-brand-bg">
        <header className="h-16 border-b border-brand-border flex items-center justify-between px-6 shrink-0 bg-brand-bg/80 backdrop-blur-xl z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-primary/10 text-brand-primary rounded-xl flex items-center justify-center border border-brand-primary/20">
              <Zap size={18} />
            </div>
            <div>
              <h3 className="text-sm font-black text-brand-text uppercase tracking-wider">模型对话</h3>
              <p className="text-[10px] text-brand-text/40 font-black uppercase tracking-widest">Session · AI4ZB-PRO</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-brand-card border border-brand-border rounded-xl text-[10px] font-black text-brand-text/80 flex items-center gap-2 hover:bg-brand-active transition-all uppercase tracking-widest">
              选择模型 <ChevronDown size={14} className="text-brand-text/40" />
            </button>
            <div className="flex items-center gap-1 bg-brand-card p-1 rounded-xl border border-brand-border">
              <button className="p-2 text-brand-text/40 hover:text-brand-primary transition-colors"><MessageSquare size={18} /></button>
              <button className="p-2 text-brand-text/40 hover:text-brand-primary transition-colors"><Globe size={18} /></button>
              <button className="p-2 text-brand-text/40 hover:text-red-400 transition-colors"><Trash2 size={18} /></button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 flex flex-col items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="text-center max-w-md"
          >
            <div className="w-24 h-24 bg-brand-primary/5 text-brand-primary rounded-[2rem] flex items-center justify-center mx-auto mb-10 relative border border-brand-primary/10 shadow-[0_0_50px_rgba(59,130,246,0.05)]">
              <MessageSquare size={48} />
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-brand-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/40 border-2 border-brand-bg">
                <Zap size={14} fill="currentColor" />
              </div>
            </div>
            <h2 className="text-3xl font-black text-brand-text mb-3 tracking-tighter">信息与你无限 · 影智重塑未来</h2>
            <p className="text-sm text-brand-text/40 font-black uppercase tracking-[0.2em] mb-10">影智 AI 一站式创作平台 · 智能对话系统</p>
            <div className="flex items-center justify-center gap-8 text-[10px] font-black text-brand-text/40 uppercase tracking-[0.2em]">
              <span className="flex items-center gap-2 hover:text-brand-primary transition-colors cursor-default"><Zap size={14} /> 在线模型集群</span>
              <span className="flex items-center gap-2 hover:text-emerald-400 transition-colors cursor-default"><Zap size={14} /> 本地私有推理</span>
              <span className="flex items-center gap-2 hover:text-purple-400 transition-colors cursor-default"><Globe size={14} /> 实时联网搜索</span>
            </div>
          </motion.div>
        </div>

        <div className="p-8 border-t border-brand-border bg-brand-bg/50 backdrop-blur-md">
          <div className="max-w-4xl mx-auto relative">
            <div className="absolute -top-12 left-0 right-0 flex justify-between px-2">
              <button className="flex items-center gap-2 text-[10px] font-black text-red-400/70 hover:text-red-400 hover:bg-red-500/10 px-3 py-1.5 rounded-lg transition-all uppercase tracking-widest border border-transparent hover:border-red-500/20">
                <Trash2 size={12} /> 清空上下文
              </button>
              <div className="flex items-center gap-6">
                <span className="text-[10px] font-black text-emerald-400 flex items-center gap-2 uppercase tracking-widest">
                  <span className="w-1 h-1 bg-emerald-400 rounded-full animate-pulse"></span>
                  上下文 <span className="text-brand-text/30">ON</span>
                </span>
                <span className="text-[10px] font-black text-brand-text/40 flex items-center gap-2 uppercase tracking-widest">
                  <span className="w-1 h-1 bg-brand-text/20 rounded-full"></span>
                  联网 <span className="text-brand-text/30">OFF</span>
                </span>
              </div>
            </div>
            <div className="bg-brand-card border border-brand-border rounded-[2rem] p-6 shadow-2xl focus-within:ring-2 focus-within:ring-brand-primary/20 focus-within:border-brand-primary/50 transition-all backdrop-blur-sm">
              <textarea 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="输入消息，Enter 发送，Shift+Enter 换行..."
                className="w-full bg-transparent border-none focus:outline-none text-sm text-brand-text resize-none min-h-[100px] placeholder:text-brand-text/20 font-medium"
              />
              <div className="flex justify-end mt-4">
                <button className="w-12 h-12 bg-brand-primary text-white rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/40 hover:bg-blue-600 transition-all group active:scale-95">
                  <Send size={20} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const RefreshCwIcon = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
    <path d="M16 16h5v5" />
  </svg>
);
