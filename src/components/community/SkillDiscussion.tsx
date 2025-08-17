import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Users, Send, Heart, Reply } from 'lucide-react';

interface SkillDiscussionProps {
  skillId: string;
  skillName: string;
}

const SkillDiscussion: React.FC<SkillDiscussionProps> = ({ skillId, skillName }) => {
  const [showDiscussion, setShowDiscussion] = useState(false);
  const [newMessage, setNewMessage] = useState('');

  // Mock discussion data
  const mockMessages = [
    {
      id: '1',
      author: 'GlowSeeker',
      message: 'Just started this skill today! Any tips for beginners?',
      timestamp: '2 hours ago',
      likes: 5,
      replies: 2
    },
    {
      id: '2',
      author: 'SkillMaster',
      message: 'The key is consistency! I practiced for just 5 minutes daily and saw amazing results.',
      timestamp: '1 hour ago',
      likes: 12,
      replies: 0
    },
    {
      id: '3',
      author: 'TransformQueen',
      message: 'This skill changed my life! The confidence boost is real 💪',
      timestamp: '45 minutes ago',
      likes: 8,
      replies: 1
    },
    {
      id: '4',
      author: 'GrowthGuru',
      message: 'Pro tip: Practice in front of a mirror first, then gradually move to public spaces.',
      timestamp: '30 minutes ago',
      likes: 15,
      replies: 3
    }
  ];

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // In a real app, this would send to backend
      setNewMessage('');
    }
  };

  return (
    <div className="bg-gray-50 rounded-xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <MessageCircle className="h-5 w-5 text-primary-500" />
          Skill Discussion
        </h3>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-gray-600">
            <Users className="h-5 w-5" />
            <span className="text-sm">24 active members</span>
          </div>
          <button
            onClick={() => setShowDiscussion(!showDiscussion)}
            className="btn-primary py-2 text-sm"
          >
            {showDiscussion ? 'Hide Discussion' : 'Join Discussion'}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showDiscussion && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4"
          >
            {/* Live indicator */}
            <div className="flex items-center gap-2 text-sm text-green-600 mb-4">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Live discussion for "{skillName}"</span>
            </div>

            {/* Messages */}
            <div className="space-y-4 max-h-64 overflow-y-auto">
              {mockMessages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-4 rounded-lg border border-gray-100"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="font-medium text-gray-800">{message.author}</div>
                    <div className="text-xs text-gray-500">{message.timestamp}</div>
                  </div>
                  <p className="text-gray-700 mb-3">{message.message}</p>
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-1 text-gray-500 hover:text-red-500 transition-colors">
                      <Heart className="h-4 w-4" />
                      <span className="text-sm">{message.likes}</span>
                    </button>
                    <button className="flex items-center gap-1 text-gray-500 hover:text-primary-500 transition-colors">
                      <Reply className="h-4 w-4" />
                      <span className="text-sm">{message.replies} replies</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Message input */}
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Share your thoughts or ask a question..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className="btn-primary py-3 flex items-center gap-2"
                >
                  <Send className="h-4 w-4" />
                  Send
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                💡 Tip: Share your progress, ask questions, or offer encouragement to fellow learners!
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SkillDiscussion;