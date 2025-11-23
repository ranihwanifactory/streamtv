import React, { useEffect, useRef, useState } from 'react';
import { Channel, MediaType } from '../types';
import { X, Maximize2, Volume2, VolumeX, Play, Pause, Minimize2 } from 'lucide-react';

interface MediaPlayerProps {
  channel: Channel | null;
  onClose: () => void;
}

export const MediaPlayer: React.FC<MediaPlayerProps> = ({ channel, onClose }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    setIsPlaying(true);
    // Reset mute state when changing channels if needed, but keeping it persistent is often better UX
    
    if (channel?.sourceType === 'DIRECT') {
      if (channel.type === MediaType.TV && videoRef.current) {
        videoRef.current.load();
      } else if (channel.type === MediaType.RADIO && audioRef.current) {
        audioRef.current.load();
        audioRef.current.play().catch(e => console.log("Audio autoplay prevented", e));
      }
    }
  }, [channel]);

  if (!channel) return null;

  const togglePlay = () => {
    if (channel.sourceType === 'DIRECT') {
      if (channel.type === MediaType.TV && videoRef.current) {
        isPlaying ? videoRef.current.pause() : videoRef.current.play();
      } else if (channel.type === MediaType.RADIO && audioRef.current) {
        isPlaying ? audioRef.current.pause() : audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    } else if (channel.sourceType === 'YOUTUBE') {
      // For YouTube iframe, we control via state updates that trigger re-render or internal API
      // Simple toggle implementation for Iframe is limited without full API, 
      // so we mostly rely on the iframe's internal controls or overlay blocking.
      setIsPlaying(!isPlaying);
    }
  };

  const handleClose = () => {
    setIsExpanded(false);
    onClose();
  };

  // Render content based on Source Type
  const renderContent = () => {
    if (channel.sourceType === 'YOUTUBE') {
      return (
        <div className="w-full h-full relative bg-black">
          {/* Transparent overlay for click events when not expanded to allow dragging/controls if needed 
              However, for YouTube, we need interaction. 
          */}
          <iframe 
            src={`https://www.youtube.com/embed/${channel.streamUrl}?autoplay=1&mute=${isMuted ? 1 : 0}&controls=${isExpanded ? 1 : 0}&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&playsinline=1`}
            title={channel.name}
            className={`w-full h-full object-cover pointer-events-auto`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
          {!isPlaying && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center pointer-events-none">
               <p className="text-white font-bold">Paused</p>
            </div>
          )}
        </div>
      );
    } else if (channel.type === MediaType.TV) {
      return (
        <video
          ref={videoRef}
          src={channel.streamUrl}
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted={isMuted}
          playsInline
        />
      );
    } else {
      // RADIO / AUDIO
      return (
        <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800 flex flex-col items-center justify-center relative overflow-hidden">
          <img 
            src={channel.thumbnail} 
            alt="cover" 
            className="absolute inset-0 w-full h-full object-cover opacity-30 blur-md"
          />
          <div className="z-10 w-32 h-32 rounded-full bg-black/50 border-4 border-white/10 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(236,72,153,0.4)] animate-pulse-slow">
            <span className="text-4xl">{channel.logo}</span>
          </div>
          <div className="z-10 flex gap-1 h-12 items-end justify-center">
            {[...Array(8)].map((_, i) => (
              <div 
                key={i} 
                className="audio-bar" 
                style={{ 
                  animationDelay: `${i * 0.1}s`,
                  height: isPlaying ? '100%' : '10%',
                  backgroundColor: i % 2 === 0 ? '#6366f1' : '#ec4899'
                }} 
              />
            ))}
          </div>
          <audio 
            ref={audioRef} 
            src={channel.streamUrl} 
            autoPlay 
            muted={isMuted}
            crossOrigin="anonymous"
          />
        </div>
      );
    }
  };

  return (
    <div 
      className={`
        fixed z-[100] transition-all duration-500 ease-in-out shadow-2xl overflow-hidden
        ${isExpanded 
          ? 'inset-0 bg-black' 
          : 'bottom-4 right-4 w-[360px] h-[200px] rounded-2xl glass-panel border border-white/10'}
      `}
    >
      {/* Header Controls */}
      <div className={`absolute top-0 left-0 right-0 p-4 z-20 flex justify-between items-start bg-gradient-to-b from-black/90 via-black/50 to-transparent ${isExpanded ? 'opacity-100' : 'opacity-0 hover:opacity-100'} transition-opacity pointer-events-none`}>
        <div className="flex items-center gap-3 pointer-events-auto">
          <span className="text-xl bg-black/50 w-8 h-8 flex items-center justify-center rounded-lg backdrop-blur-md">{channel.logo}</span>
          <div>
            <h3 className="font-bold text-white text-sm shadow-black drop-shadow-md">{channel.name}</h3>
            <p className="text-xs text-slate-300 shadow-black drop-shadow-md">{channel.currentProgram.title}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 pointer-events-auto">
          <button onClick={() => setIsExpanded(!isExpanded)} className="p-2 hover:bg-white/20 bg-black/20 backdrop-blur-md rounded-full text-white transition-colors">
            {isExpanded ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
          </button>
          <button onClick={handleClose} className="p-2 hover:bg-red-500/80 bg-black/20 backdrop-blur-md rounded-full text-white transition-colors">
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="w-full h-full bg-black relative group">
        {renderContent()}

        {/* Custom Controls for Direct Stream (YouTube has its own) */}
        {channel.sourceType === 'DIRECT' && (
          <>
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 transition-opacity duration-300">
                <button 
                    onClick={togglePlay}
                    className="w-14 h-14 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 hover:scale-110 transition-all text-white border border-white/20"
                >
                  {isPlaying ? <Pause fill="white" size={24} /> : <Play fill="white ml-1" size={24} />}
                </button>
            </div>
            
            <button 
              onClick={() => setIsMuted(!isMuted)}
              className="absolute bottom-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 z-20"
            >
              {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
          </>
        )}
      </div>
    </div>
  );
};