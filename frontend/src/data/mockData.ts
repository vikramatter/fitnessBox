export interface Day {
  id: number;
  day: number;
  isCompleted: boolean;
  isLocked: boolean;
}

export interface Post {
  id: string;
  author: string;
  avatar: string;
  timestamp: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  isPinned?: boolean;
}

export const days: Day[] = [
  { id: 1, day: 1, isCompleted: true, isLocked: false },
  { id: 2, day: 2, isCompleted: false, isLocked: true },
  { id: 3, day: 3, isCompleted: false, isLocked: true },
  { id: 4, day: 4, isCompleted: false, isLocked: true },
  { id: 5, day: 5, isCompleted: false, isLocked: true },
  { id: 6, day: 6, isCompleted: false, isLocked: true },
  { id: 7, day: 7, isCompleted: false, isLocked: true },
  { id: 8, day: 8, isCompleted: false, isLocked: true },
  { id: 9, day: 9, isCompleted: false, isLocked: true },
];

export const posts: Post[] = [
  {
    id: '1',
    author: 'Ashraf Idrishi',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    timestamp: '1s',
    content: "Today's challenge workout completed—feeling stronger already",
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
    likes: 18,
    comments: 10,
  },
  {
    id: '2',
    author: 'Russell Brunson',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    timestamp: '3 hrs ago',
    content: 'This 9-day fitness challenge is designed to help you build consistency, boost energy, and feel stronger—one day at a time. Each day comes with a simple, achievable fitness task that fits easily into your routine, no matter your current fitness level.',
    likes: 42,
    comments: 23,
    isPinned: true,
  },
];

export const participants = [
  { id: 1, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
  { id: 2, avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop' },
  { id: 3, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
];
