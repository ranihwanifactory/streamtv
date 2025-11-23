import React from 'react';
import { Channel, MediaType } from '../types';
import { Play, Radio, Tv } from 'lucide-react';

interface ChannelCardProps {
  channel: Channel;
  onClick: (channel: Channel) => void;
}

export const ChannelCard: React.FC<ChannelCardProps> = ({ channel, onClick }) => {
  return (
    <div 
      className="group relative rounded-2xl overflow-hidden aspect-video cursor-pointer shadow-lg hover:shadow-[0_0_30px_rgba(99,102,241,0.3)] transition-all duration-300 hover:-translate-y-1"
      onClick={() => onClick(channel)}
    >
      <img 
        src={channel.thumbnail} 
        alt={channel.name} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-90 group-hover:opacity-80 transition-opacity" />
      
      <div className="absolute top-3 left-3 px-2 py-1 rounded-md bg-white/10 backdrop-blur-md border border-white/10 text-xs font-bold text-white flex items-center gap-1">
        {channel.type === MediaType.TV ? <Tv size={12} /> : <Radio size={12} />}
        {channel.type}
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-5">
        <div className="flex justify-between items-end">
          <div>
             <p className="text-indigo-300 text-xs font-semibold tracking-wider mb-1">{channel.category.toUpperCase()}</p>
             <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">{channel.name}</h3>
             <p className="text-sm text-slate-300 line-clamp-1">{channel.currentProgram.title}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-lg shadow-primary/40">
            <Play size={18} fill="white" className="ml-0.5" />
          </div>
        </div>
        
        <div className="w-full h-1 bg-slate-700/50 mt-3 rounded-full overflow-hidden">
          <div className="h-full bg-primary w-2/3" />
        </div>
      </div>
    </div>
  );
};