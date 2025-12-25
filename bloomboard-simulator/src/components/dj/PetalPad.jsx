import { motion } from 'framer-motion';
import { useState } from 'react';

const defaultGlowColor = {
  rgb: '232, 213, 183',
  hex: '#E8D5B7',
};

export function PetalPad({ active, onClick, glowColor = defaultGlowColor, padNumber, isCenter = false }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  
  // Center pad: 140px, others: 120px
  const padSize = isCenter ? 140 : 120;

  const handlePress = () => {
    setIsPressed(true);
    onClick();
    setTimeout(() => setIsPressed(false), 150);
  };

  return (
    <motion.button
      onClick={handlePress}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#F4C2D3] cursor-pointer"
      style={{
        width: `${padSize}px`,
        height: `${padSize}px`,
        focusRing: glowColor.hex,
      }}
      whileTap={{ scale: 0.88, y: 2 }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      {/* Hover Glow Indicator - 25% larger */}
      <motion.div
        className="absolute -inset-5 rounded-full pointer-events-none"
        animate={{
          opacity: isHovered ? 0.6 : 0,
          scale: isHovered ? 1.15 : 1,
        }}
        style={{
          background: `radial-gradient(circle, rgba(${glowColor.rgb}, 0.7), transparent 70%)`,
          filter: 'blur(24px)',
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Outer Glow Layer - Increased by 25%, stronger blur */}
      <motion.div
        className="absolute -inset-5 rounded-full pointer-events-none"
        animate={{
          opacity: active ? 0.85 : isHovered ? 0.6 : 0.3,
          filter: active ? `blur(24px)` : isHovered ? `blur(18px)` : `blur(12px)`,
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
          boxShadow: isPressed 
            ? `0 0 40px 15px rgba(${glowColor.rgb}, 1),
               0 0 60px 20px rgba(${glowColor.rgb}, 0.9),
               0 0 90px 25px rgba(${glowColor.rgb}, 0.6),
               inset 0 0 25px rgba(${glowColor.rgb}, 1),
               inset 0 0 40px rgba(255, 255, 255, 0.7)`
            : active 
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
          isPressed
            ? { duration: 0.1 }
            : active 
            ? { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.3 }
        }
        style={{
          border: `6px solid ${glowColor.hex}`,
          background: active || isHovered || isPressed
            ? `radial-gradient(circle, rgba(${glowColor.rgb}, ${isPressed ? 0.5 : 0.3}), transparent 60%)`
            : 'transparent',
        }}
      />

      {/* NeoPixel LED Dots - 16 individual LEDs */}
      <div className="absolute inset-0 rounded-full pointer-events-none">
        {[...Array(16)].map((_, i) => {
          const angle = (i * 360) / 16;
          const radian = (angle * Math.PI) / 180;
          const radius = (padSize / 2) - 10; // Dynamic radius based on pad size
          const x = Math.cos(radian) * radius;
          const y = Math.sin(radian) * radius;
          
          return (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: '8px',
                height: '8px',
                left: '50%',
                top: '50%',
                transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                background: active || isHovered || isPressed
                  ? `radial-gradient(circle, ${glowColor.hex}, rgba(${glowColor.rgb}, 0.7))`
                  : `radial-gradient(circle, rgba(${glowColor.rgb}, 0.4), rgba(${glowColor.rgb}, 0.15))`,
                boxShadow: active 
                  ? `0 0 10px 3px rgba(${glowColor.rgb}, 1), 0 0 16px 4px rgba(${glowColor.rgb}, 0.7)`
                  : isHovered || isPressed
                  ? `0 0 8px 2px rgba(${glowColor.rgb}, 0.85)`
                  : `0 0 4px 1px rgba(${glowColor.rgb}, 0.5)`,
              }}
              animate={
                active
                  ? {
                      opacity: [0.8, 1, 0.8],
                      scale: [1, 1.2, 1],
                    }
                  : { opacity: isHovered || isPressed ? 0.9 : 0.6 }
              }
              transition={
                active
                  ? { 
                      duration: 1.5, 
                      repeat: Infinity, 
                      ease: 'easeInOut',
                      delay: i * 0.05, // Stagger effect
                    }
                  : { duration: 0.3 }
              }
            />
          );
        })}
      </div>

      {/* Embossed Petal Pattern - More Pronounced */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {/* Shadow layer for emboss effect - deeper */}
        <svg
          width="70"
          height="70"
          viewBox="0 0 70 70"
          fill="none"
          className="absolute opacity-55"
          style={{ filter: 'blur(0.8px)', transform: 'translate(2px, 2px)' }}
        >
          <g transform="translate(35, 35)">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <ellipse
                key={i}
                cx="0"
                cy="-15"
                rx="7"
                ry="16"
                fill="rgba(0, 0, 0, 0.45)"
                transform={`rotate(${i * 60})`}
              />
            ))}
            <circle cx="0" cy="0" r="7" fill="rgba(0, 0, 0, 0.45)" />
          </g>
        </svg>

        {/* Main petal pattern - larger and more visible */}
        <svg
          width="70"
          height="70"
          viewBox="0 0 70 70"
          fill="none"
          className="relative opacity-90"
        >
          <defs>
            <linearGradient id={`petalGradient-${glowColor.hex}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.9)" />
              <stop offset="40%" stopColor="rgba(230, 210, 230, 0.75)" />
              <stop offset="100%" stopColor="rgba(210, 180, 210, 0.6)" />
            </linearGradient>
          </defs>
          <g transform="translate(35, 35)">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <ellipse
                key={i}
                cx="0"
                cy="-15"
                rx="7"
                ry="16"
                fill={`url(#petalGradient-${glowColor.hex})`}
                transform={`rotate(${i * 60})`}
                style={{
                  filter: 'drop-shadow(0 3px 4px rgba(255, 255, 255, 0.7)) drop-shadow(0 -1px 2px rgba(180, 160, 180, 0.5))',
                }}
              />
            ))}
            <circle 
              cx="0" 
              cy="0" 
              r="7" 
              fill={`url(#petalGradient-${glowColor.hex})`}
              style={{
                filter: 'drop-shadow(0 3px 4px rgba(255, 255, 255, 0.7)) drop-shadow(0 -1px 2px rgba(180, 160, 180, 0.5))',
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
