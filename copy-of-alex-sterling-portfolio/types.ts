export interface Project {
  id: string;
  title: string;
  problem: string;
  tech: string[];
  outcome: string;
  image: string;
  githubLink?: string;
  liveLink?: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}