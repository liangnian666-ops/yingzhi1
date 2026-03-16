import React from 'react';
import { ScrollText, ShieldCheck, AlertTriangle, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

interface LegalViewProps {
  onBack: () => void;
}

export const LegalView: React.FC<LegalViewProps> = ({ onBack }) => {
  return (
    <div className="h-full bg-brand-bg overflow-y-auto p-8 transition-colors duration-300">
      <div className="max-w-4xl mx-auto space-y-12 pb-20">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-brand-primary/10 text-brand-primary rounded-2xl flex items-center justify-center">
              <ScrollText size={24} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-brand-text tracking-tight">法律条款与隐私政策</h2>
              <p className="text-brand-text/40 mt-1 font-medium italic">User Agreement & Privacy Policy</p>
            </div>
          </div>
          <button 
            onClick={onBack}
            className="px-6 py-3 bg-brand-card text-brand-text/80 rounded-2xl font-black border border-brand-border hover:bg-brand-active transition-all flex items-center gap-2 uppercase tracking-widest text-xs"
          >
            <ArrowLeft size={16} />
            返回
          </button>
        </header>

        <div className="grid gap-8">
          {/* User Agreement */}
          <section className="bg-brand-card rounded-[2.5rem] border border-brand-border p-10 shadow-xl space-y-6">
            <div className="flex items-center gap-3 text-brand-primary">
              <ShieldCheck size={24} />
              <h3 className="text-xl font-black tracking-tight">用户服务协议</h3>
            </div>
            
            <div className="prose prose-slate dark:prose-invert max-w-none text-brand-text/70 text-sm leading-relaxed space-y-4">
              <p className="font-bold text-brand-text">欢迎使用影智 AI 创作套件（以下简称“本软件”）。在您开始使用本软件之前，请务必仔细阅读并理解本《用户服务协议》（以下简称“本协议”）。</p>
              
              <h4 className="text-brand-text font-black mt-6">一、 协议的确认与接受</h4>
              <p>1.1 本协议是用户（以下简称“您”）与影智 AI 团队（以下简称“我们”）之间关于您下载、安装、使用本软件及相关服务所订立的法律协议。</p>
              <p>1.2 当您点击“同意”或实际开始使用本软件时，即表示您已充分阅读、理解并接受本协议的全部内容。如果您不同意本协议的任何条款，请立即停止使用本软件。</p>

              <h4 className="text-brand-text font-black mt-6">二、 服务内容与使用规范</h4>
              <p>2.1 本软件为您提供包括但不限于 AI 文本改写、视频素材下载、字幕提取、智能剪辑等技术服务。您理解并同意，本软件所提供的 AI 生成内容仅供参考，不代表我们的立场或观点。</p>
              <p>2.2 您在使用本软件时，必须遵守当地法律法规，不得利用本软件从事任何违法违规活动，包括但不限于：</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>发布、传送、传播、储存危害国家安全、统一、社会稳定的内容；</li>
                <li>侵犯他人知识产权、肖像权、隐私权、名誉权等合法权益；</li>
                <li>利用本软件生成、传播虚假信息、诈骗信息或恶意骚扰信息；</li>
                <li>进行任何可能破坏本软件系统安全或干扰其他用户正常使用的行为。</li>
              </ul>

              <h4 className="text-brand-text font-black mt-6">三、 知识产权声明</h4>
              <p>3.1 我们拥有本软件的所有权及相关的知识产权。未经我们书面许可，您不得对本软件进行反向工程、反向汇编、反向编译或以其他方式尝试发现本软件的源代码。</p>
              <p>3.2 您利用本软件生成的作品，其版权归属应遵循相关法律法规。若您利用本软件侵犯了第三方的知识产权，由您自行承担全部法律责任。</p>

              <h4 className="text-brand-text font-black mt-6">四、 免责声明（重要）</h4>
              <p className="bg-brand-bg p-4 rounded-xl border-l-4 border-orange-500 italic">4.1 本软件所提供的 AI 技术服务基于现有的大语言模型及算法，由于技术的局限性，我们无法保证生成内容的绝对准确性、完整性、实时性或适用性。生成结果仅供参考，您应自行判断并承担使用风险。</p>
              <p>4.2 对于因电信系统故障、黑客攻击、病毒感染、政府管制、不可抗力等非我们主观故意原因导致的服务中断或数据丢失，我们不承担赔偿责任。</p>
              <p>4.3 您理解并同意，本软件仅作为创作辅助工具。若您将本软件生成的视频或文本用于商业用途，由此产生的版权纠纷或法律风险由您自行承担。</p>
            </div>
          </section>

          {/* Privacy Policy */}
          <section className="bg-brand-card rounded-[2.5rem] border border-brand-border p-10 shadow-xl space-y-6">
            <div className="flex items-center gap-3 text-brand-primary">
              <AlertTriangle size={24} />
              <h3 className="text-xl font-black tracking-tight">隐私政策与免责条款</h3>
            </div>
            
            <div className="prose prose-slate dark:prose-invert max-w-none text-brand-text/70 text-sm leading-relaxed space-y-4">
              <p>我们非常重视您的隐私保护。本隐私政策旨在向您说明我们如何收集、使用、存储和保护您的个人信息。</p>
              
              <h4 className="text-brand-text font-black mt-6">1. 信息收集范围</h4>
              <p>1.1 账号信息：当您注册账号时，我们会收集您的用户名、邮箱地址及密码。这些信息仅用于身份验证及提供个性化服务。</p>
              <p>1.2 使用数据：为了优化软件性能，我们会收集匿名的软件运行日志、功能使用频率等非个人识别信息。</p>
              <p>1.3 内容数据：您输入的文本或上传的素材仅在处理期间暂存于服务器内存中，处理完成后将根据您的设置自动清除。我们承诺不会主动存储或利用您的私有创作素材。</p>

              <h4 className="text-brand-text font-black mt-6">2. 信息安全保障</h4>
              <p>2.1 我们采用行业领先的加密技术（如 SSL/TLS）保护您的数据传输安全。</p>
              <p>2.2 您的密码经过高强度哈希算法加密存储，即使是我们的内部人员也无法直接获取您的原始密码。</p>

              <h4 className="text-brand-text font-black mt-6">3. 第三方服务</h4>
              <p>本软件集成了部分第三方 AI 模型接口（如 Google Gemini、Ollama 等）。在使用这些服务时，您的部分非敏感数据可能会被传输至相关服务商，其数据处理规则受该服务商隐私政策约束。</p>

              <h4 className="text-brand-text font-black mt-6">4. 政策更新</h4>
              <p>我们可能会不时更新本隐私政策。更新后的政策一旦公布即代替原政策。建议您定期查看本页面以了解最新动态。</p>
              
              <div className="mt-10 pt-10 border-t border-brand-border text-center">
                <p className="text-xs font-black text-brand-text/30 uppercase tracking-[0.2em]">影智 AI 团队 · 2026年3月修订</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
