import { 
  Home, 
  Cpu, 
  Download, 
  FileText, 
  Mic2, 
  Scissors, 
  Image as ImageIcon, 
  Users, 
  Share2, 
  User, 
  Settings,
  Video,
  FileSearch,
  ScanText,
  Clapperboard,
  Languages,
  MessageSquare,
  PenTool,
  FileVideo,
  Film,
  Tv,
  Gamepad2,
  ShoppingBag,
  Globe,
  Layers,
  Type
} from 'lucide-react';

export type ViewId = 
  | 'home' 
  | 'hardware' 
  | 'chat'
  | 'doc-commentary'
  | 'movie-commentary'
  | 'tv-commentary'
  | 'ai-comic'
  | 'ai-commerce'
  | 'baijiahao'
  | 'video-download' 
  | 'multi-extract' 
  | 'ocr' 
  | 'raw-download' 
  | 'subtitle-download' 
  | 'rewrite' 
  | 'dubbing' 
  | 'smart-edit' 
  | 'cover' 
  | 'account' 
  | 'distribute' 
  | 'profile' 
  | 'settings'
  | 'login'
  | 'legal';

export interface NavItem {
  id: ViewId;
  label: string;
  icon: any;
  children?: NavItem[];
}

export const NAVIGATION: NavItem[] = [
  { id: 'home', label: '首页', icon: Home },
  { id: 'chat', label: '模型对话', icon: MessageSquare },
  { id: 'doc-commentary', label: '纪录片解说', icon: FileVideo },
  { id: 'movie-commentary', label: '电影解说', icon: Film },
  { id: 'tv-commentary', label: '电视剧解说', icon: Tv },
  { id: 'ai-comic', label: 'AI漫剧', icon: Gamepad2 },
  { id: 'ai-commerce', label: 'AI带货视频', icon: ShoppingBag },
  { id: 'baijiahao', label: '百家号专区', icon: Globe },
  { 
    id: 'material' as any, 
    label: '素材下载', 
    icon: Download,
    children: [
      { id: 'video-download', label: '视频下载', icon: Video },
      { id: 'raw-download', label: '原片下载', icon: Clapperboard },
      { id: 'subtitle-download', label: '字幕下载', icon: Languages },
      {
        id: 'subtitle-extract' as any,
        label: '字幕提取',
        icon: Type,
        children: [
          { id: 'multi-extract', label: '多功能提取', icon: FileSearch },
          { id: 'ocr', label: '望言OCR提取', icon: ScanText },
        ]
      },
    ]
  },
  {
    id: 'individual-process' as any,
    label: '单独处理',
    icon: Layers,
    children: [
      {
        id: 'text' as any,
        label: '文本处理',
        icon: FileText,
        children: [
          { id: 'rewrite', label: '文案改写', icon: PenTool },
        ]
      },
      { id: 'dubbing', label: '一键配音', icon: Mic2 },
      { id: 'smart-edit', label: '视频智剪', icon: Scissors },
      { id: 'cover', label: '封面制作', icon: ImageIcon },
    ]
  },
  { id: 'hardware', label: '硬件与模型', icon: Cpu },
  { id: 'account', label: '账号管理', icon: Users },
  { id: 'distribute', label: '一键分发', icon: Share2 },
  { id: 'profile', label: '个人信息', icon: User },
  { id: 'settings', label: '全局设置', icon: Settings },
];
