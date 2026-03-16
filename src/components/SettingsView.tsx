import React, { useState } from 'react';
import { Palette, Link, Settings, Puzzle, Sun, Moon, Monitor, Save, CheckCircle2, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export const SettingsView: React.FC = () => {
  const [activeTab, setActiveTab] = useState('appearance');
  const [themeMode, setThemeMode] = useState('light');

  const tabs = [
    { id: 'appearance', label: '外观主题', icon: Palette },
    { id: 'api', label: '接口配置', icon: Link },
    { id: 'system', label: '系统偏好', icon: Settings },
    { id: 'skills', label: 'Skills', icon: Puzzle },
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 bg-brand-bg transition-colors duration-300">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black text-brand-text tracking-tight">系统控制台</h2>
          <p className="text-brand-text/40 mt-1 font-medium">管理 API 密钥、服务连接及系统偏好</p>
        </div>
        <button className="bg-brand-primary text-white px-8 py-3 rounded-2xl font-black flex items-center gap-3 hover:bg-blue-500 transition-all shadow-2xl shadow-blue-500/20 uppercase tracking-widest text-xs">
          <Save size={18} />
          保存设置
        </button>
      </header>

      <div className="flex gap-10">
        {/* Tabs Sidebar */}
        <div className="w-56 space-y-3 shrink-0">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
                activeTab === tab.id 
                ? 'bg-brand-primary text-white shadow-2xl shadow-blue-500/20 border border-brand-primary/50' 
                : 'text-brand-text/40 hover:text-brand-text hover:bg-brand-active'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
          
          <div className="mt-10 p-6 bg-brand-card rounded-[2rem] border border-brand-border backdrop-blur-sm">
            <p className="text-[10px] font-black text-brand-text/20 uppercase tracking-[0.3em] mb-2">系统版本 / VER</p>
            <p className="text-lg font-black text-brand-primary">v1.0.0-BETA</p>
            <p className="text-[10px] text-brand-text/40 mt-2 font-medium uppercase tracking-widest">影智 AI 平台</p>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-brand-card rounded-[2.5rem] border border-brand-border p-10 min-h-[600px] shadow-2xl">
          {activeTab === 'appearance' && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-10">
              <div>
                <h3 className="text-xl font-black text-brand-text mb-2 tracking-tight">外观主题 / APPEARANCE</h3>
                <p className="text-xs text-brand-text/40 font-medium">选择界面显示模式，实时生效</p>
              </div>

              <div className="grid grid-cols-3 gap-8">
                {[
                  { id: 'light', label: '亮色模式', desc: '高对比 · 清爽', icon: Sun },
                  { id: 'dark', label: '暗色模式', desc: '深邃 · 科技蓝', icon: Moon },
                  { id: 'system', label: '跟随系统', desc: '智能适配', icon: Monitor },
                ].map(mode => (
                  <button
                    key={mode.id}
                    onClick={() => setThemeMode(mode.id)}
                    className={`p-8 rounded-[2rem] border-2 transition-all text-center group relative overflow-hidden ${
                      themeMode === mode.id 
                      ? 'border-brand-primary bg-brand-primary/5 shadow-[0_0_40px_rgba(59,130,246,0.1)]' 
                      : 'border-brand-border bg-brand-bg/50 hover:border-brand-primary/30'
                    }`}
                  >
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all ${
                      themeMode === mode.id ? 'bg-brand-primary text-white scale-110 shadow-lg shadow-blue-500/20' : 'bg-brand-active text-brand-text/40 group-hover:text-brand-text'
                    }`}>
                      <mode.icon size={28} />
                    </div>
                    <p className={`text-sm font-black mb-1 uppercase tracking-widest ${themeMode === mode.id ? 'text-brand-primary' : 'text-brand-text/60'}`}>{mode.label}</p>
                    <p className="text-[10px] text-brand-text/30 font-medium uppercase tracking-wider">{mode.desc}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'api' && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-10">
              <div>
                <h3 className="text-xl font-black text-brand-text mb-2 tracking-tight">接口配置 / API CONFIG</h3>
                <p className="text-xs text-brand-text/40 font-medium">配置在线大模型与本地 Ollama 服务连接</p>
              </div>

              <div className="space-y-8">
                <div className="p-8 bg-brand-bg/50 rounded-[2rem] border border-brand-border space-y-6">
                  <div className="flex items-center gap-3 text-brand-primary">
                    <Zap size={18} fill="currentColor" />
                    <h4 className="text-xs font-black uppercase tracking-[0.2em]">NewAPI 云端接口</h4>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-[10px] font-black text-brand-text/30 mb-2 uppercase tracking-widest">NewAPI 基础地址 / BASE URL</label>
                      <input type="text" placeholder="https://api.newapi.pro" className="w-full bg-brand-card border border-brand-border rounded-xl px-5 py-3.5 text-sm text-brand-text/80 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary/50 transition-all" />
                      <p className="text-[10px] text-brand-text/30 mt-2 font-medium">OpenAI 兼容接口地址，支持自建 or 第三方 NewAPI 服务</p>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-brand-text/30 mb-2 uppercase tracking-widest">API Key / TOKEN</label>
                      <input type="password" placeholder="sk-xxxxxxxxxxxxxxxxxxxxxxxx" className="w-full bg-brand-card border border-brand-border rounded-xl px-5 py-3.5 text-sm text-brand-text/80 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary/50 transition-all" />
                      <p className="text-[10px] text-brand-text/30 mt-2 font-medium">在 NewAPI 管理后台创建令牌后填入此处</p>
                    </div>
                  </div>
                </div>

                <div className="p-8 bg-brand-bg/50 rounded-[2rem] border border-brand-border space-y-6">
                  <div className="flex items-center gap-3 text-emerald-500">
                    <Zap size={18} fill="currentColor" />
                    <h4 className="text-xs font-black uppercase tracking-[0.2em]">Ollama 本地服务</h4>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-brand-text/30 mb-2 uppercase tracking-widest">Ollama 服务地址 / ENDPOINT</label>
                    <input type="text" placeholder="127.0.0.1:11434" className="w-full bg-brand-card border border-brand-border rounded-xl px-5 py-3.5 text-sm text-brand-text/80 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary/50 transition-all" />
                    <p className="text-[10px] text-brand-text/30 mt-2 font-medium">确保 Ollama 已在后台运行，默认端口 11434</p>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-emerald-500 font-black uppercase tracking-widest">
                    <CheckCircle2 size={14} />
                    服务连接状态将在保存后自动验证
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
