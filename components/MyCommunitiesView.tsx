import React from 'react';
import { Community } from '../types';
import { X, LayoutGrid, Crown, ShieldCheck, ChevronRight, Zap } from 'lucide-react';

interface JoinedCommunity extends Community {
  role: string;
  plan: string;
  planColor: string;
  textColor: string;
  nextBilling: string;
}

interface MyCommunitiesViewProps {
  communities: JoinedCommunity[];
  onClose: () => void;
  onSelect: (community: Community) => void;
}

export const MyCommunitiesView: React.FC<MyCommunitiesViewProps> = ({ communities, onClose, onSelect }) => {
  return (
    <div className="fixed inset-0 bg-slate-50 z-50 flex flex-col animate-in slide-in-from-left duration-300">
      <div className="bg-white border-b border-slate-100 px-4 py-4 flex items-center justify-between sticky top-0">
        <div className="flex items-center gap-2">
           <div className="bg-[#138808] p-1.5 rounded-lg text-white">
             <LayoutGrid size={20} />
           </div>
           <h2 className="text-lg font-bold text-slate-900">My Communities</h2>
        </div>
        <button onClick={onClose} className="p-2 -mr-2 text-slate-500 hover:bg-slate-50 rounded-full">
          <X size={24} />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {communities.map(community => (
          <div 
            key={community.id} 
            onClick={() => onSelect(community)}
            className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm cursor-pointer hover:shadow-md hover:border-[#138808]/30 transition-all group"
          >
            <div className="flex items-start gap-4">
               <img src={community.banner} alt={community.name} className="w-16 h-16 rounded-xl object-cover shadow-sm" />
               <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                     <h3 className="font-bold text-slate-900 truncate pr-2">{community.name}</h3>
                     <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${community.planColor} ${community.textColor}`}>
                       {community.plan}
                     </span>
                  </div>
                  <p className="text-xs text-slate-500 truncate mb-2">{community.tagline}</p>
                  
                  <div className="flex items-center gap-3 text-xs">
                     <span className="flex items-center gap-1 font-medium text-slate-700">
                        {community.role === 'Moderator' ? <ShieldCheck size={12} className="text-[#138808]" /> : 
                         community.role === 'Pro Member' ? <Crown size={12} className="text-[#FF9933]" /> : 
                         <Zap size={12} className="text-slate-400" />}
                        {community.role}
                     </span>
                     <span className="text-slate-400">•</span>
                     <span className="text-slate-400">Next bill: {community.nextBilling}</span>
                  </div>
               </div>
               <div className="self-center">
                 <ChevronRight size={18} className="text-slate-300 group-hover:text-[#138808]" />
               </div>
            </div>
          </div>
        ))}
        
        <div className="p-4 rounded-2xl bg-[#FF9933]/5 border border-[#FF9933]/20 flex items-center justify-between">
            <div>
               <h4 className="font-bold text-[#FF9933] text-sm">Discover Premium</h4>
               <p className="text-xs text-slate-600 mt-0.5">Unlock exclusive communities & events.</p>
            </div>
            <button className="px-3 py-1.5 bg-[#FF9933] text-white text-xs font-bold rounded-lg shadow-sm">
               Upgrade
            </button>
        </div>
      </div>
    </div>
  );
};
