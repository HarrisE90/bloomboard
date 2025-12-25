import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, X } from 'lucide-react';
import { MiniWaveform } from '../shared/MiniWaveform';

// Prompt shown after saving a DJ mix
export function SaveMixPrompt({ 
  isOpen, 
  mixData, 
  onCreateBloom, 
  onSkip, 
  onClose 
}) {
  if (!mixData) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="absolute inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div 
            className="absolute inset-0 bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={onClose}
          />
          
          {/* Modal */}
          <motion.div
            className="relative bg-white rounded-2xl p-5 mx-4 max-w-sm w-full overflow-hidden"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            style={{ boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}
          >
            {/* Close button */}
            <button
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
              onClick={onClose}
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>

            {/* Icon */}
            <div className="flex justify-center mb-4">
              <motion.div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ 
                  background: 'linear-gradient(135deg, #FFB6C1 0%, #DDA0DD 100%)',
                  boxShadow: '0 8px 24px rgba(255,182,193,0.4)',
                }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.1 }}
              >
                <span className="text-3xl">🌸🎵</span>
              </motion.div>
            </div>

            {/* Title */}
            <h2 className="text-[18px] font-bold text-center text-[#2D2D2D] mb-2">
              Capture this creative moment?
            </h2>
            
            <p className="text-[13px] text-center text-[#666] mb-4">
              Document what inspired your mix in your journal.
            </p>

            {/* Mix Preview */}
            <div className="bg-gray-50 rounded-xl p-3 mb-5">
              <div className="flex items-center gap-3">
                <MiniWaveform 
                  width={60} 
                  height={28} 
                  color="#FFB6C1"
                  barCount={10}
                />
                <div className="flex-1">
                  <p className="text-[14px] font-medium text-[#2D2D2D]">
                    {mixData.name || 'Untitled Mix'}
                  </p>
                  <p className="text-[11px] text-[#999]">
                    {mixData.duration || '3:42'} • Just now
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2">
              <motion.button
                className="w-full py-3 rounded-xl flex items-center justify-center gap-2 text-[14px] font-semibold text-white"
                style={{
                  background: 'linear-gradient(135deg, #FFB6C1 0%, #F4C2D3 100%)',
                  boxShadow: '0 4px 12px rgba(255,182,193,0.4)',
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onCreateBloom(mixData)}
              >
                <BookOpen className="w-4 h-4" />
                <span>Create Bloom</span>
              </motion.button>

              <motion.button
                className="w-full py-3 rounded-xl text-[14px] font-medium text-[#666] bg-gray-100"
                whileHover={{ backgroundColor: '#eaeaea' }}
                whileTap={{ scale: 0.98 }}
                onClick={onSkip}
              >
                Skip for now
              </motion.button>
            </div>

            {/* Hint */}
            <p className="text-[10px] text-center text-[#999] mt-3">
              You can always link a bloom later from Journal mode
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

