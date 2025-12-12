import React from 'react';
import { PersonalIncubator } from '../types';
import { X, Database, Plus, ChevronRight, Users } from 'lucide-react';

interface IncubatorListViewProps {
  incubators: PersonalIncubator[];
  onClose: () => void;
  onSelect: (incubator: PersonalIncubator) => void;
  onCreateNew: () => void;
}

export const IncubatorListView: React.FC<IncubatorListViewProps> = ({ incubators, onClose, onSelect, onCreateNew }) => {
  return (
    <div className="fixed inset-0 bg-slate-50 z-50 flex flex-col animate-in slide-in-from-left duration-300">
      <div className="bg-white border-b border-slate-100 px-4 py-4 flex items-center justify-between sticky top-0">
        <div className="flex items-center gap-2">
           <div className="bg-gradient-to-r from-[#FF9933] to-[#138808] p-1.5 rounded-lg text-white">
             <Database size={20} />
           </div>
           <h2 className="text-lg font-bold text-slate-900">My Incubators</h2>
        </div>
        <button onClick={onClose} className="p-2 -mr-2 text-slate-500 hover:bg-slate-50 rounded-full">
          <X size={24} />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {incubators.map(inc => (
          <div 
            key={inc.id} 
            onClick={() => onSelect(inc)}
            className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm cursor-pointer hover:shadow-md hover:border-[#FF9933]/30 transition-all group"
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-lg text-slate-800 group-hover:text-[#FF9933] transition-colors">{inc.name}</h3>
              <div className="bg-[#138808]/10 text-[#138808] px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider">
                {inc.status}
              </div>
            </div>
            <p className="text-sm text-slate-500 mb-4 line-clamp-2">{inc.description}</p>
            
            <div className="flex items-center justify-between text-xs text-slate-400">
               <div className="flex items-center gap-4">
                 <span className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
                    <Database size={12} className="text-[#FF9933]" /> {inc.model}
                 </span>
                 <span className="flex items-center gap-1">
                    <Users size={12} /> {inc.members.length}
                 </span>
               </div>
               <ChevronRight size={16} className="text-slate-300 group-hover:text-[#138808]" />
            </div>
          </div>
        ))}
        
        <button 
          onClick={onCreateNew}
          className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-slate-400 hover:border-[#FF9933]/50 hover:text-[#FF9933] hover:bg-[#FF9933]/5 transition-all gap-2"
        >
          <div className="bg-slate-100 p-2 rounded-full">
             <Plus size={24} />
          </div>
          <span className="font-semibold text-sm">Initialize New Database</span>
        </button>
      </div>
    </div>
  );
};