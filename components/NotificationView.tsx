import React from 'react';
import { Notification } from '../types';
import { X, Bell, Heart, AtSign, UserPlus, Info } from 'lucide-react';

interface NotificationViewProps {
  notifications: Notification[];
  onClose: () => void;
  onMarkAsRead: (id: string) => void;
}

export const NotificationView: React.FC<NotificationViewProps> = ({ notifications, onClose, onMarkAsRead }) => {
  return (
    <div className="fixed inset-0 bg-slate-50 z-50 flex flex-col animate-in slide-in-from-right duration-300">
      <div className="bg-white border-b border-slate-100 px-4 py-4 flex items-center justify-between sticky top-0">
        <h2 className="text-lg font-bold text-slate-900">Notifications</h2>
        <button onClick={onClose} className="p-2 -mr-2 text-slate-500 hover:bg-slate-50 rounded-full">
          <X size={24} />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {notifications.map(notif => (
          <div 
            key={notif.id} 
            onClick={() => onMarkAsRead(notif.id)}
            className={`p-4 rounded-2xl border cursor-pointer hover:bg-slate-50 transition-colors ${notif.read ? 'bg-white border-slate-100' : 'bg-[#FF9933]/5 border-[#FF9933]/20'}`}
          >
            <div className="flex gap-3">
              <div className={`mt-1 w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                notif.type === 'like' ? 'bg-red-100 text-red-500' :
                notif.type === 'mention' ? 'bg-[#FF9933]/10 text-[#FF9933]' :
                notif.type === 'invite' ? 'bg-[#138808]/10 text-[#138808]' :
                'bg-slate-100 text-slate-500'
              }`}>
                {notif.type === 'like' && <Heart size={14} fill="currentColor" />}
                {notif.type === 'mention' && <AtSign size={14} />}
                {notif.type === 'invite' && <UserPlus size={14} />}
                {notif.type === 'system' && <Bell size={14} />}
              </div>
              <div>
                <h3 className="font-semibold text-sm text-slate-800 leading-tight">{notif.title}</h3>
                <p className="text-sm text-slate-600 mt-1 leading-snug">{notif.message}</p>
                <span className="text-xs text-slate-400 mt-2 block">{notif.time}</span>
              </div>
            </div>
          </div>
        ))}
        {notifications.length === 0 && (
          <div className="text-center py-20 text-slate-400">
            <Bell size={40} className="mx-auto mb-4 opacity-20" />
            <p>No new notifications</p>
          </div>
        )}
      </div>
    </div>
  );
};