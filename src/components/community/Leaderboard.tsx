import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Flame, Target } from 'lucide-react';
import { useCommunity } from '../../contexts/CommunityContext';

const Leaderboard = () => {
  const { leaderboard } = useCommunity();

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Trophy className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Trophy className="h-5 w-5 text-amber-600" />;
      default:
        return <span className="text-gray-500 font-bold">#{rank}</span>;
    }
  };

  return (
    <div className="glow-card p-8">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        🔥 Glow-Up Streak Leaderboard
      </h2>

      <div className="space-y-3">
        {leaderboard.map((entry, index) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`flex items-center gap-4 p-4 rounded-lg transition-colors ${
              index < 3 
                ? 'bg-gradient-to-r from-primary-50 to-secondary-50 border border-primary-200' 
                : 'bg-white border border-gray-100'
            }`}
          >
            <div className="flex items-center justify-center w-8">
              {getRankIcon(index + 1)}
            </div>
            
            <div className="text-2xl">{entry.emoji}</div>
            
            <div className="flex-1">
              <div className="font-semibold text-gray-800">{entry.username}</div>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <Flame className="h-4 w-4 text-orange-500" />
                  {entry.streak} day streak
                </span>
                <span className="flex items-center gap-1">
                  <Target className="h-4 w-4 text-green-500" />
                  {entry.completedSkills} skills
                </span>
              </div>
            </div>
            
            {index < 3 && (
              <div className="text-right">
                <div className="text-xs text-gray-500 uppercase tracking-wide">
                  {index === 0 ? 'Champion' : index === 1 ? 'Runner-up' : 'Third Place'}
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          Keep your streak alive to climb the leaderboard! 🚀
        </p>
      </div>
    </div>
  );
};

export default Leaderboard;