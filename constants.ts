import { Community, User, Notification, Message, Announcement, Meeting, Project, PersonalIncubator } from './types';

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Aravind',
  avatar: 'https://picsum.photos/seed/me/200/200',
  isSelf: true,
};

export const MOCK_USERS: Record<string, User> = {
  'u1': CURRENT_USER,
  'u2': { id: 'u2', name: 'Sneha', avatar: 'https://picsum.photos/seed/sneha/200/200' },
  'u3': { id: 'u3', name: 'Rahul', avatar: 'https://picsum.photos/seed/rahul/200/200' },
  'u4': { id: 'u4', name: 'Vikram', avatar: 'https://picsum.photos/seed/vikram/200/200' },
};

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 'n1', title: 'New Event', message: 'Bangalore Techies added "System Design Sunday"', time: '10m ago', type: 'system', read: false },
  { id: 'n2', title: 'Mention', message: 'Sneha mentioned you in "React 19 Deep Dive"', time: '1h ago', type: 'mention', read: false },
  { id: 'n3', title: 'New Follower', message: 'Vikram started following you', time: '2h ago', type: 'invite', read: true },
  { id: 'n4', title: 'Trending', message: 'Mumbai Fintech is trending today', time: '4h ago', type: 'system', read: true },
  { id: 'n5', title: 'Like', message: 'Rahul liked your message: "Stuck in traffic..."', time: '1d ago', type: 'like', read: true },
  { id: 'n6', title: 'Community Alert', message: 'Delhi Startup Club: "Angel Investor Mixer" starting soon', time: '1d ago', type: 'system', read: true },
];

export const MOCK_INCUBATORS: PersonalIncubator[] = [
  {
    id: 'inc1',
    name: 'Stealth AI Startup',
    description: 'Building a RAG pipeline for legal docs',
    model: 'Gemini 3 Pro',
    status: 'active',
    members: [MOCK_USERS['u1'], MOCK_USERS['u2']],
    chatHistory: [
      { id: 'm1', userId: 'ai_bot', text: 'Database initialized. Ready to process legal documents.', timestamp: new Date(Date.now() - 100000), likes: 0 },
      { id: 'm2', userId: 'u1', text: 'Thanks. Can we structure the schema for case files?', timestamp: new Date(Date.now() - 90000), likes: 0 },
    ]
  }
];

// High fidelity manually created communities
const CORE_COMMUNITIES: Community[] = [
  {
    id: 'c1',
    name: 'Bangalore Techies',
    tagline: 'Code, Coffee, Traffic',
    banner: 'https://picsum.photos/seed/bangalore/800/400',
    membersCount: '12.5k',
    location: 'Bangalore, KA',
    description: 'The heartbeat of India\'s Silicon Valley. Discuss React, AI, and the best masala dosa spots in Indiranagar.',
    announcements: [
      { id: 'a1', title: 'GenAI Hackathon 2024', content: 'Join us at HSR Layout for a 24-hour hackathon this weekend!', date: '2h ago', author: 'Admin', priority: 'high' },
      { id: 'a2', title: 'New Coworking Partner', content: 'We have partnered with WeWork Galaxy. 20% off for members.', date: '1d ago', author: 'Community Lead', priority: 'normal' },
    ],
    meetings: [
      { id: 'm1', title: 'System Design Sunday', time: 'Sun, 10:00 AM', participants: 45, type: 'Offline', location: 'Koramangala' },
      { id: 'm2', title: 'React 19 Deep Dive', time: 'Wed, 8:00 PM', participants: 120, type: 'Online' },
    ],
    projects: [
      { id: 'p1', name: 'TrafficAI', description: 'Solving Silk Board traffic using RL.', stage: 'MVP', members: 4 },
      { id: 'p2', name: 'ChaiPot', description: 'Decentralized tea delivery network.', stage: 'Ideation', members: 2 },
    ],
    chatHistory: [
      { id: 'msg1', userId: 'u2', text: 'Anyone going to the blr_meetup today?', timestamp: new Date(Date.now() - 1000 * 60 * 60), likes: 2 },
      { id: 'msg2', userId: 'u3', text: 'Stuck in traffic at ORR, might be late 😅', timestamp: new Date(Date.now() - 1000 * 60 * 30), likes: 5 },
    ]
  },
  {
    id: 'c2',
    name: 'Delhi Startup Club',
    tagline: 'Hustle & Heart',
    banner: 'https://picsum.photos/seed/delhi/800/400',
    membersCount: '8.2k',
    location: 'New Delhi, DL',
    description: 'Connecting founders, VCs, and dreamers in the capital. From Connaught Place to Cyber City.',
    announcements: [
      { id: 'a3', title: 'Angel Investor Mixer', content: 'Exclusive event for Series A founders.', date: '5h ago', author: 'Rohan (VC)', priority: 'high' },
    ],
    meetings: [
      { id: 'm3', title: 'Pitch Deck Review', time: 'Sat, 4:00 PM', participants: 15, type: 'Offline', location: 'Cyber Hub' },
    ],
    projects: [
      { id: 'p3', name: 'AgroTech India', description: 'Drone surveillance for wheat crops.', stage: 'Funded', members: 12, fundingGoal: '₹5Cr' },
    ],
    chatHistory: [
      { id: 'msg3', userId: 'u4', text: 'Looking for a co-founder with backend exp. DM me!', timestamp: new Date(Date.now() - 1000 * 60 * 120), likes: 1 },
    ]
  },
  {
    id: 'c3',
    name: 'Mumbai Fintech',
    tagline: 'Money never sleeps',
    banner: 'https://picsum.photos/seed/mumbai/800/400',
    membersCount: '15k',
    location: 'Mumbai, MH',
    description: 'The financial capital\'s premier community for Fintech, Blockchain, and Banking innovation.',
    announcements: [],
    meetings: [],
    projects: [],
    chatHistory: []
  },
  {
    id: 'c4',
    name: 'Kerala Devs',
    tagline: 'Code in God\'s Own Country',
    banner: 'https://picsum.photos/seed/kerala/800/400',
    membersCount: '5.4k',
    location: 'Kochi, KL',
    description: 'A vibrant community of developers from Kochi, Trivandrum, and Calicut.',
    announcements: [],
    meetings: [],
    projects: [],
    chatHistory: []
  },
  {
    id: 'c5',
    name: 'Hyd AI Labs',
    tagline: 'Building the Future',
    banner: 'https://picsum.photos/seed/hyd/800/400',
    membersCount: '3.1k',
    location: 'Hyderabad, TS',
    description: 'Research and development focus group for Artificial Intelligence and ML.',
    announcements: [],
    meetings: [],
    projects: [],
    chatHistory: []
  },
  {
    id: 'c6',
    name: 'Pune Creative',
    tagline: 'Design & Culture',
    banner: 'https://picsum.photos/seed/pune/800/400',
    membersCount: '6.7k',
    location: 'Pune, MH',
    description: 'For designers, artists, and UI/UX professionals in the Oxford of the East.',
    announcements: [],
    meetings: [],
    projects: [],
    chatHistory: []
  }
];

// Generator logic for mass communities
const CITIES = [
  'Bangalore', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad', 
  'Pune', 'Kolkata', 'Jaipur', 'Ahmedabad', 'Chandigarh', 
  'Indore', 'Kochi', 'Goa', 'Lucknow', 'Bhopal'
];

const NICHES = [
  { name: 'Foodies', suffix: 'Food Club', tags: ['Street Food', 'Baking', 'Recipes', 'Reviews'] },
  { name: 'Photography', suffix: 'Shutterbugs', tags: ['Street', 'Portrait', 'Landscape', 'Editing'] },
  { name: 'Fitness', suffix: 'Fit Squad', tags: ['Yoga', 'Gym', 'Marathon', 'Diet'] },
  { name: 'Investors', suffix: 'Finance Circle', tags: ['Stocks', 'Crypto', 'SIP', 'Tax'] },
  { name: 'Gamers', suffix: 'Esports Arena', tags: ['PC', 'Console', 'Mobile', 'Tournaments'] },
  { name: 'Musicians', suffix: 'Jam Pad', tags: ['Guitar', 'Vocals', 'Production', 'Live'] },
  { name: 'Bikers', suffix: 'Riders', tags: ['Road Trips', 'Maintenance', 'Gear', 'Meetups'] },
  { name: 'Bookworms', suffix: 'Readers Club', tags: ['Fiction', 'Non-Fiction', 'Exchange', 'Coffee'] },
  { name: 'Artists', suffix: 'Collective', tags: ['Digital', 'Canvas', 'Sketching', 'Exhibitions'] },
  { name: 'Students', suffix: 'Campus Connect', tags: ['Study', 'Exams', 'Internships', 'Events'] },
];

// Helper functions for random data generation
const getRandomItem = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const getRandomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

const generateChatHistory = (count: number): Message[] => {
  const messages: Message[] = [];
  const texts = [
    "Hey everyone! 👋 excited to be here",
    "Is anyone going to the event this weekend?",
    "Just shared a new resource in the files tab.",
    "Can someone help me with a quick question?",
    "Great session yesterday!",
    "Welcome to the new members!",
    "Does anyone have recommendations for good spots nearby?",
    "Working on a cool new project, DM if interested.",
    "Good morning folks! ☀️",
    "This community is awesome 🚀",
    "Has anyone tried the new tool discussed last week?",
    "Meeting starts in 10 mins!"
  ];
  
  for (let i = 0; i < count; i++) {
    messages.push({
      id: `gen_msg_${Math.random()}`,
      userId: getRandomItem(['u2', 'u3', 'u4']),
      text: getRandomItem(texts),
      timestamp: new Date(Date.now() - getRandomInt(1, 48) * 60 * 60 * 1000),
      likes: getRandomInt(0, 15)
    });
  }
  return messages.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
};

const generateAnnouncements = (): Announcement[] => {
  if (Math.random() > 0.7) return [];
  return [{
    id: `gen_ann_${Math.random()}`,
    title: getRandomItem(['Community Guidelines', 'Upcoming Maintenance', 'New Partnership', 'Welcome to the Club!']),
    content: 'We have some exciting updates coming next week. Please check the events tab for more details on our upcoming meetup.',
    date: `${getRandomInt(1, 5)}d ago`,
    author: 'Admin',
    priority: Math.random() > 0.8 ? 'high' : 'normal'
  }];
};

const generateMeetings = (): Meeting[] => {
  if (Math.random() > 0.6) return [];
  const type = Math.random() > 0.5 ? 'Online' : 'Offline';
  return [{
    id: `gen_meet_${Math.random()}`,
    title: getRandomItem(['Weekly Catchup', 'Networking Night', 'Workshop: Basics', 'Q&A Session', 'Monthly Mixer']),
    time: `${getRandomItem(['Mon', 'Wed', 'Fri', 'Sat'])}, ${getRandomInt(10, 19)}:00`,
    participants: getRandomInt(10, 200),
    type: type,
    location: type === 'Offline' ? getRandomItem(['City Center', 'Tech Park', 'Cafe Coffee Day', 'WeWork']) : undefined
  }];
};

const generateProjects = (): Project[] => {
  if (Math.random() > 0.6) return [];
  return [{
    id: `gen_proj_${Math.random()}`,
    name: getRandomItem(['Project Alpha', 'EcoSolve', 'CommunityApp', 'NextGen AI', 'UrbanFarm']),
    description: 'Looking for collaborators to build the future of this domain.',
    stage: getRandomItem(['Ideation', 'MVP', 'Growth']),
    members: getRandomInt(1, 10),
    fundingGoal: Math.random() > 0.7 ? `₹${getRandomInt(1, 50)}L` : undefined
  }];
};

const generateCommunities = (): Community[] => {
  const generated: Community[] = [];
  let idCounter = 100;

  // Generate 100+ communities by combining cities and niches
  CITIES.forEach((city) => {
    // Pick 5-8 random niches per city to ensure variety but not every niche in every city
    const shuffledNiches = [...NICHES].sort(() => 0.5 - Math.random()).slice(0, 8);
    
    shuffledNiches.forEach((niche) => {
      idCounter++;
      const members = (Math.random() * 20 + 0.5).toFixed(1); // 0.5k to 20.5k
      
      generated.push({
        id: `gen_${idCounter}`,
        name: `${city} ${niche.name}`,
        tagline: `${niche.suffix} of ${city}`,
        banner: `https://picsum.photos/seed/${city}${niche.name}${idCounter}/800/400`,
        membersCount: `${members}k`,
        location: `${city}, India`,
        description: `The go-to community for ${niche.name.toLowerCase()} in ${city}. Join us to share your passion for ${niche.tags.join(', ')}.`,
        announcements: generateAnnouncements(),
        meetings: generateMeetings(),
        projects: generateProjects(),
        chatHistory: generateChatHistory(getRandomInt(3, 8))
      });
    });
  });

  return generated;
};

export const MOCK_COMMUNITIES: Community[] = [
  ...CORE_COMMUNITIES,
  ...generateCommunities()
];

// Add metadata to existing communities to simulate "Joined" status
export const MY_JOINED_COMMUNITIES = [
  { 
    ...CORE_COMMUNITIES[0], 
    role: 'Pro Member', 
    plan: 'Premium', 
    planColor: 'bg-[#FF9933]', 
    textColor: 'text-white',
    nextBilling: '24 Aug 2025' 
  },
  { 
    ...CORE_COMMUNITIES[1], 
    role: 'Member', 
    plan: 'Free', 
    planColor: 'bg-slate-100', 
    textColor: 'text-slate-600',
    nextBilling: 'Lifetime' 
  },
  { 
    ...CORE_COMMUNITIES[5], 
    role: 'Moderator', 
    plan: 'Elite', 
    planColor: 'bg-[#138808]', 
    textColor: 'text-white',
    nextBilling: '01 Sep 2025' 
  }
];
