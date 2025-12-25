import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { Check, Music, Zap, Volume2, AlertCircle } from 'lucide-react';

export function Toast({ message, icon: Icon, isVisible, onClose, duration = 2000 }) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose, duration]);

  const iconMap = {
    success: Check,
    music: Music,
    effect: Zap,
    volume: Volume2,
    info: AlertCircle,
  };

  const DisplayIcon = Icon || iconMap.success;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.95 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="bg-white/98 backdrop-blur-md rounded-xl shadow-lg px-4 py-2.5 flex items-center gap-2.5 border border-gray-200/50">
            <div className="w-7 h-7 rounded-full bg-[#F4C2D3]/20 flex items-center justify-center flex-shrink-0">
              <DisplayIcon className="w-4 h-4 text-[#F4C2D3]" strokeWidth={2.5} />
            </div>
            <span className="text-xs font-semibold text-gray-800">{message}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

