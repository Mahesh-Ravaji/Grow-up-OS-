import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Share2, Copy, MessageCircle, Check } from 'lucide-react';

interface PartnerModeProps {
  skillId: string;
  skillName: string;
}

const PartnerMode: React.FC<PartnerModeProps> = ({ skillId, skillName }) => {
  const [showModal, setShowModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const inviteLink = `${window.location.origin}/skills/${skillId}?partner=invite`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const handleWhatsAppShare = () => {
    const message = `Hey! Want to learn "${skillName}" together? Join me on Glow-Up OS: ${inviteLink}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="btn-secondary flex items-center gap-2"
      >
        <Users className="h-5 w-5" />
        Partner Mode
      </button>

      {showModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-8 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center mb-6">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-2xl font-bold mb-2">Partner Mode</h3>
              <p className="text-gray-600">
                Invite a friend to learn "{skillName}" together and track your progress!
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Share Link:
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inviteLink}
                    readOnly
                    className="flex-1 p-2 border border-gray-300 rounded-lg bg-white text-sm"
                  />
                  <button
                    onClick={handleCopyLink}
                    className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                      copied 
                        ? 'bg-green-500 text-white' 
                        : 'bg-primary-500 text-white hover:bg-primary-600'
                    }`}
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>

              <button
                onClick={handleWhatsAppShare}
                className="w-full bg-green-500 text-white py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-green-600 transition-colors"
              >
                <MessageCircle className="h-5 w-5" />
                Share on WhatsApp
              </button>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">Partner Benefits:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Track progress together</li>
                  <li>• Motivate each other daily</li>
                  <li>• Share tips and experiences</li>
                  <li>• Complete challenges as a team</li>
                </ul>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default PartnerMode;