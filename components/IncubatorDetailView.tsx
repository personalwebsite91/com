import React, { useState, useRef, useEffect } from 'react';
import { PersonalIncubator, Message } from '../types';
import { ArrowLeft, Send, Users, Database, Zap, MoreVertical } from 'lucide-react';
import { CURRENT_USER, MOCK_USERS } from '../constants';
import { generateAIResponse } from '../services/geminiService';

interface IncubatorDetailViewProps {
  incubator: PersonalIncubator;
  onBack: () => void;
}

export const IncubatorDetailView: React.FC<IncubatorDetailViewProps> = ({ incubator, onBack }) => {
  const [messages, setMessages] = useState<Message[]>(incubator.chatHistory);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      userId: CURRENT_USER.id,
      text: inputMessage,
      timestamp: new Date(),
      likes: 0
    };

    setMessages(prev => [...prev, newMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    try {
      const aiText = await generateAIResponse(incubator.name, newMessage.text, messages);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        userId: 'ai_bot',
        text: aiText,
        timestamp: new Date(),
        likes: 0
      };
      setTimeout(() => {
        setMessages(prev => [...prev, aiMessage]);
        setIsTyping(false);
      }, 1500);
    } catch (e) {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-50 z-50 flex flex-col animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-4 py-3 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-50 text-slate-600">
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-base font-bold text-slate-900 flex items-center gap-2">
              {incubator.name}
              <span className="bg-[#138808]/10 text-[#138808] text-[10px] px-1.5 py-0.5 rounded border border-[#138808]/20 flex items-center gap-1">
                <Database size={8} /> DB Active
              </span>
            </h1>
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-[#FF9933] rounded-full animate-pulse"></span>
              {incubator.model} • {incubator.members.length} Members
            </p>
          </div>
        </div>
        <button className="p-2 rounded-full hover:bg-slate-50 text-slate-400">
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Chat Area */}
      <div 
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50"
      >
        {messages.map((msg) => {
          const isMe = msg.userId === CURRENT_USER.id;
          const isAI = msg.userId === 'ai_bot';
          const user = isAI 
            ? { name: 'Incubator AI', avatar: 'https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg' }
            : (MOCK_USERS[msg.userId] || { name: 'Unknown', avatar: '' });

          return (
            <div key={msg.id} className={`flex gap-3 ${isMe ? 'flex-row-reverse' : ''}`}>
              <div className={`flex flex-col items-center gap-1 ${isMe ? 'items-end' : 'items-start'}`}>
                 <img 
                  src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}`} 
                  alt={user.name} 
                  className={`w-8 h-8 rounded-full border border-white shadow-sm object-cover ${isAI ? 'p-1 bg-white ring-2 ring-[#FF9933]' : ''}`}
                 />
                 {isAI && <span className="text-[9px] font-bold text-[#FF9933] bg-[#FF9933]/10 px-1 rounded">AI</span>}
              </div>
              
              <div className={`max-w-[80%] space-y-1 ${isMe ? 'items-end flex flex-col' : 'items-start flex flex-col'}`}>
                {!isMe && <span className="text-[10px] text-slate-400 ml-1">{user.name}</span>}
                <div className={`p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  isMe 
                    ? 'bg-[#FF9933] text-white rounded-tr-none' 
                    : isAI 
                      ? 'bg-white border-l-4 border-l-[#138808] text-slate-800 shadow-md rounded-tl-none' 
                      : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            </div>
          );
        })}
        {isTyping && (
           <div className="flex gap-3">
             <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm border border-[#138808]">
                <div className="w-4 h-4 animate-spin rounded-full border-2 border-[#138808] border-t-transparent"></div>
             </div>
             <div className="p-3 bg-white rounded-2xl rounded-tl-none shadow-sm border border-slate-100 text-xs text-slate-500 flex items-center">
               Processing Data...
             </div>
           </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-3 bg-white border-t border-slate-100">
        <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-2xl border border-slate-200 focus-within:border-[#FF9933]/50 focus-within:ring-2 focus-within:ring-[#FF9933]/10 transition-all">
          <button className="p-2 bg-slate-200 rounded-xl text-slate-500 hover:text-[#FF9933] hover:bg-white transition-all">
            <Zap size={20} />
          </button>
          <input 
            type="text" 
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder={`Message ${incubator.model}...`}
            className="flex-1 bg-transparent border-none outline-none text-sm text-slate-800 placeholder-slate-400"
          />
          <button 
            onClick={handleSendMessage}
            className={`p-2.5 rounded-xl transition-all ${inputMessage.trim() ? 'bg-[#138808] text-white shadow-md transform hover:scale-105' : 'bg-slate-200 text-slate-400'}`}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};