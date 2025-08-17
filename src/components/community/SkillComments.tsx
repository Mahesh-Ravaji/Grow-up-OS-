import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Heart, Send } from 'lucide-react';
import { useCommunity } from '../../contexts/CommunityContext';

interface SkillCommentsProps {
  skillId: string;
}

const SkillComments: React.FC<SkillCommentsProps> = ({ skillId }) => {
  const { getCommentsForSkill, getSkillClaps, addSkillComment, clapComment } = useCommunity();
  const [newComment, setNewComment] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [showCommentForm, setShowCommentForm] = useState(false);

  const comments = getCommentsForSkill(skillId);
  const totalClaps = getSkillClaps(skillId);

  const handleAddComment = () => {
    if (newComment.trim()) {
      addSkillComment(skillId, newComment, authorName || undefined);
      setNewComment('');
      setAuthorName('');
      setShowCommentForm(false);
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const commentTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - commentTime.getTime()) / (1000 * 60));

    if (diffInMinutes < 1) return 'just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="bg-gray-50 rounded-xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <MessageCircle className="h-5 w-5 text-primary-500" />
          Community Comments
        </h3>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-gray-600">
            <Heart className="h-5 w-5 text-red-500" />
            <span>{totalClaps} claps</span>
          </div>
          <button
            onClick={() => setShowCommentForm(true)}
            className="btn-primary py-2 text-sm"
          >
            Add Comment
          </button>
        </div>
      </div>

      {showCommentForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 bg-white p-4 rounded-lg border border-gray-200"
        >
          <input
            type="text"
            placeholder="Your name (optional)"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent mb-3"
          />
          <textarea
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent mb-3"
            placeholder="Share your thoughts, tips, or encouragement..."
            rows={3}
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <button
              onClick={() => setShowCommentForm(false)}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={handleAddComment}
              className="btn-primary py-2 flex items-center gap-2"
              disabled={!newComment.trim()}
            >
              <Send className="h-4 w-4" />
              Post Comment
            </button>
          </div>
        </motion.div>
      )}

      {comments.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500 mb-4">No comments yet. Be the first to share your thoughts!</p>
          <button
            onClick={() => setShowCommentForm(true)}
            className="text-primary-500 font-medium hover:underline"
          >
            Add the first comment
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence>
            {comments.map((comment, index) => (
              <motion.div
                key={comment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white p-4 rounded-lg border border-gray-100"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="font-medium text-gray-800">
                    {comment.author || 'Anonymous'}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => clapComment(comment.id)}
                      className="flex items-center gap-1 text-gray-500 hover:text-red-500 transition-colors"
                    >
                      <Heart className="h-4 w-4" />
                      <span className="text-sm">{comment.claps}</span>
                    </button>
                  </div>
                </div>
                <p className="text-gray-700 mb-2">{comment.content}</p>
                <div className="text-sm text-gray-500">
                  {formatTimeAgo(comment.timestamp)}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default SkillComments;