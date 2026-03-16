import React, { useState, useCallback } from 'react';
import { Video, Download, FolderOpen, RefreshCw, FileText, Info, Upload, CheckCircle2, AlertCircle, X, Play, Clock, ChevronRight, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DownloadItem {
  id: string;
  name: string;
  size: string;
  status: 'downloading' | 'completed' | 'error' | 'parsing';
  progress: number;
  speed?: string;
  date: string;
}

export const VideoDownloadView: React.FC = () => {
  const [url, setUrl] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [activeDownloads, setActiveDownloads] = useState<DownloadItem[]>([
    { id: '1', name: '【单三天才】赛伊德挑战 11=0→ #三角洲行动.mp4', size: '115.46 MB', status: 'downloading', progress: 65, speed: '4.2 MB/s', date: '2026/3/16' },
    { id: '2', name: '第25集 一口气看完一部恐怖片《送终人》.mp4', size: '163.36 MB', status: 'completed', progress: 100, date: '2026/3/16' },
    { id: '3', name: '4K 极清自然风光：阿尔卑斯山的清晨.mp4', size: '2.4 GB', status: 'parsing', progress: 20, date: '2026/3/16' },
  ]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const text = e.dataTransfer.getData('text');
    if (text) setUrl(text);
  };

  return (
    <div className="h-full flex flex-col bg-brand-bg transition-colors duration-300">
      {/* Header */}
      <header className="px-8 py-6 border-b border-brand-border bg-brand-card/80 backdrop-blur-xl flex justify-between items-center shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-brand-primary text-white rounded-xl flex items-center justify-center shadow-2xl shadow-brand-primary/40">
            <Video size={20} />
          </div>
          <div>
            <h2 className="text-lg font-black text-brand-text">全网视频素材下载中心</h2>
            <p className="text-[10px] text-brand-text/40 font-black uppercase tracking-widest">支持 100+ 平台无水印解析与 OCR 字幕提取</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 bg-brand-bg border border-brand-border rounded-xl text-[10px] font-black text-brand-text/40 uppercase tracking-widest">
            存储空间: <span className="text-brand-primary">1.2TB</span> / 2TB
          </div>
          <button className="p-2.5 hover:bg-brand-active rounded-xl text-brand-text/40 hover:text-brand-text transition-all">
            <RefreshCw size={18} />
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Left Column: Input & Config */}
          <div className="lg:col-span-2 space-y-10">
            {/* Main Input Area */}
            <div 
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`
                relative p-12 rounded-[3rem] border-2 border-dashed transition-all duration-500
                ${isDragging ? 'border-brand-primary bg-brand-primary/5 scale-[0.98] shadow-[0_0_60px_rgba(59,130,246,0.1)]' : 'border-brand-border bg-brand-card hover:border-brand-border/60 shadow-xl'}
              `}
            >
              <div className="flex flex-col items-center text-center mb-12">
                <div className="w-20 h-20 bg-brand-primary/10 text-brand-primary rounded-3xl flex items-center justify-center mb-6 shadow-inner">
                  <Upload size={40} />
                </div>
                <h3 className="text-2xl font-black text-brand-text">粘贴链接或拖拽文件</h3>
                <p className="text-sm text-brand-text/40 mt-2 font-medium">支持 100+ 平台视频解析，自动识别最高画质</p>
              </div>

              <div className="space-y-6">
                <div className="relative group">
                  <input 
                    type="text" 
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="粘贴视频链接 (抖音/快手/YouTube/B站等)..."
                    className="w-full bg-brand-bg border border-brand-border rounded-2xl px-8 py-5 text-sm text-brand-text placeholder:text-brand-text/20 focus:outline-none focus:ring-4 focus:ring-brand-primary/10 focus:border-brand-primary transition-all pr-36"
                  />
                  <button className="absolute right-2.5 top-2.5 bottom-2.5 bg-brand-primary text-white px-8 rounded-xl font-black text-sm hover:bg-blue-600 transition-all shadow-xl shadow-brand-primary/40">
                    解析下载
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="p-5 bg-brand-bg/50 rounded-2xl border border-brand-border flex items-center justify-between group cursor-pointer hover:bg-brand-active transition-all">
                    <div className="flex items-center gap-4">
                      <FolderOpen size={20} className="text-brand-text/40 group-hover:text-brand-primary transition-colors" />
                      <div>
                        <p className="text-[10px] font-black text-brand-text/30 uppercase tracking-widest">保存路径</p>
                        <p className="text-xs font-bold text-brand-text/80 truncate max-w-[150px]">.../yingzhi-main/workspace</p>
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-brand-text/20 group-hover:text-brand-text/40" />
                  </div>
                  <div className="p-5 bg-brand-bg/50 rounded-2xl border border-brand-border flex items-center justify-between group cursor-pointer hover:bg-brand-active transition-all">
                    <div className="flex items-center gap-4">
                      <SettingsIcon size={20} className="text-brand-text/40 group-hover:text-brand-primary transition-colors" />
                      <div>
                        <p className="text-[10px] font-black text-brand-text/30 uppercase tracking-widest">下载设置</p>
                        <p className="text-xs font-bold text-brand-text/80">自动选择最高画质</p>
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-brand-text/20 group-hover:text-brand-text/40" />
                  </div>
                </div>
              </div>
            </div>

            {/* Active Downloads Section */}
            <section>
              <div className="flex items-center justify-between mb-6 px-4">
                <h3 className="text-xs font-black text-brand-text/30 uppercase tracking-[0.3em] flex items-center gap-3">
                  <Clock size={16} /> 正在处理 / PROCESSING
                </h3>
                <span className="text-[10px] font-black text-brand-primary bg-brand-primary/10 border border-brand-primary/20 px-3 py-1 rounded-full">3 个任务</span>
              </div>
              
              <div className="space-y-4">
                <AnimatePresence>
                  {activeDownloads.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-brand-card p-6 rounded-[2rem] border border-brand-border shadow-xl hover:border-brand-border/60 transition-all group"
                    >
                      <div className="flex items-center gap-5">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-inner ${
                          item.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400' : 
                          item.status === 'error' ? 'bg-red-500/10 text-red-400' : 'bg-brand-primary/10 text-brand-primary'
                        }`}>
                          {item.status === 'completed' ? <CheckCircle2 size={28} /> : 
                           item.status === 'error' ? <AlertCircle size={28} /> : <Video size={28} />}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="text-base font-black text-brand-text truncate pr-6">{item.name}</h4>
                            <button className="text-brand-text/20 hover:text-red-500 transition-colors">
                              <X size={18} />
                            </button>
                          </div>
                          
                          <div className="flex items-center gap-5 text-[10px] font-black text-brand-text/40 uppercase tracking-widest mb-4">
                            <span>{item.size}</span>
                            <span className="w-1 h-1 bg-brand-border rounded-full"></span>
                            <span className={item.status === 'downloading' ? 'text-brand-primary' : ''}>
                              {item.status === 'downloading' ? item.speed : item.status}
                            </span>
                            {item.status === 'downloading' && (
                              <span className="text-brand-primary ml-auto">{item.progress}%</span>
                            )}
                          </div>

                          {item.status !== 'completed' && (
                            <div className="h-2 bg-brand-bg rounded-full overflow-hidden shadow-inner">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${item.progress}%` }}
                                className={`h-full rounded-full shadow-[0_0_10px_rgba(59,130,246,0.3)] ${
                                  item.status === 'error' ? 'bg-red-500' : 'bg-brand-primary'
                                }`}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </section>
          </div>

          {/* Right Column: History & Stats */}
          <div className="space-y-10">
            <div className="bg-brand-card rounded-[3rem] p-10 text-brand-text shadow-2xl border border-brand-border">
              <h3 className="text-xs font-black text-brand-text/30 uppercase tracking-[0.3em] mb-8">下载统计 / STATS</h3>
              <div className="space-y-8">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-5xl font-black tracking-tighter">128</p>
                    <p className="text-[10px] font-black text-brand-text/40 uppercase tracking-widest mt-2">本月下载视频</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black text-brand-primary">+12%</p>
                    <p className="text-[10px] font-black text-brand-text/40 uppercase tracking-widest mt-2">较上月同期</p>
                  </div>
                </div>
                <div className="h-px bg-brand-border"></div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-xl font-black">45.2 GB</p>
                    <p className="text-[10px] font-black text-brand-text/30 uppercase tracking-widest mt-1">总流量消耗</p>
                  </div>
                  <div>
                    <p className="text-xl font-black">24 min</p>
                    <p className="text-[10px] font-black text-brand-text/30 uppercase tracking-widest mt-1">平均解析耗时</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-brand-card rounded-[2.5rem] p-8 border border-brand-border">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xs font-black text-brand-text/30 uppercase tracking-[0.3em]">最近完成</h3>
                <button className="text-[10px] font-black text-brand-primary hover:text-brand-primary/80 transition-colors uppercase tracking-widest">查看全部</button>
              </div>
              <div className="space-y-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-10 h-10 bg-brand-bg rounded-xl flex items-center justify-center text-brand-text/30 group-hover:bg-brand-primary/10 group-hover:text-brand-primary transition-all shadow-inner">
                      <Play size={16} fill="currentColor" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-black text-brand-text/80 truncate group-hover:text-brand-text transition-colors">4K 极清自然风光：阿尔卑斯山的清晨.mp4</p>
                      <p className="text-[10px] font-bold text-brand-text/30 mt-1 uppercase tracking-wider">2.4 GB · 2 小时前</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[3rem] text-white overflow-hidden relative group cursor-pointer shadow-2xl shadow-blue-900/40 border border-blue-500/20">
              <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-125 transition-transform duration-700">
                <Zap size={100} fill="currentColor" />
              </div>
              <h3 className="text-2xl font-black relative z-10 tracking-tight">升级到 PRO</h3>
              <p className="text-sm text-blue-100 mt-2 relative z-10 font-medium">解锁 8K 下载、批量解析与云端存储</p>
              <button className="mt-8 px-8 py-3 bg-white text-blue-600 rounded-2xl text-xs font-black hover:bg-blue-50 transition-all relative z-10 shadow-xl">
                立即升级
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

const SettingsIcon = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
