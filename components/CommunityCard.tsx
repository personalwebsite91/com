import React from 'react';
import { Community } from '../types';
import { Users, MapPin } from 'lucide-react';

interface CommunityCardProps {
  community: Community;
  onClick: (community: Community) => void;
}

export const CommunityCard: React.FC<CommunityCardProps> = ({ community, onClick }) => {
  return (
    <div 
      onClick={() => onClick(community)}
      className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden cursor-pointer hover:shadow-md transition-all duration-200 active:scale-95 flex flex-col h-full"
    >
      <div className="h-32 w-full overflow-hidden relative">
        <img 
          src={community.banner} 
          alt={community.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-2 left-3 text-white">
          <p className="text-xs font-medium bg-white/20 backdrop-blur-md px-2 py-0.5 rounded-full inline-flex items-center gap-1">
            <Users size={10} />
            {community.membersCount}
          </p>
        </div>
      </div>
      
      <div className="p-3 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="font-bold text-slate-800 text-base leading-tight mb-1 truncate">{community.name}</h3>
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{community.tagline}</p>
        </div>
        
        <div className="mt-3 flex items-center gap-1 text-slate-400 text-[10px] font-medium uppercase tracking-wide">
          <MapPin size={10} />
          <span className="truncate">{community.location}</span>
        </div>
      </div>
    </div>
  );
};
