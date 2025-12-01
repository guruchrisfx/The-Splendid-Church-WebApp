export interface Sermon {
  id: string;
  title: string;
  speaker: string;
  date: string;
  series: string;
  thumbnail: string;
  videoUrl?: string;
  audioUrl?: string;
  description: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: 'Service' | 'Youth' | 'Outreach' | 'Fellowship';
  image: string;
  description: string;
}

export interface Ministry {
  id: string;
  name: string;
  leader: string;
  image: string;
  description: string;
  schedule?: string;
}

export interface Leadership {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export type PageView = 'home' | 'about' | 'ministries' | 'sermons' | 'events' | 'give' | 'contact' | 'admin' | 'login';
