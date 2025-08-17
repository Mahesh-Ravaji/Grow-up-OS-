import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, RefreshCw } from 'lucide-react';
import { useCommunity } from '../../contexts/CommunityContext';
import { useSkills } from '../../contexts/SkillContext';

const GlowWall = () => {
  const { glowWallPosts, addGlowWallPost } = useCommunity();
  const { allSkills } = useSkills();
  const [newPost, setNewPost] = useState('');
  const [showAddPost, setShowAddPost] = useState(false);

  const handleAddPost = () => {
    if (newPost.trim()) {
      addGlowWallPost(newPost);
      setNewPost('');
      setShowAddPost(false);
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const postTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - postTime.getTime()) / (1000 * 60));

    if (diffInMinutes < 1) return 'just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const getSkillName = (skillId?: string) => {
    if (!skillId) return null;
    const skill = allSkills.find(s => s.id === skillId);
    return skill?.name;
  };

  return (
    <div className="glow-card p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          🌍 GlowWall
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => setShowAddPost(true)}
            className="btn-primary py-2 flex items-center gap-2"
          >
            <Plus className="h-5 w-5" />
            Share
          </button>
          <button className="p-2 text-gray-500 hover:text-primary-500 transition-colors">
            <RefreshCw className="h-5 w-5" />
          </button>
        </div>
      </div>

      {showAddPost && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 bg-white p-4 rounded-lg border border-gray-100"
        >
          <textarea
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent mb-3"
            placeholder="Share your glow-up progress or motivation..."
            rows={3}
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <button
              onClick={() => setShowAddPost(false)}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={handleAddPost}
              className="btn-primary py-2"
              disabled={!newPost.trim()}
            >
              Post Anonymously
            </button>
          </div>
        </motion.div>
      )}

      <div className="space-y-4 max-h-96 overflow-y-auto">
        <AnimatePresence>
          {glowWallPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white p-4 rounded-lg border border-gray-100 hover:border-primary-200 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="text-2xl">{post.emoji}</div>
                <div className="flex-1">
                  <p className="text-gray-800 mb-2">{post.content}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span>{formatTimeAgo(post.timestamp)}</span>
                    {post.skillId && getSkillName(post.skillId) && (
                      <>
                        <span>•</span>
                        <span className="text-primary-500 font-medium">
                          {getSkillName(post.skillId)}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default GlowWall;