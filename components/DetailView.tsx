import React, { useState, useEffect, useRef } from 'react';
import { Community, Message, User } from '../types';
import { MOCK_USERS, CURRENT_USER } from '../constants';
import { ArrowLeft, Send, Users, Zap, Calendar, Mic, Search, MoreVertical, Heart, Share2, Rocket, MapPin } from 'lucide-react';
import { generateAIResponse } from '../services/geminiService';

interface DetailViewProps {
  community: Community;
  onBack: () => void;
}

type Tab = 'announcements' | 'chat' | 'meetings' | 'incubator';

export const DetailView: React.FC<DetailViewProps> = ({ community, onBack }) => {
  const [activeTab, setActiveTab] = useState<Tab>('announcements');
  const [messages, setMessages] = useState<Message[]>(community.chatHistory);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeTab === 'chat' && chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [activeTab, messages]);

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
      const aiText = await generateAIResponse(community.name, newMessage.text, messages);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        userId: 'ai_bot', // Special ID
        text: aiText,
        timestamp: new Date(),
        likes: 0
      };
      setTimeout(() => {
        setMessages(prev => [...prev, aiMessage]);
        setIsTyping(false);
      }, 1500); // Artificial delay for realism
    } catch (e) {
      setIsTyping(false);
    }
  };

  const renderAnnouncements = () => (
    <div className="space-y-4 p-4 pb-20">
      {community.announcements.length === 0 ? (
        <div className="text-center text-slate-400 py-10">
          <p>No announcements yet.</p>
        </div>
      ) : (
        community.announcements.map(ann => (
          <div key={ann.id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-start mb-2">
              <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full uppercase tracking-wider ${ann.priority === 'high' ? 'bg-[#FF9933]/10 text-[#FF9933]' : 'bg-[#138808]/10 text-[#138808]'}`}>
                {ann.priority === 'high' ? 'Urgent' : 'Update'}
              </span>
              <span className="text-xs text-slate-400">{ann.date}</span>
            </div>
            <h3 className="font-bold text-slate-800 text-lg mb-2">{ann.title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">{ann.content}</p>
            <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
              <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-[10px]">A</div>
              <span>Posted by {ann.author}</span>
            </div>
          </div>
        ))
      )}
    </div>
  );

  const renderChat = () => (
    <div className="flex flex-col h-[calc(100vh-280px)]">
      <div 
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar bg-slate-50"
      >
        {messages.map((msg) => {
          const isMe = msg.userId === CURRENT_USER.id;
          const isAI = msg.userId === 'ai_bot';
          const user = isAI 
            ? { name: 'Gemini Assistant', avatar: 'https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg' }
            : (MOCK_USERS[msg.userId] || { name: 'Unknown', avatar: '' });

          return (
            <div key={msg.id} className={`flex gap-3 ${isMe ? 'flex-row-reverse' : ''}`}>
              <img 
                src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}`} 
                alt={user.name} 
                className={`w-8 h-8 rounded-full border border-white shadow-sm object-cover ${isAI ? 'p-1 bg-white' : ''}`}
              />
              <div className={`max-w-[75%] space-y-1 ${isMe ? 'items-end flex flex-col' : 'items-start flex flex-col'}`}>
                <div className={`p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  isMe 
                    ? 'bg-[#FF9933] text-white rounded-tr-none' 
                    : isAI 
                      ? 'bg-gradient-to-br from-white to-[#138808]/5 text-slate-800 border border-[#138808]/10 rounded-tl-none' 
                      : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
                <div className="flex items-center gap-2 px-1">
                  <span className="text-[10px] text-slate-400">{user.name} • 10:42 AM</span>
                  {!isMe && msg.likes > 0 && (
                    <span className="flex items-center gap-0.5 text-[10px] text-slate-400">
                       <Heart size={10} className="fill-[#FF9933] text-[#FF9933]" /> {msg.likes}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        {isTyping && (
           <div className="flex gap-3">
             <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
                <div className="w-4 h-4 animate-spin rounded-full border-2 border-[#138808] border-t-transparent"></div>
             </div>
             <div className="p-3 bg-white rounded-2xl rounded-tl-none shadow-sm border border-slate-100 text-xs text-slate-500 flex items-center">
               Writing...
             </div>
           </div>
        )}
      </div>
      
      <div className="p-3 bg-white border-t border-slate-100">
        <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-full border border-slate-200">
          <button className="p-2 text-slate-400 hover:text-[#FF9933] transition-colors">
            <Zap size={20} />
          </button>
          <input 
            type="text" 
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type a message..."
            className="flex-1 bg-transparent border-none outline-none text-sm text-slate-800 placeholder-slate-400"
          />
          <button 
            onClick={handleSendMessage}
            className={`p-2 rounded-full transition-all ${inputMessage.trim() ? 'bg-[#138808] text-white shadow-md' : 'bg-slate-200 text-slate-400'}`}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );

  const renderMeetings = () => (
    <div className="p-4 space-y-4 pb-20">
      {community.meetings.length === 0 ? (
        <div className="text-center text-slate-400 py-10">
          <p>No meetings scheduled.</p>
        </div>
      ) : (
        community.meetings.map(meeting => (
          <div key={meeting.id} className="bg-white p-0 rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
             <div className="h-2 bg-[#FF9933] w-full" />
             <div className="p-5">
               <div className="flex justify-between items-start mb-1">
                 <h3 className="font-bold text-slate-800 text-base">{meeting.title}</h3>
                 <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${meeting.type === 'Online' ? 'bg-[#138808]/10 text-[#138808]' : 'bg-[#FF9933]/10 text-[#FF9933]'}`}>
                   {meeting.type}
                 </span>
               </div>
               <div className="space-y-2 mt-3">
                 <div className="flex items-center gap-2 text-sm text-slate-600">
                   <Calendar size={16} className="text-[#FF9933]" />
                   {meeting.time}
                 </div>
                 {meeting.location && (
                   <div className="flex items-center gap-2 text-sm text-slate-600">
                     <MapPin size={16} className="text-[#FF9933]" />
                     {meeting.location}
                   </div>
                 )}
                 <div className="flex items-center gap-2 text-sm text-slate-600">
                   <Users size={16} className="text-[#FF9933]" />
                   {meeting.participants} attending
                 </div>
               </div>
               <button className="mt-4 w-full py-2.5 bg-slate-800 text-white text-sm font-medium rounded-xl hover:bg-slate-900 transition-colors">
                 RSVP Now
               </button>
             </div>
          </div>
        ))
      )}
    </div>
  );

  const renderIncubator = () => (
    <div className="p-4 space-y-4 pb-20">
      <div className="bg-[#FF9933]/5 border border-[#FF9933]/20 p-4 rounded-xl flex items-center justify-between mb-4">
        <div>
          <h4 className="font-bold text-[#FF9933] text-sm">Have a startup idea?</h4>
          <p className="text-xs text-slate-600">Get mentorship & funding.</p>
        </div>
        <button className="bg-white text-[#FF9933] text-xs font-bold px-3 py-2 rounded-lg shadow-sm border border-[#FF9933]/30">
          Submit
        </button>
      </div>

      {community.projects.length === 0 ? (
         <div className="text-center text-slate-400 py-10">
          <p>No active projects in incubator.</p>
        </div>
      ) : (
        community.projects.map(project => (
          <div key={project.id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
             <div className="flex justify-between items-start mb-3">
               <div className="bg-slate-100 p-2 rounded-lg">
                 <Rocket size={20} className="text-slate-600" />
               </div>
               <span className="text-xs font-bold bg-slate-50 text-slate-600 px-2 py-1 rounded-md">
                 {project.stage}
               </span>
             </div>
             <h3 className="font-bold text-slate-800 mb-1">{project.name}</h3>
             <p className="text-sm text-slate-500 mb-4">{project.description}</p>
             
             <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mb-4">
               <div 
                 className="h-full bg-[#138808] rounded-full" 
                 style={{ width: project.stage === 'Ideation' ? '25%' : project.stage === 'MVP' ? '50%' : '80%' }} 
               />
             </div>

             <div className="flex justify-between items-center text-xs font-medium text-slate-600">
               <span>{project.members} Builders</span>
               {project.fundingGoal && <span className="text-[#138808]">Goal: {project.fundingGoal}</span>}
             </div>
          </div>
        ))
      )}
    </div>
  );

  return (
    <div className="fixed inset-0 bg-slate-50 z-50 flex flex-col animate-in slide-in-from-bottom-10 duration-300">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-4 pt-4 pb-2 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-50 text-slate-600">
            <ArrowLeft size={24} />
          </button>
          <div className="flex gap-2">
            <button className="p-2 rounded-full hover:bg-slate-50 text-slate-600"><Search size={20} /></button>
            <button className="p-2 rounded-full hover:bg-slate-50 text-slate-600"><MoreVertical size={20} /></button>
          </div>
        </div>
        
        <div className="flex items-center gap-4 mb-4">
           <img src={community.banner} alt="logo" className="w-14 h-14 rounded-2xl object-cover shadow-sm" />
           <div>
             <h1 className="text-xl font-bold text-slate-900 leading-none">{community.name}</h1>
             <div className="flex items-center gap-1 mt-1 text-slate-500 text-xs">
                <Users size={12} /> {community.membersCount} members
             </div>
           </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {(['announcements', 'chat', 'meetings', 'incubator'] as const).map((tab) => (
             <button
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                 activeTab === tab 
                 ? 'bg-gradient-to-r from-[#FF9933] to-[#138808] text-white shadow-md' 
                 : 'bg-transparent text-slate-500 hover:text-slate-700'
               }`}
             >
               {tab.charAt(0).toUpperCase() + tab.slice(1)}
             </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto bg-slate-50">
        {activeTab === 'announcements' && renderAnnouncements()}
        {activeTab === 'chat' && renderChat()}
        {activeTab === 'meetings' && renderMeetings()}
        {activeTab === 'incubator' && renderIncubator()}
      </div>
    </div>
  );
};