export interface GlowWallPost {
  id: string;
  content: string;
  timestamp: string;
  skillId?: string;
  emoji: string;
}

export interface LeaderboardEntry {
  id: string;
  username: string;
  streak: number;
  completedSkills: number;
  emoji: string;
}

export interface SkillComment {
  id: string;
  skillId: string;
  content: string;
  author?: string;
  timestamp: string;
  claps: number;
}

export interface CalendarSkill {
  skillId: string;
  weekStart: string;
  status: 'planned' | 'active' | 'completed';
}