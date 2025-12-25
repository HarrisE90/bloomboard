import { motion } from 'framer-motion';
import { useState } from 'react';
import { BookOpen, Disc } from 'lucide-react';

export function ModeButton({ deviceMode, onClick }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState([]);

  const isJournalMode = deviceMode === 'journal';
  const Icon = isJournalMode ? Disc : BookOpen;
  const label = isJournalMode ? 'DJ MODE' : 'JOURNAL';

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((prev) => [...prev, { id, x, y }]);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 600);
    onClick?.();
  };

  return (
    <motion.button
      className="rounded-full flex items-center justify-center group relative cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2"
      style={{
        width: '56px',
        height: '56px',
        minWidth: '44px',
        minHeight: '44px',
        background: isHovered 
          ? 'linear-gradient(145deg, #FFE0E8, #FFD0DC, #FFC0D0, #FFB0C4)'
          : 'linear-gradient(145deg, #FFFAF5, #F5EBE0, #EFE5D8, #E8DDD0)',
        boxShadow: isPressed 
          ? `0 1px 2px rgba(0,0,0,0.2),
             inset 0 3px 6px rgba(170,160,150,0.35)`
          : isHovered
          ? `0 6px 16px rgba(244,114,182,0.3),
             0 4px 8px rgba(0,0,0,0.15),
             0 0 0 2px rgba(244,194,211,0.5),
             inset 0 3px 4px rgba(255,255,255,0.95),
             inset 0 -3px 4px rgba(244,194,211,0.45)`
          : `0 5px 12px rgba(0,0,0,0.2),
             0 3px 6px rgba(0,0,0,0.15),
             inset 0 3px 4px rgba(255,255,255,0.95),
             inset 0 -3px 4px rgba(170,160,150,0.45)`,
        transform: isPressed ? 'translateY(3px)' : 'translateY(0)',
        transition: 'background 0.3s ease, box-shadow 0.2s ease, transform 0.1s ease',
      }}
      onClick={handleClick}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => { setIsPressed(false); setIsHovered(false); }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileTap={{ scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      aria-label={`Switch to ${label}`}
      role="button"
      tabIndex={0}
    >
      {/* Pulse glow effect on hover */}
      <motion.div
        className="absolute -inset-2 rounded-full pointer-events-none"
        animate={{
          opacity: isHovered ? [0.4, 0.6, 0.4] : 0,
          scale: isHovered ? [1, 1.1, 1] : 1,
        }}
        transition={{ duration: 1.5, repeat: isHovered ? Infinity : 0, ease: 'easeInOut' }}
        style={{
          background: 'radial-gradient(circle, rgba(244, 194, 211, 0.8), transparent 70%)',
          filter: 'blur(12px)',
        }}
      />

      <motion.div
        animate={{
          color: isPressed ? '#9F1239' : isHovered ? '#DB2777' : '#7B6E64',
          scale: isPressed ? 0.9 : 1,
        }}
        transition={{ duration: 0.1, ease: 'easeOut' }}
      >
        <Icon className="w-7 h-7" strokeWidth={2} />
      </motion.div>
      
      {/* Ripple effects */}
      {ripples.map((ripple) => (
        <motion.div
          key={ripple.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: 8,
            height: 8,
            background: 'rgba(244, 194, 211, 0.6)',
            transform: 'translate(-50%, -50%)',
          }}
          initial={{ scale: 0, opacity: 0.8 }}
          animate={{ scale: 8, opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      ))}
      
      {/* Enhanced Tooltip */}
      <motion.div 
        className="absolute right-full mr-3 px-3 py-1.5 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap pointer-events-none z-50"
        initial={{ opacity: 0, x: 5 }}
        animate={{
          opacity: isHovered ? 1 : 0,
          x: isHovered ? 0 : 5,
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        style={{ 
          fontSize: '11px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
        }}
      >
        Switch to {label}
        <div 
          className="absolute left-full top-1/2 -translate-y-1/2 -ml-1 w-2 h-2 bg-gray-900 rotate-45"
        />
      </motion.div>
    </motion.button>
  );
}

