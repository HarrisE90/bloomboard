import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen, ArrowRight } from 'lucide-react';

// Mood emoji mapping
const moodEmojis = {
  peaceful: '😌',
  joyful: '😊',
  neutral: '😐',
  melancholy: '😔',
  frustrated: '😤',
};

// Overlay for viewing linked bloom from DJ mode
export function LinkedBloomOverlay({ 
  isOpen, 
  bloom, 
  onClose, 
  onViewFull, 
  onSwitchToJournal 
}) {
  if (!bloom) return null;

  const formattedDate = new Date(bloom.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="absolute inset-0 z-50 flex items-end justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div 
            className="absolute inset-0 bg-black/40"
            onClick={onClose}
          />
          
          {/* Card */}
          <motion.div
            className="relative bg-white rounded-t-3xl w-full max-h-[70%] overflow-hidden"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            style={{ boxShadow: '0 -10px 40px rgba(0,0,0,0.15)' }}
          >
            {/* Handle */}
            <div className="flex justify-center py-3">
              <div className="w-10 h-1 rounded-full bg-gray-300" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-5 pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-pink-500" />
                <span className="text-[14px] font-semibold text-[#2D2D2D]">Linked Bloom</span>
              </div>
              <button
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                onClick={onClose}
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            {/* Content */}
            <div className="p-5">
              {/* Date and Mood */}
              <div className="flex items-center gap-3 mb-3">
                <span className="text-[12px] text-[#999]">{formattedDate}</span>
                {bloom.moods?.length > 0 && (
                  <div className="flex gap-1">
                    {bloom.moods.slice(0, 2).map((mood) => (
                      <span key={mood} className="text-lg">{moodEmojis[mood]}</span>
                    ))}
                  </div>
                )}
              </div>

              {/* Bloom Preview */}
              <div className="relative mb-4">
                <p 
                  className="text-[15px] text-[#2D2D2D] leading-relaxed"
                  style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 4,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {bloom.content}
                </p>
                {bloom.content.length > 200 && (
                  <div 
                    className="absolute bottom-0 left-0 right-0 h-6 pointer-events-none"
                    style={{ background: 'linear-gradient(transparent, white)' }}
                  />
                )}
              </div>

              {/* Tags */}
              {bloom.tags?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {bloom.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-pink-50 text-pink-500"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3 mt-4">
                <motion.button
                  className="flex-1 py-3 rounded-xl flex items-center justify-center gap-2 text-[13px] font-semibold text-white"
                  style={{
                    background: 'linear-gradient(135deg, #FFB6C1 0%, #F4C2D3 100%)',
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onViewFull}
                >
                  Read Full Bloom
                </motion.button>

                <motion.button
                  className="flex-1 py-3 rounded-xl flex items-center justify-center gap-2 text-[13px] font-medium text-[#666] bg-gray-100"
                  whileHover={{ backgroundColor: '#eaeaea' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onSwitchToJournal}
                >
                  <span>Journal Mode</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Link indicator badge for track cards
export function LinkedBloomIndicator({ hasLinkedBloom, onClick }) {
  if (!hasLinkedBloom) return null;

  return (
    <motion.button
      className="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center z-10"
      style={{
        background: 'linear-gradient(135deg, #FFB6C1 0%, #DDA0DD 100%)',
        boxShadow: '0 2px 8px rgba(255,182,193,0.5)',
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
    >
      <span className="text-[8px]">📓</span>
    </motion.button>
  );
}

