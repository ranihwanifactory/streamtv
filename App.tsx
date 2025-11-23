import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { MediaPlayer } from './components/MediaPlayer';
import { ChannelCard } from './components/ChannelCard';
import { AIAssistant } from './components/AIAssistant';
import { CHANNELS } from './constants';
import { Channel, MediaType } from './types';
import { Flame, Radio, Tv } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [activeChannel, setActiveChannel] = useState<Channel | null>(null);
  const [filteredChannels, setFilteredChannels] = useState<Channel[]>(CHANNELS);

  // Filter logic based on view
  useEffect(() => {
    if (currentView === 'tv') {
      setFilteredChannels(CHANNELS.filter(c => c.type === MediaType.TV));
    } else if (currentView === 'radio') {
      setFilteredChannels(CHANNELS.filter(c => c.type === MediaType.RADIO));
    } else {
      setFilteredChannels(CHANNELS);
    }
  }, [currentView]);

  const handlePlayChannel = (channel: Channel) => {
    setActiveChannel(channel);
  };

  const renderDashboard = () => (
    <div className="space-y-10 pb-20">
      {/* Hero Section */}
      <div className="relative w-full h-[400px] rounded-3xl overflow-hidden shadow-2xl">
        <img 
          src="https://picsum.photos/id/28/1200/600" 
          alt="Featured" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent flex items-center p-10">
          <div className="max-w-xl space-y-6">
            <span className="px-3 py-1 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-bold uppercase tracking-wider animate-pulse">
              Live Now
            </span>
            <h1 className="text-5xl font-bold leading-tight text-white">
              자연의 속삭임:<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
                아마존의 비밀
              </span>
            </h1>
            <p className="text-lg text-slate-300 line-clamp-2">
              지금 Nature Planet에서 방송 중. 미지의 세계로 떠나는 특별한 여정에 당신을 초대합니다. 4K 고화질로 만나는 대자연.
            </p>
            <div className="flex gap-4 pt-4">
              <button 
                onClick={() => handlePlayChannel(CHANNELS.find(c => c.id === 'tv-2')!)}
                className="px-8 py-3 rounded-xl bg-white text-black font-bold hover:bg-slate-200 transition-colors flex items-center gap-2"
              >
                <Flame size={20} className="text-orange-500" /> 시청하기
              </button>
              <button 
                 onClick={() => setActiveChannel(CHANNELS.find(c => c.id === 'tv-2')!)} // Just for demo interaction
                 className="px-8 py-3 rounded-xl glass-panel hover:bg-white/10 text-white font-semibold transition-colors"
              >
                상세 정보
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Sections */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Tv className="text-primary" />
          <h2 className="text-2xl font-bold text-white">실시간 TV 인기 채널</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {CHANNELS.filter(c => c.type === MediaType.TV).map(channel => (
            <ChannelCard key={channel.id} channel={channel} onClick={handlePlayChannel} />
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-6">
          <Radio className="text-secondary" />
          <h2 className="text-2xl font-bold text-white">라이브 라디오</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {CHANNELS.filter(c => c.type === MediaType.RADIO).map(channel => (
            <ChannelCard key={channel.id} channel={channel} onClick={handlePlayChannel} />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 font-sans selection:bg-primary selection:text-white">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      
      <main className="lg:pl-64 min-h-screen transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
          {currentView === 'dashboard' && renderDashboard()}
          
          {(currentView === 'tv' || currentView === 'radio') && (
            <div className="space-y-8 animate-fade-in">
              <div className="flex items-end justify-between mb-8">
                 <div>
                  <h1 className="text-3xl font-bold text-white mb-2">{currentView === 'tv' ? 'TV Channels' : 'Radio Stations'}</h1>
                  <p className="text-slate-400">현재 방송중인 모든 프로그램을 확인하세요.</p>
                 </div>
                 <div className="text-xs text-slate-500 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
                    {filteredChannels.length} Channels Live
                 </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredChannels.map(channel => (
                  <ChannelCard key={channel.id} channel={channel} onClick={handlePlayChannel} />
                ))}
              </div>
            </div>
          )}

          {currentView === 'ai' && (
            <div className="h-[calc(100vh-4rem)]">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 mb-2">
                  Omni AI Assistant
                </h1>
                <p className="text-slate-400">
                  무엇을 보고 들을지 고민이신가요? AI에게 물어보세요.
                </p>
              </div>
              <div className="glass-panel rounded-3xl h-[calc(100%-8rem)] overflow-hidden border border-white/5 shadow-2xl">
                <AIAssistant onPlayChannel={handlePlayChannel} />
              </div>
            </div>
          )}
        </div>
      </main>

      <MediaPlayer channel={activeChannel} onClose={() => setActiveChannel(null)} />
      
      {/* Mobile Navigation Overlay would go here if strictly needed, but sidebar covers mobile basically */}
    </div>
  );
};

export default App;