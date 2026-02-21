export interface LeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  avatar: string;
  papersSolved: number;
  avgScore: number;
  streak: number;
}
export const LEADERBOARD_DATA: LeaderboardEntry[] = [
  {
    id: 'l1',
    rank: 1,
    name: 'Kwame Asante',
    avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&h=100&fit=crop',
    papersSolved: 154,
    avgScore: 94.5,
    streak: 12
  },
  {
    id: 'l2',
    rank: 2,
    name: 'Abena Mensah',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    papersSolved: 142,
    avgScore: 91.2,
    streak: 8
  },
  {
    id: 'l3',
    rank: 3,
    name: 'Kofi Boakye',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    papersSolved: 138,
    avgScore: 89.8,
    streak: 15
  },
  {
    id: 'l4',
    rank: 4,
    name: 'Esi Osei',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    papersSolved: 125,
    avgScore: 88.4,
    streak: 5
  },
  {
    id: 'l5',
    rank: 5,
    name: 'Yaw Appiah',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop',
    papersSolved: 118,
    avgScore: 87.1,
    streak: 3
  },
  {
    id: 'l6',
    rank: 6,
    name: 'Ama Serwaa',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop',
    papersSolved: 110,
    avgScore: 86.5,
    streak: 10
  },
  {
    id: 'l7',
    rank: 7,
    name: 'Tetteh Quarshie',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
    papersSolved: 98,
    avgScore: 84.2,
    streak: 2
  },
  {
    id: 'l8',
    rank: 8,
    name: 'Efua Sutherland',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    papersSolved: 92,
    avgScore: 82.9,
    streak: 6
  },
  {
    id: 'l9',
    rank: 9,
    name: 'Nana Konadu',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
    papersSolved: 88,
    avgScore: 81.5,
    streak: 4
  },
  {
    id: 'l10',
    rank: 10,
    name: 'Jojo Abotchie',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    papersSolved: 85,
    avgScore: 80.1,
    streak: 1
  }
];