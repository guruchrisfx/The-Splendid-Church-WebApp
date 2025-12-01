import { Sermon, Event, Ministry, Leadership } from './types';

export const CHURCH_NAME = "The Splendid Church";

export const SERMONS: Sermon[] = [
  {
    id: '1',
    title: 'The Fire Within',
    speaker: 'Rev. Dr. James Sterling',
    date: '2023-10-22',
    series: 'Ignite',
    thumbnail: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    description: 'Discovering the passion of the Holy Spirit in our daily lives.'
  },
  {
    id: '2',
    title: 'Unshakable Foundations',
    speaker: 'Pastor Sarah Jenkins',
    date: '2023-10-15',
    series: 'Kingdom Builders',
    thumbnail: 'https://images.unsplash.com/photo-1445633629932-0029acc44e88?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    description: 'Building a life that withstands the storms of modern culture.'
  },
  {
    id: '3',
    title: 'Grace Abounds',
    speaker: 'Rev. Dr. James Sterling',
    date: '2023-10-08',
    series: 'Grace',
    thumbnail: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    description: 'Understanding the infinite depth of God\'s love for us.'
  }
];

export const EVENTS: Event[] = [
  {
    id: '1',
    title: 'Sunday Worship Service',
    date: '2023-10-29',
    time: '10:00 AM',
    location: 'Main Sanctuary',
    category: 'Service',
    image: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    description: 'Join us for a powerful time of worship and the Word.'
  },
  {
    id: '2',
    title: 'Youth Night: Glow',
    date: '2023-11-03',
    time: '7:00 PM',
    location: 'Youth Hall',
    category: 'Youth',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    description: 'High energy worship, games, and a message for teens.'
  },
  {
    id: '3',
    title: 'Community Food Drive',
    date: '2023-11-15',
    time: '9:00 AM',
    location: 'Community Center',
    category: 'Outreach',
    image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    description: 'Serving our neighbors by providing fresh groceries.'
  }
];

export const MINISTRIES: Ministry[] = [
  {
    id: '1',
    name: 'Splendid Kids',
    leader: 'Mary Poppins',
    image: 'https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    description: 'Nurturing the next generation in the love of Christ.'
  },
  {
    id: '2',
    name: 'Worship Arts',
    leader: 'David Psalmist',
    image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    description: 'Leading the congregation in spirit and truth through music and media.'
  },
  {
    id: '3',
    name: 'Global Missions',
    leader: 'Paul Tentmaker',
    image: 'https://images.unsplash.com/photo-1526976668912-1a811878dd37?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    description: 'Taking the gospel to the ends of the earth.'
  }
];

export const LEADERSHIP: Leadership[] = [
  {
    id: '1',
    name: 'Rev. Dr. James Sterling',
    role: 'Senior Pastor',
    bio: 'Leading The Splendid Church with a vision for community transformation for over 15 years.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '2',
    name: 'Pastor Sarah Jenkins',
    role: 'Executive Pastor',
    bio: 'Passionate about discipleship and organizational excellence within the body of Christ.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
  }
];
