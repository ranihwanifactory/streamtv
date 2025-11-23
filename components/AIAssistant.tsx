import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Bot, User } from 'lucide-react';
import { getRecommendation, AIResponse } from '../services/geminiService';
import { Channel, UserMessage } from '../types';
import { CHANNELS } from '../constants';

interface AIAssistantProps {
  onPlayChannel: (channel: Channel) => void;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ onPlayChannel }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<UserMessage[]>([
    { role: 'model', text: '안녕하세요! 기분이나 취향을 말씀해 주시면 딱 맞는 TV 채널이나 라디오를 추천해 드릴게요.' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const response: AIResponse = await getRecommendation(userMsg);
    
    setMessages(prev => [...prev, { 
      role: 'model', 
      text: response.text, 
      recommendedChannelId: response.recommendedChannelId 
    }]);
    setIsLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="w-full h-full flex flex-col relative max-w-3xl mx-auto pt-6">
      <div className="flex-1 overflow-y-auto p-4 space-y-6" ref={scrollRef}>
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'model' ? 'bg-gradient-to-tr from-primary to-purple-600' : 'bg-slate-700'}`}>
              {msg.role === 'model' ? <Bot size={20} className="text-white" /> : <User size={20} className="text-slate-300" />}
            </div>
            <div className={`max-w-[80%] space-y-2`}>
              <div className={`p-4 rounded-2xl ${msg.role === 'model' ? 'bg-white/10 text-white' : 'bg-primary text-white'}`}>
                <p className="leading-relaxed">{msg.text}</p>
              </div>
              
              {msg.recommendedChannelId && (
                <div className="bg-slate-800/80 border border-indigo-500/30 rounded-xl p-4 flex items-center justify-between gap-4 animate-float">
                  <div className="flex items-center gap-3">
                    <Sparkles className="text-yellow-400" size={20} />
                    <div>
                      <p className="text-xs text-indigo-300 font-bold uppercase">AI 추천</p>
                      <p className="font-bold text-white">
                        {CHANNELS.find(c => c.id === msg.recommendedChannelId)?.name || '알 수 없는 채널'}
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      const ch = CHANNELS.find(c => c.id === msg.recommendedChannelId);
                      if (ch) onPlayChannel(ch);
                    }}
                    className="px-4 py-2 bg-primary hover:bg-indigo-500 rounded-lg text-sm font-semibold transition-colors shadow-lg shadow-indigo-500/30"
                  >
                    지금 재생
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-purple-600 flex items-center justify-center flex-shrink-0">
              <Sparkles size={20} className="text-white animate-spin" />
            </div>
            <div className="p-4 rounded-2xl bg-white/5 text-slate-400">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0s'}}></span>
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s'}}></span>
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s'}}></span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 pb-8">
        <div className="relative glass-panel rounded-2xl p-1 flex items-center gap-2 shadow-2xl shadow-primary/10">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="기분이나 원하는 분위기를 말해보세요..."
            className="flex-1 bg-transparent border-none outline-none text-white px-4 py-3 placeholder-slate-500"
            disabled={isLoading}
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="p-3 rounded-xl bg-primary hover:bg-indigo-500 text-white disabled:opacity-50 disabled:hover:bg-primary transition-all"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};