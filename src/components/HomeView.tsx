import React from 'react';
import { MessageSquare, PenTool, Mic2, Scissors, ImageIcon, Users, Share2, Cpu, Download, Video, FileSearch, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const FEATURES = [
  { 
    id: 'chat', 
    label: 'AI 模型对话', 
    desc: '深度集成多款主流大语言模型，支持实时联网搜索、文档分析及本地 Ollama 私有化部署。无论是创意写作、代码编写还是复杂逻辑推理，都能为您提供精准的智能支持。', 
    icon: MessageSquare, 
    tag: '热门', 
    color: 'bg-blue-50 text-blue-500' 
  },
  { 
    id: 'rewrite', 
    label: '文案智能改写', 
    desc: '基于深度学习的文案重塑引擎，支持爆款、专业、幽默等多种风格一键切换。自动规避敏感词，提升内容原创度，是自媒体运营与文案创作的提效神器。', 
    icon: PenTool, 
    tag: '专业', 
    color: 'bg-purple-50 text-purple-500' 
  },
  { 
    id: 'dubbing', 
    label: 'AI 声音克隆', 
    desc: '仅需少量音频样本即可完美克隆目标声线，支持高质量 TTS 语音合成。提供多语种、多情感表达，让您的视频配音更具感染力与辨识度。', 
    icon: Mic2, 
    tag: '专业', 
    color: 'bg-cyan-50 text-cyan-500' 
  },
  { 
    id: 'smart-edit', 
    label: '视频智能剪辑', 
    desc: 'AI 自动识别视频中的精彩片段、转场点及语音内容，实现一键成片。内置海量转场特效与背景音乐，大幅缩短后期制作周期，让剪辑变得前所未有的简单。', 
    icon: Scissors, 
    tag: '专业', 
    color: 'bg-emerald-50 text-emerald-500' 
  },
  { 
    id: 'video-download', 
    label: '全网素材下载', 
    desc: '支持抖音、快手、B站、YouTube 等国内外主流短视频平台素材无水印下载。内置 OCR 字幕提取技术，自动将视频画面中的文字转化为可编辑文本。', 
    icon: Download, 
    tag: '', 
    color: 'bg-orange-50 text-orange-500' 
  },
  { 
    id: 'cover', 
    label: 'AI 创意封面', 
    desc: '集成 FLUX 高清文生图技术，根据视频内容自动生成极具视觉冲击力的封面图。支持多平台尺寸一键适配，大幅提升视频点击率。', 
    icon: ImageIcon, 
    tag: '专业', 
    color: 'bg-pink-50 text-pink-500' 
  },
  { 
    id: 'account', 
    label: '多平台账号管理', 
    desc: '一站式管理抖音、小红书、视频号等多个平台的运营账号。支持批量登录、状态监控及权限分配，让多账号矩阵运营更加高效、安全。', 
    icon: Users, 
    tag: '专业', 
    color: 'bg-indigo-50 text-indigo-500' 
  },
  { 
    id: 'distribute', 
    label: '一键全网分发', 
    desc: '作品创作完成后，支持一键同步发布至各大主流社交媒体平台。自动适配各平台发布规则，实时反馈发布状态，彻底释放您的运营效率。', 
    icon: Share2, 
    tag: '专业', 
    color: 'bg-teal-50 text-teal-500' 
  },
  { 
    id: 'hardware', 
    label: '硬件与模型监控', 
    desc: '实时监控系统 CPU、GPU 及显存占用情况，根据硬件性能智能推荐最匹配的 AI 模型。确保在不同设备环境下都能获得流畅的创作体验。', 
    icon: Cpu, 
    tag: '', 
    color: 'bg-slate-50 text-slate-500' 
  },
];

export const HomeView: React.FC<{ onNavigate: (id: any) => void }> = ({ onNavigate }) => {
  return (
    <div className="min-h-full bg-brand-bg transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-20 px-8">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-6xl pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-brand-primary/10 blur-[150px] rounded-full"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 blur-[150px] rounded-full"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-[10px] font-black uppercase tracking-widest mb-8">
              <span className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-pulse"></span>
              下一代 AI 引擎 v2.5
            </div>
            
            <h1 className="text-7xl font-black text-brand-text tracking-tighter leading-[0.95] mb-8">
              释放 AI 生产力 <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 glow-text">
                重塑创作边界
              </span>
            </h1>
            <p className="text-xl text-brand-text/60 max-w-2xl leading-relaxed font-medium">
              影智 AI 创作套件为您提供全方位的创意支持。从视频下载到智能剪辑，
              从文案改写到声音克隆，一切尽在掌握。
            </p>
            
            <div className="mt-12 flex gap-5">
              <button 
                onClick={() => onNavigate('chat')}
                className="px-10 py-5 bg-brand-primary text-white rounded-2xl font-black flex items-center gap-3 hover:bg-blue-600 transition-all shadow-2xl shadow-blue-500/20 group"
              >
                <MessageSquare size={20} className="group-hover:rotate-12 transition-transform" />
                立即开始对话
              </button>
              <button className="px-10 py-5 bg-brand-card text-brand-text/80 rounded-2xl font-black border border-brand-border hover:bg-brand-active transition-all backdrop-blur-sm">
                查看教程
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-8 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-xs font-black text-brand-text/40 uppercase tracking-[0.3em]">核心功能模块 / 核心模块</h2>
              <p className="text-3xl font-black text-brand-text mt-2">全能创作套件</p>
            </div>
            <div className="text-[10px] font-black text-brand-text/40 uppercase tracking-widest bg-brand-card px-3 py-1 rounded-lg border border-brand-border">
              9 个已就绪模块
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((feature, index) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onNavigate(feature.id)}
                className="bg-brand-card p-10 rounded-[2.5rem] border border-brand-border cursor-pointer hover:border-brand-primary/50 hover:shadow-[0_0_40px_rgba(59,130,246,0.1)] hover:-translate-y-2 transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                  <ChevronRight size={24} className="text-brand-primary/50" />
                </div>
                
                <div className={`w-16 h-16 ${feature.color.replace('bg-', 'bg-opacity-10 bg-')} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-inner`}>
                  <feature.icon size={32} />
                </div>
                
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-xl font-black text-brand-text">{feature.label}</h3>
                  {feature.tag && (
                    <span className={`text-[10px] px-2.5 py-1 rounded-lg font-black tracking-wider ${feature.tag === '热门' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-brand-primary/10 text-brand-primary border border-brand-primary/20'}`}>
                      {feature.tag}
                    </span>
                  )}
                </div>
                <p className="text-sm text-brand-text/50 leading-relaxed font-medium">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-16 border-t border-brand-border flex justify-center bg-brand-sidebar">
        <p className="text-[10px] text-brand-text/40 tracking-[0.4em] uppercase font-black flex items-center gap-4">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_12px_rgba(16,185,129,0.6)]"></span>
          影智 AI 创作套件 2026 · 系统运行正常
        </p>
      </footer>
    </div>
  );
};
