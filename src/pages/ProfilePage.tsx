import React from 'react';
import { motion } from 'framer-motion';
import { User, Calendar, Trophy, Target, Flame, Star, Crown, Zap } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useSkills } from '../contexts/SkillContext';

const ProfilePage = () => {
  const { user } = useAuth();
  const { completedSkills, userProgress } = useSkills();

  if (!user) {
    return null;
  }

  const getBadges = () => {
    const skillCount = completedSkills.length;
    const badges = [
      { id: 'beginner', name: 'Beginner', emoji: '🌱', threshold: 1, earned: skillCount >= 1 },
      { id: 'enthusiast', name: 'Enthusiast', emoji: '✨', threshold: 5, earned: skillCount >= 5 },
      { id: 'dedicated', name: 'Dedicated', emoji: '🔥', threshold: 10, earned: skillCount >= 10 },
      { id: 'master', name: 'Master', emoji: '💫', threshold: 15, earned: skillCount >= 15 },
      { id: 'guru', name: 'Guru', emoji: '👑', threshold: 20, earned: skillCount >= 20 },
      { id: 'legend', name: 'Legend', emoji: '⭐', threshold: 25, earned: skillCount >= 25 },
    ];
    return badges;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getTimelineEntries = () => {
    const entries = [];
    
    // Add completed skills
    completedSkills.forEach(skill => {
      entries.push({
        type: 'skill',
        title: `Completed ${skill.name}`,
        emoji: skill.emoji,
        date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        category: skill.category
      });
    });

    // Add journal entries
    userProgress.journalEntries.forEach(entry => {
      entries.push({
        type: 'journal',
        title: 'Journal Entry',
        emoji: '📝',
        date: entry.date,
        content: entry.content.substring(0, 100) + '...'
      });
    });

    return entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  const badges = getBadges();
  const earnedBadges = badges.filter(badge => badge.earned);
  const timelineEntries = getTimelineEntries();

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="gradient-text mb-4 flex items-center justify-center gap-2">
          <User className="h-8 w-8" />
          Your Profile
        </h1>
        <p className="text-lg max-w-2xl mx-auto">
          Track your glow-up journey and celebrate your achievements.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Profile Overview */}
        <motion.div
          className="glow-card p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
              {user.anonymousName.charAt(0)}
            </div>
            <h2 className="text-xl font-bold">{user.anonymousName}</h2>
            <p className="text-gray-600">Member since {formatDate(user.joinDate)}</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-white rounded-lg">
              <div className="flex items-center gap-2">
                <Flame className="h-5 w-5 text-orange-500" />
                <span className="font-medium">Current Streak</span>
              </div>
              <span className="font-bold text-orange-500">{user.streak} days</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-white rounded-lg">
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-green-500" />
                <span className="font-medium">Skills Completed</span>
              </div>
              <span className="font-bold text-green-500">{completedSkills.length}</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-white rounded-lg">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                <span className="font-medium">Total Points</span>
              </div>
              <span className="font-bold text-yellow-500">{user.totalPoints}</span>
            </div>
          </div>
        </motion.div>

        {/* Badges & Achievements */}
        <motion.div
          className="glow-card p-8 lg:col-span-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Trophy className="text-secondary-500 h-6 w-6" />
            Achievements & Badges
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            {badges.map((badge, index) => (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`aspect-square flex flex-col items-center justify-center rounded-lg border-2 p-4 ${
                  badge.earned 
                    ? 'border-primary-500 bg-primary-50' 
                    : 'border-gray-200 bg-gray-50 opacity-50'
                }`}
              >
                <div className="text-4xl mb-2">{badge.emoji}</div>
                <div className="font-bold text-sm text-center">{badge.name}</div>
                <div className="text-xs text-gray-500 text-center">
                  {badge.threshold} skill{badge.threshold > 1 ? 's' : ''}
                </div>
                {badge.earned && (
                  <div className="text-xs text-primary-500 font-medium mt-1">
                    ✓ Earned
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Crown className="h-5 w-5 text-primary-500" />
              <span className="font-semibold">Achievement Progress</span>
            </div>
            <p className="text-sm text-gray-600">
              You've earned {earnedBadges.length} out of {badges.length} badges. 
              {earnedBadges.length < badges.length && (
                <span className="text-primary-500 font-medium">
                  {' '}Complete {badges.find(b => !b.earned)?.threshold! - completedSkills.length} more skills to unlock the next badge!
                </span>
              )}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Glow-Up Journey Timeline */}
      <motion.div
        className="glow-card p-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Calendar className="text-secondary-500 h-6 w-6" />
          Your Glow-Up Journey Timeline
        </h2>

        {timelineEntries.length === 0 ? (
          <div className="text-center py-12">
            <Zap className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 mb-4">Your journey timeline will appear here as you complete skills and add journal entries.</p>
          </div>
        ) : (
          <div className="space-y-6 max-h-96 overflow-y-auto">
            {timelineEntries.map((entry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-4 p-4 bg-white rounded-lg border border-gray-100"
              >
                <div className="text-2xl flex-shrink-0">{entry.emoji}</div>
                <div className="flex-1">
                  <div className="font-medium text-gray-800">{entry.title}</div>
                  {entry.content && (
                    <p className="text-sm text-gray-600 mt-1">{entry.content}</p>
                  )}
                  <div className="text-xs text-gray-500 mt-2">
                    {formatDate(entry.date)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default ProfilePage;