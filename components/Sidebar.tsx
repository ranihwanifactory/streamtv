import React from 'react';
import { Tv, Radio, LayoutGrid, Sparkles } from 'lucide-react';

interface SidebarProps {
  currentView: string;
  setView: (view: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutGrid, label: '홈' },
    { id: 'tv', icon: Tv, label: '라이브 TV' },
    { id: 'radio', icon: Radio, label: '라디오' },
    { id: 'ai', icon: Sparkles, label: 'AI 추천' },
  ];

  return (
    <div className="w-20 lg:w-64 h-screen fixed left-0 top-0 glass-panel border-r-0 border-l-0 border-t-0 border-b-0 lg:border-r z-50 flex flex-col items-center lg:items-start py-8 transition-all duration-300">
      <div className="mb-10 px-0 lg:px-6 w-full flex justify-center lg:justify-start items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold">
          O
        </div>
        <span className="text-xl font-bold hidden lg:block bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
          OmniStream
        </span>
      </div>

      <nav className="w-full flex flex-col gap-2 px-2 lg:px-4">
        {menuItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`
                w-full flex items-center gap-4 p-3 rounded-xl transition-all duration-200
                ${isActive 
                  ? 'bg-primary/20 text-primary shadow-[0_0_20px_rgba(99,102,241,0.3)]' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'}
              `}
            >
              <item.icon size={24} />
              <span className="hidden lg:block font-medium">{item.label}</span>
              {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary hidden lg:block shadow-[0_0_10px_#6366f1]"></div>}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto mb-6 px-4 w-full hidden lg:block">
        <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-900/50 to-purple-900/50 border border-white/10">
          <p className="text-xs text-indigo-200 mb-2">AI 큐레이션</p>
          <p className="text-sm font-medium text-white mb-3">오늘 기분에 딱 맞는<br/>채널을 찾아보세요.</p>
          <button 
            onClick={() => setView('ai')}
            className="w-full py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-white transition-colors"
          >
            AI에게 물어보기
          </button>
        </div>
      </div>
    </div>
  );
};