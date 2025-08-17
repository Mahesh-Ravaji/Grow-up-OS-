import React, { createContext, useContext, useState, useEffect } from 'react';
import { GlowWallPost, LeaderboardEntry, SkillComment, CalendarSkill } from '../types/community';
import { useAuth } from './AuthContext';

interface CommunityContextType {
  glowWallPosts: GlowWallPost[];
  leaderboard: LeaderboardEntry[];
  skillComments: SkillComment[];
  calendarSkills: CalendarSkill[];
  addGlowWallPost: (content: string, skillId?: string) => void;
  addSkillComment: (skillId: string, content: string, author?: string) => void;
  clapComment: (commentId: string) => void;
  addCalendarSkill: (skillId: string, weekStart: string) => void;
  removeCalendarSkill: (skillId: string, weekStart: string) => void;
  getCommentsForSkill: (skillId: string) => SkillComment[];
  getSkillClaps: (skillId: string) => number;
}

const CommunityContext = createContext<CommunityContextType | undefined>(undefined);

// Mock data with enhanced leaderboard
const mockGlowWallPosts: GlowWallPost[] = [
  {
    id: '1',
    content: 'Just completed Power Posing! Feeling so much more confident 💪',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    skillId: 'power-posing',
    emoji: '✨'
  },
  {
    id: '2',
    content: 'Day 3 of my signature scent journey - found the perfect fragrance family!',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    skillId: 'signature-scent',
    emoji: '🌟'
  },
  {
    id: '3',
    content: 'Active listening is a game changer! Had the best conversation today',
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    skillId: 'active-listening',
    emoji: '🚀'
  },
  {
    id: '4',
    content: 'Time blocking helped me finish everything on my list today!',
    timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    skillId: 'time-blocking',
    emoji: '💫'
  },
  {
    id: '5',
    content: 'Finally mastered the art of photo composition - my Instagram is glowing!',
    timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
    skillId: 'photo-composition',
    emoji: '📸'
  }
];

const mockLeaderboard: LeaderboardEntry[] = [
  { id: '1', username: 'GlowMaster', streak: 28, completedSkills: 15, emoji: '👑' },
  { id: '2', username: 'SkillSeeker', streak: 21, completedSkills: 12, emoji: '🌟' },
  { id: '3', username: 'TransformQueen', streak: 19, completedSkills: 11, emoji: '✨' },
  { id: '4', username: 'GrowthGuru', streak: 16, completedSkills: 10, emoji: '🚀' },
  { id: '5', username: 'VibeChaser', streak: 14, completedSkills: 9, emoji: '💫' },
  { id: '6', username: 'LevelUpLegend', streak: 12, completedSkills: 8, emoji: '🔥' },
  { id: '7', username: 'GlowGetter', streak: 10, completedSkills: 7, emoji: '⭐' },
  { id: '8', username: 'SkillBuilder', streak: 8, completedSkills: 6, emoji: '💎' },
  { id: '9', username: 'ProgressPro', streak: 7, completedSkills: 5, emoji: '🌈' },
  { id: '10', username: 'GlowUpHero', streak: 5, completedSkills: 4, emoji: '🎯' }
];

export const CommunityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [glowWallPosts, setGlowWallPosts] = useState<GlowWallPost[]>(mockGlowWallPosts);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(mockLeaderboard);
  const [skillComments, setSkillComments] = useState<SkillComment[]>([]);
  const [calendarSkills, setCalendarSkills] = useState<CalendarSkill[]>([]);
  const { user } = useAuth();

  // Load data from localStorage
  useEffect(() => {
    const savedComments = localStorage.getItem('glowUpComments');
    const savedCalendar = localStorage.getItem('glowUpCalendar');
    const savedPosts = localStorage.getItem('glowUpPosts');

    if (savedComments) {
      setSkillComments(JSON.parse(savedComments));
    }
    if (savedCalendar) {
      setCalendarSkills(JSON.parse(savedCalendar));
    }
    if (savedPosts) {
      setGlowWallPosts(JSON.parse(savedPosts));
    }
  }, []);

  // Update leaderboard when user data changes
  useEffect(() => {
    if (user) {
      setLeaderboard(prev => {
        const existingUserIndex = prev.findIndex(entry => entry.username === user.anonymousName);
        const userEntry: LeaderboardEntry = {
          id: user.id,
          username: user.anonymousName,
          streak: user.streak,
          completedSkills: user.totalPoints / 10, // Assuming 10 points per skill
          emoji: '🌟'
        };

        if (existingUserIndex >= 0) {
          const updated = [...prev];
          updated[existingUserIndex] = userEntry;
          return updated.sort((a, b) => b.streak - a.streak);
        } else {
          return [...prev, userEntry].sort((a, b) => b.streak - a.streak);
        }
      });
    }
  }, [user]);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem('glowUpComments', JSON.stringify(skillComments));
  }, [skillComments]);

  useEffect(() => {
    localStorage.setItem('glowUpCalendar', JSON.stringify(calendarSkills));
  }, [calendarSkills]);

  useEffect(() => {
    localStorage.setItem('glowUpPosts', JSON.stringify(glowWallPosts));
  }, [glowWallPosts]);

  const addGlowWallPost = (content: string, skillId?: string) => {
    const emojis = ['✨', '🌟', '🚀', '💫', '🔥', '⭐', '💎', '🌈'];
    const newPost: GlowWallPost = {
      id: Date.now().toString(),
      content,
      timestamp: new Date().toISOString(),
      skillId,
      emoji: emojis[Math.floor(Math.random() * emojis.length)]
    };
    setGlowWallPosts(prev => [newPost, ...prev.slice(0, 14)]);
  };

  const addSkillComment = (skillId: string, content: string, author?: string) => {
    const newComment: SkillComment = {
      id: Date.now().toString(),
      skillId,
      content,
      author: author || user?.anonymousName,
      timestamp: new Date().toISOString(),
      claps: 0
    };
    setSkillComments(prev => [newComment, ...prev]);
  };

  const clapComment = (commentId: string) => {
    setSkillComments(prev =>
      prev.map(comment =>
        comment.id === commentId
          ? { ...comment, claps: comment.claps + 1 }
          : comment
      )
    );
  };

  const addCalendarSkill = (skillId: string, weekStart: string) => {
    const newCalendarSkill: CalendarSkill = {
      skillId,
      weekStart,
      status: 'planned'
    };
    setCalendarSkills(prev => [
      ...prev.filter(cs => cs.weekStart !== weekStart),
      newCalendarSkill
    ]);
  };

  const removeCalendarSkill = (skillId: string, weekStart: string) => {
    setCalendarSkills(prev =>
      prev.filter(cs => !(cs.skillId === skillId && cs.weekStart === weekStart))
    );
  };

  const getCommentsForSkill = (skillId: string) => {
    return skillComments.filter(comment => comment.skillId === skillId);
  };

  const getSkillClaps = (skillId: string) => {
    return skillComments
      .filter(comment => comment.skillId === skillId)
      .reduce((total, comment) => total + comment.claps, 0);
  };

  return (
    <CommunityContext.Provider
      value={{
        glowWallPosts,
        leaderboard,
        skillComments,
        calendarSkills,
        addGlowWallPost,
        addSkillComment,
        clapComment,
        addCalendarSkill,
        removeCalendarSkill,
        getCommentsForSkill,
        getSkillClaps,
      }}
    >
      {children}
    </CommunityContext.Provider>
  );
};

export const useCommunity = () => {
  const context = useContext(CommunityContext);
  if (context === undefined) {
    throw new Error('useCommunity must be used within a CommunityProvider');
  }
  return context;
};