import React from 'react';
import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import GlowWall from '../components/community/GlowWall';
import Leaderboard from '../components/community/Leaderboard';

const CommunityPage = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="gradient-text mb-4 flex items-center justify-center gap-2">
          <Users className="h-8 w-8" />
          Community
        </h1>
        <p className="text-lg max-w-2xl mx-auto">
          Connect with fellow glow-up enthusiasts, share your progress, and get inspired by others on their transformation journey.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <GlowWall />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Leaderboard />
        </motion.div>
      </div>
    </div>
  );
};

export default CommunityPage;