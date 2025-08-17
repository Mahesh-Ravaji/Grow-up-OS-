import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSkills } from '../../contexts/SkillContext';

const WeeklyGlowChallenge = () => {
  const { allSkills } = useSkills();
  
  // Get a featured skill for this week (rotating based on week of year)
  const getWeekOfYear = () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 1);
    const diff = now.getTime() - start.getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24 * 7));
  };

  const weeklySkill = allSkills[getWeekOfYear() % allSkills.length];

  if (!weeklySkill) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glow-card p-8 mb-8 bg-gradient-to-r from-primary-50 via-secondary-50 to-accent-50 border-2 border-primary-200"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Flame className="h-6 w-6 text-orange-500 animate-pulse" />
          <span className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-3 py-1 rounded-full text-sm font-bold">
            THIS WEEK'S GLOW SKILL
          </span>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="text-5xl">{weeklySkill.emoji}</div>
          <div>
            <h3 className="text-2xl font-bold mb-1">{weeklySkill.name}</h3>
            <p className="text-gray-600 mb-2">{weeklySkill.tagline}</p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Calendar className="h-4 w-4" />
              <span>Featured this week</span>
            </div>
          </div>
        </div>

        <div className="flex-1 md:text-right">
          <p className="text-gray-700 mb-4 md:mb-2">
            Join hundreds of others mastering this skill this week!
          </p>
          <Link 
            to={`/skills/${weeklySkill.id}`}
            className="btn-primary inline-flex items-center gap-2"
          >
            Start Challenge
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">🔥 Challenge Progress</span>
          <div className="flex items-center gap-4">
            <span className="text-gray-600">👥 247 participants this week</span>
            <span className="text-green-600 font-medium">✅ 89 completed</span>
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
          <div 
            className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full transition-all duration-1000"
            style={{ width: '36%' }}
          ></div>
        </div>
      </div>
    </motion.div>
  );
};

export default WeeklyGlowChallenge;