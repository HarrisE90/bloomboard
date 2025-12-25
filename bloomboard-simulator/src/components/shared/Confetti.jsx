import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

// Confetti particle component
function ConfettiParticle({ delay, color }) {
  const randomX = Math.random() * 100;
  const randomRotation = Math.random() * 360;
  const randomDuration = 2 + Math.random() * 2;
  const randomSize = 6 + Math.random() * 6;
  
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: `${randomX}%`,
        top: '-5%',
        width: `${randomSize}px`,
        height: `${randomSize}px`,
        background: color,
        borderRadius: Math.random() > 0.5 ? '50%' : '2px',
      }}
      initial={{ 
        y: -20, 
        x: 0, 
        rotate: 0, 
        opacity: 1,
        scale: 0,
      }}
      animate={{ 
        y: window.innerHeight + 50,
        x: (Math.random() - 0.5) * 200,
        rotate: randomRotation + (Math.random() > 0.5 ? 360 : -360) * 2,
        opacity: [1, 1, 0],
        scale: [0, 1, 1, 0.5],
      }}
      transition={{ 
        duration: randomDuration,
        delay,
        ease: [0.22, 0.61, 0.36, 1],
      }}
    />
  );
}

// Main Confetti component
export function Confetti({ isActive, onComplete }) {
  const [particles, setParticles] = useState([]);
  
  const colors = [
    '#FFB6C1', // Pink
    '#FFE4CC', // Cream
    '#E8D5B7', // Gold
    '#D4BCDB', // Lavender
    '#B3E5D5', // Mint
    '#F4C2D3', // Blush
    '#FFDAB9', // Peach
  ];

  useEffect(() => {
    if (isActive) {
      const newParticles = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 0.5,
      }));
      setParticles(newParticles);
      
      // Clear after animation completes
      const timeout = setTimeout(() => {
        setParticles([]);
        onComplete?.();
      }, 4000);
      
      return () => clearTimeout(timeout);
    }
  }, [isActive]);

  return (
    <AnimatePresence>
      {particles.length > 0 && (
        <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
          {particles.map((particle) => (
            <ConfettiParticle 
              key={particle.id} 
              delay={particle.delay} 
              color={particle.color} 
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}

// Sparkle particles around active elements
export function SparkleParticles({ isActive, color = '#FFB6C1', count = 8 }) {
  if (!isActive) return null;
  
  return (
    <div className="absolute inset-0 pointer-events-none overflow-visible">
      {Array.from({ length: count }).map((_, i) => {
        const angle = (i / count) * Math.PI * 2;
        const distance = 40 + Math.random() * 20;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        
        return (
          <motion.div
            key={i}
            className="absolute left-1/2 top-1/2 rounded-full"
            style={{
              width: '4px',
              height: '4px',
              background: color,
              boxShadow: `0 0 8px ${color}`,
            }}
            initial={{ 
              x: 0, 
              y: 0, 
              opacity: 0, 
              scale: 0 
            }}
            animate={{ 
              x: [0, x, x * 1.2],
              y: [0, y, y * 1.2],
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.1,
              ease: 'easeOut',
            }}
          />
        );
      })}
    </div>
  );
}

// Bloom glow effect for mode transitions
export function BloomGlow({ isActive, color = '#F4C2D3' }) {
  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          className="fixed inset-0 pointer-events-none z-[90]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at center, ${color}30, transparent 70%)`,
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

