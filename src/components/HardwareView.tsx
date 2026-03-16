import React from 'react';
import { Cpu, HardDrive, Activity, Zap, Info } from 'lucide-react';
import { motion } from 'motion/react';

export const HardwareView: React.FC = () => {
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 bg-brand-bg transition-colors duration-300">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black text-brand-text tracking-tight">硬件与模型管理</h2>
          <p className="text-brand-text/40 mt-1 font-medium">实时监控系统性能，为您推荐最匹配的 AI 创作模型</p>
        </div>
        <div className="flex items-center gap-3 bg-emerald-500/10 text-emerald-400 px-4 py-2 rounded-xl text-[10px] font-black border border-emerald-500/20 uppercase tracking-widest">
          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
          核心在线 / ONLINE
        </div>
      </header>

      <div className="bg-brand-primary/10 border border-brand-primary/20 rounded-2xl p-6 flex items-center gap-5 shadow-[0_0_30px_rgba(59,130,246,0.05)]">
        <div className="w-12 h-12 bg-brand-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/40">
          <Zap size={24} fill="currentColor" />
        </div>
        <p className="text-sm text-brand-text font-black uppercase tracking-wide">
          已检测到 <span className="text-brand-primary">NVIDIA GeForce RTX 5060 Ti</span>，已为您的设备自动优化运行配置
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* CPU Card */}
        <div className="bg-brand-card p-8 rounded-[2rem] border border-brand-border shadow-xl">
          <div className="flex justify-between items-start mb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-primary/10 text-brand-primary rounded-xl flex items-center justify-center border border-brand-primary/20">
                <Cpu size={24} />
              </div>
              <div>
                <h3 className="font-black text-brand-text uppercase tracking-widest">处理器 / CPU</h3>
                <p className="text-[10px] text-brand-text/40 uppercase font-black tracking-widest mt-1">20 核 / 28 线程</p>
              </div>
            </div>
            <span className="text-[10px] font-black text-brand-text/20 uppercase tracking-widest bg-brand-bg px-2 py-1 rounded">15.8 GB</span>
          </div>
          <div className="space-y-6">
            <div>
              <p className="text-sm font-black text-brand-text/80 uppercase tracking-wider">Core™ i5-14600K @ 5.3GHz</p>
              <div className="flex justify-between mt-3 text-[10px] font-black uppercase tracking-widest">
                <span className="text-brand-text/40">负载 / LOAD</span>
                <span className="text-brand-primary">15.6%</span>
              </div>
              <div className="h-2 bg-brand-bg rounded-full mt-2 overflow-hidden border border-brand-border">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '15.6%' }}
                  className="h-full bg-brand-primary rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* RAM Card */}
        <div className="bg-brand-card p-8 rounded-[2rem] border border-brand-border shadow-xl">
          <div className="flex justify-between items-start mb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center border border-emerald-500/20">
                <HardDrive size={24} />
              </div>
              <div>
                <h3 className="font-black text-brand-text uppercase tracking-widest">内存 / RAM</h3>
                <p className="text-[10px] text-brand-text/40 uppercase font-black tracking-widest mt-1">DDR5 6000MHz</p>
              </div>
            </div>
            <span className="text-[10px] font-black text-brand-text/20 uppercase tracking-widest bg-brand-bg px-2 py-1 rounded">16.0 GB</span>
          </div>
          <div className="space-y-6">
            <div>
              <p className="text-sm font-black text-brand-text/80 uppercase tracking-wider">已用 14.0 GB / 88.8%</p>
              <div className="flex justify-between mt-3 text-[10px] font-black uppercase tracking-widest">
                <span className="text-brand-text/40">使用率 / USAGE</span>
                <span className="text-emerald-400">88.8%</span>
              </div>
              <div className="h-2 bg-brand-bg rounded-full mt-2 overflow-hidden border border-brand-border">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '88.8%' }}
                  className="h-full bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* GPU Section */}
      <div className="bg-brand-card p-8 rounded-[2.5rem] border border-brand-border shadow-xl">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-12 h-12 bg-purple-500/10 text-purple-400 rounded-xl flex items-center justify-center border border-purple-500/20">
            <Activity size={24} />
          </div>
          <h3 className="text-xl font-black text-brand-text uppercase tracking-widest">图形处理器 / GPU</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 bg-brand-bg/50 rounded-2xl border border-brand-border">
            <p className="text-[10px] font-black text-brand-text/40 mb-2 uppercase tracking-[0.2em]">OrayIddDriver Device</p>
            <p className="text-[10px] text-brand-text/20 mb-6 font-medium uppercase tracking-widest">SHANGHAI BEST ORAY INFORMATION TECHNOLOGY CO., LTD.</p>
            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
              <span className="text-brand-text/40">显存 0.0 GB</span>
              <span className="text-brand-text/20">显存占用 暂无</span>
            </div>
          </div>
          <div className="p-6 bg-brand-bg/50 rounded-2xl border border-brand-border">
            <p className="text-[10px] font-black text-brand-text/60 mb-2 uppercase tracking-[0.2em]">NVIDIA GeForce RTX 5060 Ti</p>
            <p className="text-[10px] text-brand-text/20 mb-6 font-medium uppercase tracking-widest">NVIDIA CORPORATION</p>
            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest mb-3">
              <span className="text-brand-text/40">显存 15.9 GB</span>
              <span className="text-purple-400">显存占用 7%</span>
            </div>
            <div className="h-2 bg-brand-bg rounded-full overflow-hidden border border-brand-border">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '7%' }}
                className="h-full bg-purple-500 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Model Recommendations */}
      <section className="pb-8">
        <div className="flex items-center gap-3 mb-8">
          <Zap size={20} className="text-orange-500" fill="currentColor" />
          <h3 className="text-xl font-black text-brand-text uppercase tracking-widest">智能模型推荐 / MODELS</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-brand-card p-8 rounded-[2rem] border border-brand-border border-l-4 border-l-orange-500 hover:border-orange-500/50 transition-all group">
            <span className="text-[10px] bg-orange-500/10 text-orange-400 px-2 py-1 rounded-lg font-black uppercase tracking-widest border border-orange-500/20">进阶级 / ADVANCED</span>
            <h4 className="text-xl font-black text-brand-text mt-4 tracking-tight group-hover:text-orange-400 transition-colors">Llama3:8b</h4>
            <p className="text-sm text-brand-text/40 mt-2 font-medium leading-relaxed">主流配置首选，综合能力极强，适合大多数创作场景</p>
          </div>
          <div className="bg-brand-card p-8 rounded-[2rem] border border-brand-border border-l-4 border-l-orange-500 hover:border-orange-500/50 transition-all group">
            <span className="text-[10px] bg-orange-500/10 text-orange-400 px-2 py-1 rounded-lg font-black uppercase tracking-widest border border-orange-500/20">进阶级 / ADVANCED</span>
            <h4 className="text-xl font-black text-brand-text mt-4 tracking-tight group-hover:text-orange-400 transition-colors">Mistral:7b</h4>
            <p className="text-sm text-brand-text/40 mt-2 font-medium leading-relaxed">经典 7B 模型，极致响应速度，适合文案改写与润色</p>
          </div>
        </div>
      </section>
    </div>
  );
};
