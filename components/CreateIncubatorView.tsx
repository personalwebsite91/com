import React, { useState } from 'react';
import { ArrowLeft, Cpu, CreditCard, Users, Check } from 'lucide-react';
import { MOCK_USERS } from '../constants';
import { PersonalIncubator, User } from '../types';

interface CreateIncubatorViewProps {
  onBack: () => void;
  onCreate: (incubator: PersonalIncubator) => void;
}

export const CreateIncubatorView: React.FC<CreateIncubatorViewProps> = ({ onBack, onCreate }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [model, setModel] = useState('Gemini 3 Pro');
  const [selectedFriends, setSelectedFriends] = useState<User[]>([]);

  const handleCreate = () => {
    const newIncubator: PersonalIncubator = {
      id: `inc_${Date.now()}`,
      name,
      description,
      model,
      members: [MOCK_USERS['u1'], ...selectedFriends],
      chatHistory: [
        {
          id: 'sys_1',
          userId: 'ai_bot',
          text: `Incubator initialized using ${model}. Database ready. How can I assist you and your team today?`,
          timestamp: new Date(),
          likes: 0
        }
      ],
      status: 'active'
    };
    onCreate(newIncubator);
  };

  const toggleFriend = (user: User) => {
    if (selectedFriends.find(f => f.id === user.id)) {
      setSelectedFriends(selectedFriends.filter(f => f.id !== user.id));
    } else {
      setSelectedFriends([...selectedFriends, user]);
    }
  };

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col animate-in slide-in-from-bottom duration-300">
      <div className="px-4 py-4 border-b border-slate-100 flex items-center gap-3">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-50">
          <ArrowLeft size={24} className="text-slate-600" />
        </button>
        <h1 className="text-lg font-bold text-slate-900">New Incubator</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-6 max-w-lg mx-auto w-full">
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Incubator Name</label>
              <input 
                type="text" 
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Stealth Startup AI"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#FF9933] focus:ring-2 focus:ring-[#FF9933]/20 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Concept / Goal</label>
              <textarea 
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Briefly describe what you are building..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#FF9933] focus:ring-2 focus:ring-[#FF9933]/20 outline-none transition-all h-24 resize-none"
              />
            </div>
            <button 
              disabled={!name}
              onClick={() => setStep(2)}
              className="w-full bg-[#FF9933] text-white py-3.5 rounded-xl font-semibold hover:bg-[#FF9933]/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-[#FF9933]/20"
            >
              Next: Select AI Model
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in fade-in">
             <div className="space-y-3">
               <label className="block text-sm font-semibold text-slate-700">Choose Intelligence</label>
               {['Gemini 3 Pro', 'Gemini 2.5 Flash', 'Veo Video Gen'].map((m) => (
                 <div 
                   key={m}
                   onClick={() => setModel(m)}
                   className={`p-4 rounded-xl border-2 cursor-pointer flex items-center gap-4 transition-all ${model === m ? 'border-[#FF9933] bg-[#FF9933]/5' : 'border-slate-100 hover:border-slate-200'}`}
                 >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${model === m ? 'bg-[#FF9933] text-white' : 'bg-slate-100 text-slate-500'}`}>
                      <Cpu size={20} />
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-bold ${model === m ? 'text-[#FF9933]' : 'text-slate-800'}`}>{m}</h3>
                      <p className="text-xs text-slate-500">Optimized for reasoning & speed</p>
                    </div>
                    {model === m && <Check size={20} className="text-[#FF9933]" />}
                 </div>
               ))}
             </div>
             <div className="flex gap-3">
               <button onClick={() => setStep(1)} className="flex-1 py-3.5 text-slate-600 font-semibold hover:bg-slate-50 rounded-xl">Back</button>
               <button onClick={() => setStep(3)} className="flex-1 bg-[#138808] text-white py-3.5 rounded-xl font-semibold hover:bg-[#138808]/90 shadow-lg shadow-[#138808]/20">Next</button>
             </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in fade-in">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Add Collaborators</label>
              <div className="grid grid-cols-1 gap-2">
                {Object.values(MOCK_USERS).filter(u => !u.isSelf).map(user => (
                  <div 
                    key={user.id}
                    onClick={() => toggleFriend(user)}
                    className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${selectedFriends.find(f => f.id === user.id) ? 'bg-[#FF9933]/5 border-[#FF9933]/30' : 'border-slate-100'}`}
                  >
                    <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-800">{user.name}</h4>
                    </div>
                    <div className={`w-6 h-6 rounded-full border flex items-center justify-center ${selectedFriends.find(f => f.id === user.id) ? 'bg-[#FF9933] border-[#FF9933] text-white' : 'border-slate-300'}`}>
                      {selectedFriends.find(f => f.id === user.id) && <Check size={14} />}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
               <div className="flex items-center gap-3 mb-2">
                 <CreditCard className="text-slate-600" size={20} />
                 <h3 className="font-bold text-slate-800">Payment Method</h3>
               </div>
               <p className="text-sm text-slate-500 mb-3">Linked: Visa ending in 4242</p>
               <div className="flex justify-between items-center text-sm font-medium border-t border-slate-200 pt-3">
                 <span>Incubator Pro Plan</span>
                 <span>₹999/mo</span>
               </div>
            </div>

            <button 
              onClick={handleCreate}
              className="w-full bg-gradient-to-r from-[#FF9933] to-[#138808] text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <span>Initialize Database</span>
              <Cpu size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};