export interface LeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  avatar: string;
  papersSolved: number;
  avgScore: number;
  streak: number;
}
export const LEADERBOARD_DATA: LeaderboardEntry[] = [];