
export interface User {
  id: string;
  name: string;
  avatar: string;
  isSelf?: boolean;
}

export interface Message {
  id: string;
  userId: string;
  text: string;
  timestamp: Date;
  likes: number;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  priority: 'high' | 'normal';
}

export interface Meeting {
  id: string;
  title: string;
  time: string;
  participants: number;
  type: 'Online' | 'Offline';
  location?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  stage: 'Ideation' | 'MVP' | 'Growth' | 'Funded';
  members: number;
  fundingGoal?: string;
}

export interface Community {
  id: string;
  name: string;
  tagline: string;
  banner: string;
  membersCount: string;
  location: string;
  description: string;
  announcements: Announcement[];
  meetings: Meeting[];
  projects: Project[];
  chatHistory: Message[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'like' | 'mention' | 'invite' | 'system';
  read: boolean;
}

export interface PersonalIncubator {
  id: string;
  name: string;
  description: string;
  model: string;
  members: User[];
  chatHistory: Message[];
  status: 'active' | 'archived';
}
