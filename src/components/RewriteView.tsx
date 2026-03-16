import React, { useState } from 'react';
import { PenTool, Upload, Send, RefreshCw, FileText, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export const RewriteView: React.FC = () => {
  const [style, setStyle] = useState('original');

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 bg-brand-bg transition-colors duration-300">
      <header className="flex justify-between items-start">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 bg-brand-primary/10 text-brand-primary rounded-2xl flex items-center justify-center border border-brand-primary/20 shadow-[0_0_30px_rgba(59,130,246,0.1)]">
            <PenTool size={32} />
          </div>
          <div>
            <h2 className="text-3xl font-black text-brand-text tracking-tight">文案改写</h2>
            <p className="text-brand-text/40 mt-1 font-medium">针对影视解说、纪录片等自媒体内容的专业 AI 改写工具</p>
          </div>
        </div>
        <button className="bg-brand-primary text-white px-8 py-3 rounded-2xl font-black flex items-center gap-3 hover:bg-blue-600 transition-all shadow-2xl shadow-blue-500/20 uppercase tracking-widest text-xs">
          <RefreshCw size={18} />
          逐句改写
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Panel: Config */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-brand-card p-8 rounded-[2rem] border border-brand-border">
            <h3 className="text-[10px] font-black text-brand-text/40 mb-6 uppercase flex items-center gap-2 tracking-[0.2em]">
              <ZapIcon size={14} /> 改写风格选择 / STYLE
            </h3>
            <div className="space-y-4">
              {[
                { id: 'original', label: '逐句原创改写', desc: '在保持原意与剧情逻辑不变的基础上，对每一句话进行深度去重与原创化重塑。' },
                { id: 'hook', label: '开头信息增量', desc: '自动搜集全网相关幕后花絮与深度背景信息，为您的文案增加独特的见解与趣味性。' },
                { id: 'viral', label: '爆款黄金开头', desc: '采用两步创作法：先为您生成极具吸引力的黄金 3 秒开头，再根据开头续写全文。' },
              ].map(item => (
                <label key={item.id} className={`flex items-start gap-4 p-4 rounded-2xl border transition-all cursor-pointer group ${
                  style === item.id 
                  ? 'border-brand-primary/50 bg-brand-primary/5 shadow-[0_0_20px_rgba(59,130,246,0.05)]' 
                  : 'border-brand-border hover:border-brand-primary/30 hover:bg-brand-active'
                }`}>
                  <input 
                    type="radio" 
                    name="style" 
                    checked={style === item.id}
                    onChange={() => setStyle(item.id)}
                    className="mt-1.5 accent-brand-primary w-4 h-4" 
                  />
                  <div>
                    <p className={`text-sm font-black transition-colors ${style === item.id ? 'text-brand-primary' : 'text-brand-text/80'}`}>{item.label}</p>
                    <p className="text-[10px] text-brand-text/40 mt-1 font-medium leading-relaxed">{item.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-brand-card p-8 rounded-[2rem] border border-brand-border">
            <h3 className="text-[10px] font-black text-brand-text/40 mb-6 uppercase flex items-center gap-2 tracking-[0.2em]">
              <Upload size={14} /> 批量上传 / BATCH
            </h3>
            <div className="border-2 border-dashed border-brand-border rounded-[2rem] p-10 text-center hover:border-brand-primary/50 hover:bg-brand-primary/5 transition-all cursor-pointer group">
              <FileText size={40} className="mx-auto text-brand-text/20 group-hover:text-brand-primary transition-colors" />
              <p className="text-xs font-black text-brand-text/40 uppercase tracking-widest">点击上传</p>
              <p className="text-[10px] text-brand-text/20 mt-2 font-medium">.txt / .docx</p>
            </div>
          </div>
        </div>

        {/* Middle Panel: Input */}
        <div className="lg:col-span-1.5 bg-brand-card rounded-[2.5rem] border border-brand-border flex flex-col overflow-hidden shadow-xl">
          <div className="p-5 bg-brand-bg/50 border-b border-brand-border flex justify-between items-center">
            <span className="text-[10px] font-black text-brand-text/40 uppercase tracking-widest">原始文案 / SOURCE</span>
            <span className="text-[10px] font-black text-brand-text/20 uppercase tracking-widest bg-brand-bg px-2 py-0.5 rounded">0 字</span>
          </div>
          <textarea 
            placeholder="粘贴需要改写的文案..."
            className="flex-1 p-8 text-sm text-brand-text focus:outline-none resize-none bg-transparent placeholder:text-brand-text/20 leading-relaxed font-medium"
          />
        </div>

        {/* Right Panel: Output */}
        <div className="lg:col-span-1.5 bg-brand-card rounded-[2.5rem] border border-brand-border flex flex-col overflow-hidden shadow-xl">
          <div className="p-5 bg-brand-bg/50 border-b border-brand-border flex justify-between items-center">
            <span className="text-[10px] font-black text-brand-text/40 uppercase tracking-widest">改写结果 / RESULT</span>
            <span className="text-[10px] font-black text-brand-text/20 uppercase tracking-widest bg-brand-bg px-2 py-0.5 rounded">0 字</span>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
            <div className="w-20 h-20 bg-brand-bg rounded-3xl flex items-center justify-center mb-6 border border-brand-border shadow-inner">
              <PenTool size={36} className="text-brand-text/20" />
            </div>
            <p className="text-sm font-black text-brand-text/40 uppercase tracking-widest">改写结果将在这里显示</p>
          </div>
          <div className="p-6 border-t border-brand-border bg-brand-bg/30 flex justify-end">
            <button className="bg-brand-primary text-white px-8 py-3 rounded-2xl font-black flex items-center gap-3 hover:bg-blue-600 transition-all shadow-2xl shadow-blue-500/20 uppercase tracking-widest text-xs">
              <CheckCircle2 size={18} />
              立即改写
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ZapIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);
