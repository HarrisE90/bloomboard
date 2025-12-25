import { motion } from 'motion/react';
import { useState } from 'react';

interface PetalPadProps {
  active: boolean;
  onClick: () => void;
  glowColor?: {
    rgb: string;
    hex: string;
  };
  padNumber?: number;
}

const defaultGlowColor = {
  rgb: '232, 213, 183',
  hex: '#E8D5B7',
};

export function PetalPad({ active, onClick, glowColor = defaultGlowColor, padNumber }: PetalPadProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      onClick={onClick}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative w-28 h-28 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#F4C2D3] cursor-pointer"
      style={{
        focusRing: glowColor.hex,
      }}
      whileTap={{ scale: 0.92 }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      {/* Hover Glow Indicator */}
      <motion.div
        className="absolute -inset-4 rounded-full pointer-events-none"
        animate={{
          opacity: isHovered ? 0.5 : 0,
          scale: isHovered ? 1.1 : 1,
        }}
        style={{
          background: `radial-gradient(circle, rgba(${glowColor.rgb}, 0.6), transparent 70%)`,
          filter: 'blur(20px)',
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Outer Glow Layer */}
      <motion.div
        className="absolute -inset-3 rounded-full pointer-events-none"
        animate={{
          opacity: active ? 0.7 : isHovered ? 0.4 : 0.2,
          filter: active ? `blur(16px)` : isHovered ? `blur(12px)` : `blur(8px)`,
        }}
        style={{
          background: `radial-gradient(circle, rgba(${glowColor.rgb}, 1), transparent 70%)`,
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Main Pad Surface - Lavender/Pink Fill */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{
          boxShadow: active
            ? `0 0 25px 6px rgba(${glowColor.rgb}, 0.7), 
               0 8px 16px rgba(0, 0, 0, 0.2),
               inset 0 2px 8px rgba(255, 255, 255, 0.4),
               inset 0 -2px 8px rgba(0, 0, 0, 0.2)`
            : isHovered
            ? `0 0 18px 4px rgba(${glowColor.rgb}, 0.5),
               0 6px 14px rgba(0, 0, 0, 0.18),
               inset 0 2px 6px rgba(255, 255, 255, 0.35),
               inset 0 -2px 8px rgba(0, 0, 0, 0.15)`
            : `0 4px 12px rgba(0, 0, 0, 0.15),
               inset 0 2px 6px rgba(255, 255, 255, 0.3),
               inset 0 -2px 8px rgba(0, 0, 0, 0.15)`,
        }}
        transition={{ duration: 0.3 }}
        style={{
          background: `linear-gradient(145deg, 
            #E8D5E8 0%, 
            #DCC5DC 40%,
            #D4B8D8 70%,
            #C8AAD0 100%)`,
        }}
      />

      {/* Inner Surface Layer for Depth - Lighter Lavender */}
      <div
        className="absolute inset-2 rounded-full"
        style={{
          background: `linear-gradient(135deg, #EDE5F0 0%, #DDD0E5 100%)`,
          boxShadow: `inset 0 4px 12px rgba(0, 0, 0, 0.15),
                      inset 0 -2px 6px rgba(255, 255, 255, 0.4)`,
        }}
      />

      {/* LED Ring with Pulse Animation */}
      <motion.div
        className="absolute inset-1 rounded-full"
        animate={{
          boxShadow: active 
            ? [
                `0 0 25px 8px rgba(${glowColor.rgb}, 1),
                 0 0 45px 12px rgba(${glowColor.rgb}, 0.7),
                 0 0 60px 15px rgba(${glowColor.rgb}, 0.4),
                 inset 0 0 15px rgba(${glowColor.rgb}, 0.8),
                 inset 0 0 25px rgba(255, 255, 255, 0.4)`,
                `0 0 30px 10px rgba(${glowColor.rgb}, 1),
                 0 0 50px 14px rgba(${glowColor.rgb}, 0.8),
                 0 0 70px 18px rgba(${glowColor.rgb}, 0.5),
                 inset 0 0 18px rgba(${glowColor.rgb}, 0.9),
                 inset 0 0 30px rgba(255, 255, 255, 0.5)`,
                `0 0 25px 8px rgba(${glowColor.rgb}, 1),
                 0 0 45px 12px rgba(${glowColor.rgb}, 0.7),
                 0 0 60px 15px rgba(${glowColor.rgb}, 0.4),
                 inset 0 0 15px rgba(${glowColor.rgb}, 0.8),
                 inset 0 0 25px rgba(255, 255, 255, 0.4)`
              ]
            : isHovered
            ? `0 0 16px 5px rgba(${glowColor.rgb}, 0.8),
               0 0 25px 8px rgba(${glowColor.rgb}, 0.6),
               inset 0 0 10px rgba(${glowColor.rgb}, 0.5)`
            : `0 0 12px 4px rgba(${glowColor.rgb}, 0.7),
               0 0 20px 6px rgba(${glowColor.rgb}, 0.5),
               inset 0 0 8px rgba(${glowColor.rgb}, 0.4)`,
        }}
        transition={
          active 
            ? { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.3 }
        }
        style={{
          border: `5px solid ${glowColor.hex}`,
          background: active || isHovered
            ? `radial-gradient(circle, rgba(${glowColor.rgb}, 0.3), transparent 60%)`
            : 'transparent',
        }}
      />

      {/* Embossed Petal Pattern */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {/* Shadow layer for emboss effect */}
        <svg
          width="64"
          height="64"
          viewBox="0 0 64 64"
          fill="none"
          className="absolute opacity-40"
          style={{ filter: 'blur(0.5px)', transform: 'translate(1.5px, 1.5px)' }}
        >
          <g transform="translate(32, 32)">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <ellipse
                key={i}
                cx="0"
                cy="-14"
                rx="6"
                ry="14"
                fill="rgba(0, 0, 0, 0.35)"
                transform={`rotate(${i * 60})`}
              />
            ))}
            <circle cx="0" cy="0" r="6" fill="rgba(0, 0, 0, 0.35)" />
          </g>
        </svg>

        {/* Main petal pattern */}
        <svg
          width="64"
          height="64"
          viewBox="0 0 64 64"
          fill="none"
          className="relative opacity-80"
        >
          <defs>
            <linearGradient id={`petalGradient-${glowColor.hex}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.8)" />
              <stop offset="50%" stopColor="rgba(220, 200, 220, 0.6)" />
              <stop offset="100%" stopColor="rgba(200, 170, 200, 0.5)" />
            </linearGradient>
          </defs>
          <g transform="translate(32, 32)">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <ellipse
                key={i}
                cx="0"
                cy="-14"
                rx="6"
                ry="14"
                fill={`url(#petalGradient-${glowColor.hex})`}
                transform={`rotate(${i * 60})`}
                style={{
                  filter: 'drop-shadow(0 2px 3px rgba(255, 255, 255, 0.6))',
                }}
              />
            ))}
            <circle 
              cx="0" 
              cy="0" 
              r="6" 
              fill={`url(#petalGradient-${glowColor.hex})`}
              style={{
                filter: 'drop-shadow(0 2px 3px rgba(255, 255, 255, 0.6))',
              }}
            />
          </g>
        </svg>
      </div>

      {/* Highlight shine for tactile effect */}
      <div
        className="absolute top-2 left-1/4 w-1/2 h-1/3 rounded-full opacity-40 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.6), transparent)',
        }}
      />

      {/* Active Pulse Ring */}
      {active && (
        <motion.div
          className="absolute inset-0 rounded-full border-3 pointer-events-none"
          style={{ borderColor: glowColor.hex }}
          animate={{
            scale: [1, 1.35, 1],
            opacity: [0.7, 0, 0.7],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      )}

      {/* Hover Tooltip */}
      {padNumber !== undefined && (
        <motion.div
          className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1.5 rounded-lg bg-gray-900 text-white text-xs pointer-events-none"
          initial={{ opacity: 0, y: -5 }}
          animate={{ 
            opacity: isHovered ? 1 : 0,
            y: isHovered ? 0 : -5,
          }}
          transition={{ duration: 0.2 }}
          style={{
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          }}
        >
          Pad {padNumber} {active ? '(Playing)' : '(Click to play)'}
          <div 
            className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"
          />
        </motion.div>
      )}
    </motion.button>
  );
}
