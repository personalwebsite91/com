import React, { useState, useMemo } from 'react';
import { MOCK_COMMUNITIES, MOCK_NOTIFICATIONS, MOCK_INCUBATORS, MY_JOINED_COMMUNITIES } from './constants';
import { CommunityCard } from './components/CommunityCard';
import { DetailView } from './components/DetailView';
import { NotificationView } from './components/NotificationView';
import { CreateIncubatorView } from './components/CreateIncubatorView';
import { IncubatorListView } from './components/IncubatorListView';
import { IncubatorDetailView } from './components/IncubatorDetailView';
import { MyCommunitiesView } from './components/MyCommunitiesView';
import { Community, PersonalIncubator } from './types';
import { Bell, Search, Plus, Database, LayoutGrid } from 'lucide-react';

type ViewState = 'HOME' | 'COMMUNITY' | 'INCUBATOR_LIST' | 'INCUBATOR_CREATE' | 'INCUBATOR_DETAIL' | 'MY_COMMUNITIES';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [selectedCommunity, setSelectedCommunity] = useState<Community | null>(null);
  const [selectedIncubator, setSelectedIncubator] = useState<PersonalIncubator | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [myIncubators, setMyIncubators] = useState<PersonalIncubator[]>(MOCK_INCUBATORS);

  // Filter communities based on search query
  const filteredCommunities = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return MOCK_COMMUNITIES;
    return MOCK_COMMUNITIES.filter(c => 
      c.name.toLowerCase().includes(query) || 
      c.location.toLowerCase().includes(query) ||
      c.tagline.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleCommunitySelect = (community: Community) => {
    setSelectedCommunity(community);
    setCurrentView('COMMUNITY');
  };

  const handleBackToHome = () => {
    setSelectedCommunity(null);
    setSelectedIncubator(null);
    setCurrentView('HOME');
  };

  const handleCreateIncubator = (newIncubator: PersonalIncubator) => {
    setMyIncubators(prev => [newIncubator, ...prev]);
    setSelectedIncubator(newIncubator);
    setCurrentView('INCUBATOR_DETAIL');
  };

  const handleSelectIncubator = (incubator: PersonalIncubator) => {
    setSelectedIncubator(incubator);
    setCurrentView('INCUBATOR_DETAIL');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans max-w-screen-2xl mx-auto pb-20">
      {/* Top Bar (Only visible on Home) */}
      {currentView === 'HOME' && (
        <header className="sticky top-0 z-10 bg-slate-50/80 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-slate-100">
          <div className="flex items-center cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
             <h1 className="font-bold text-2xl tracking-tight">
               <span className="text-[#FF9933]">Shakti</span><span className="text-[#138808]">Community</span>
             </h1>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setCurrentView('INCUBATOR_LIST')}
              className="p-2 text-slate-500 hover:bg-[#138808]/10 hover:text-[#138808] rounded-full transition-colors"
              title="Databases"
            >
              <Database size={22} />
            </button>
            <button 
              onClick={() => setCurrentView('INCUBATOR_CREATE')}
              className="p-2 text-slate-500 hover:bg-[#FF9933]/10 hover:text-[#FF9933] rounded-full transition-colors"
              title="New Incubator"
            >
              <Plus size={22} />
            </button>
            <button 
              onClick={() => setShowNotifications(true)}
              className="p-2 text-slate-500 hover:bg-[#FF9933]/10 hover:text-[#FF9933] rounded-full transition-colors relative"
            >
               <Bell size={22} />
               {unreadCount > 0 && (
                 <span className="absolute top-2 right-2.5 w-2.5 h-2.5 bg-[#FF9933] rounded-full border border-white animate-pulse"></span>
               )}
            </button>
          </div>
        </header>
      )}

      {/* Main Content Area */}
      <main>
        {currentView === 'HOME' && (
          <>
             {/* Search Bar */}
            <div className="px-4 py-4 pt-6">
               <div className="relative group">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#FF9933] transition-colors" size={18} />
                 <input 
                   type="text" 
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   placeholder="Find your tribe (e.g. 'Yoga', 'Delhi')..." 
                   className="w-full bg-white pl-10 pr-4 py-3 rounded-2xl shadow-sm border border-slate-100 focus:outline-none focus:ring-2 focus:ring-[#FF9933]/20 focus:border-[#FF9933] transition-all text-sm placeholder:text-slate-400"
                 />
                 {searchQuery && (
                   <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 hover:text-slate-600"
                   >
                     Clear
                   </button>
                 )}
               </div>
            </div>

            <div className="px-4 pb-10">
              <div className="flex items-center justify-between mb-4 mt-2">
                <h2 className="font-bold text-slate-800">
                  {searchQuery ? `Results for "${searchQuery}"` : 'Popular Communities'}
                </h2>
                {!searchQuery && <button className="text-xs font-semibold text-[#138808] hover:text-[#138808]/80">See All</button>}
              </div>
              
              {filteredCommunities.length === 0 && (
                <div className="text-center py-20">
                  <p className="text-slate-400 mb-2">No communities found matching "{searchQuery}"</p>
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="text-[#FF9933] font-semibold text-sm hover:underline"
                  >
                    Clear search
                  </button>
                </div>
              )}

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredCommunities.map(community => (
                  <CommunityCard 
                    key={community.id} 
                    community={community} 
                    onClick={handleCommunitySelect} 
                  />
                ))}
              </div>
            </div>
          </>
        )}

        {currentView === 'COMMUNITY' && selectedCommunity && (
          <DetailView 
            community={selectedCommunity} 
            onBack={handleBackToHome} 
          />
        )}

        {currentView === 'INCUBATOR_CREATE' && (
          <CreateIncubatorView 
            onBack={handleBackToHome} 
            onCreate={handleCreateIncubator} 
          />
        )}

        {currentView === 'INCUBATOR_LIST' && (
          <IncubatorListView 
            incubators={myIncubators} 
            onClose={handleBackToHome} 
            onSelect={handleSelectIncubator} 
            onCreateNew={() => setCurrentView('INCUBATOR_CREATE')} 
          />
        )}

        {currentView === 'INCUBATOR_DETAIL' && selectedIncubator && (
           <IncubatorDetailView 
             incubator={selectedIncubator} 
             onBack={() => setCurrentView('INCUBATOR_LIST')} 
           />
        )}

        {currentView === 'MY_COMMUNITIES' && (
          <MyCommunitiesView 
            communities={MY_JOINED_COMMUNITIES}
            onClose={handleBackToHome}
            onSelect={handleCommunitySelect}
          />
        )}
      </main>
      
      {/* Floating Action Button for My Communities (Visible only on Home) */}
      {currentView === 'HOME' && (
        <button
          onClick={() => setCurrentView('MY_COMMUNITIES')}
          className="fixed bottom-6 right-6 z-40 bg-white text-black p-4 rounded-full shadow-xl border border-slate-200 hover:scale-110 active:scale-95 transition-all duration-200 hover:shadow-2xl flex items-center justify-center"
        >
          <LayoutGrid size={24} strokeWidth={2} />
        </button>
      )}
      
      {/* Notifications Overlay */}
      {showNotifications && (
        <NotificationView 
          notifications={notifications} 
          onClose={() => setShowNotifications(false)}
          onMarkAsRead={handleMarkAsRead}
        />
      )}
    </div>
  );
};

export default App;