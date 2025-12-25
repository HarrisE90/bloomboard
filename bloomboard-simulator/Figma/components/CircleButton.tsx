import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';
import { useState } from 'react';

interface CircleButtonProps {
  icon: LucideIcon;
  label: string;
}

export function CircleButton({ icon: Icon, label }: CircleButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      className="rounded-full flex items-center justify-center group relative cursor-pointer"
      style={{
        width: '44px',
        height: '44px',
        background: 'linear-gradient(145deg, #FAF6F2, #F0E6DC)',
        boxShadow: `
          0 4px 8px rgba(0,0,0,0.15),
          0 2px 4px rgba(0,0,0,0.1),
          inset 0 1px 2px rgba(255,255,255,0.8),
          inset 0 -1px 2px rgba(180,170,160,0.3)
        `,
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ 
        scale: 1.08,
        boxShadow: `
          0 6px 14px rgba(0,0,0,0.22),
          0 3px 7px rgba(0,0,0,0.16),
          0 0 0 2px rgba(232, 213, 183, 0.25),
          inset 0 1px 2px rgba(255,255,255,0.9),
          inset 0 -1px 2px rgba(180,170,160,0.4)
        `,
      }}
      whileTap={{ 
        scale: 0.95,
        boxShadow: `
          0 2px 4px rgba(0,0,0,0.2),
          inset 0 2px 4px rgba(180,170,160,0.4),
          inset 0 1px 2px rgba(255,255,255,0.6)
        `,
      }}
      transition={{ duration: 0.2 }}
      aria-label={label}
    >
      {/* Hover Glow */}
      <motion.div
        className="absolute -inset-1.5 rounded-full pointer-events-none"
        animate={{
          opacity: isHovered ? 0.3 : 0,
        }}
        style={{
          background: 'radial-gradient(circle, rgba(232, 213, 183, 0.6), transparent 70%)',
          filter: 'blur(8px)',
        }}
        transition={{ duration: 0.3 }}
      />

      <motion.div
        animate={{
          color: isHovered ? '#7A6D63' : '#9B8E84',
        }}
        transition={{ duration: 0.2 }}
      >
        <Icon className="w-5 h-5" strokeWidth={1.5} />
      </motion.div>
      
      {/* Enhanced Tooltip */}
      <motion.div 
        className="absolute right-full mr-3 px-3 py-1.5 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap pointer-events-none"
        initial={{ opacity: 0, x: 5 }}
        animate={{
          opacity: isHovered ? 1 : 0,
          x: isHovered ? 0 : 5,
        }}
        transition={{ duration: 0.2 }}
        style={{ 
          fontSize: '11px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
        }}
      >
        {label}
        <div 
          className="absolute left-full top-1/2 -translate-y-1/2 -ml-1 w-2 h-2 bg-gray-900 rotate-45"
        />
      </motion.div>
    </motion.button>
  );
}
