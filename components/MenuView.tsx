import React from 'react';
import { User } from '../types';
import { X, Settings, User as UserIcon, LogOut, Bookmark, HelpCircle, Shield, ChevronRight } from 'lucide-react';

interface MenuViewProps {
  user: User;
  onClose: () => void;
}

export const MenuView: React.FC<MenuViewProps> = ({ user, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex animate-in fade-in duration-200">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose}></div>
      <div className="bg-white w-[80%] max-w-sm h-full shadow-2xl relative z-10 flex flex-col animate-in slide-in-from-left duration-300">
        <div className="p-6 border-b border-slate-100">
          <div className="flex justify-between items-start mb-4">
             <img src={user.avatar} alt={user.name} className="w-14 h-14 rounded-full border-2 border-white shadow-md object-cover" />
             <button onClick={onClose} className="p-2 text-slate-400 hover:bg-slate-50 rounded-full">
               <X size={20} />
             </button>
          </div>
          <h2 className="text-xl font-bold text-slate-900">{user.name}</h2>
          <p className="text-sm text-slate-500">Premium Member</p>
        </div>
        
        <div className="flex-1 overflow-y-auto py-2">
          <div className="space-y-1 px-3">
             {[
               { icon: UserIcon, label: 'Profile', badge: '' },
               { icon: Bookmark, label: 'Saved Communities', badge: '12' },
               { icon: Settings, label: 'Settings', badge: '' },
               { icon: Shield, label: 'Privacy & Safety', badge: '' },
               { icon: HelpCircle, label: 'Help & Support', badge: '' },
             ].map((item, idx) => (
               <button key={idx} className="w-full flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-colors text-left group">
                 <div className="flex items-center gap-3 text-slate-700 font-medium group-hover:text-indigo-600">
                   <item.icon size={20} />
                   <span>{item.label}</span>
                 </div>
                 {item.badge ? (
                   <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-full">{item.badge}</span>
                 ) : (
                   <ChevronRight size={16} className="text-slate-300 group-hover:text-indigo-400" />
                 )}
               </button>
             ))}
          </div>
        </div>

        <div className="p-4 border-t border-slate-100">
          <button className="w-full py-3 flex items-center justify-center gap-2 text-red-500 hover:bg-red-50 rounded-xl font-medium transition-colors">
            <LogOut size={18} />
            Log Out
          </button>
          <p className="text-center text-[10px] text-slate-300 mt-4">BharatConnect v1.0.2</p>
        </div>
      </div>
    </div>
  );
};
