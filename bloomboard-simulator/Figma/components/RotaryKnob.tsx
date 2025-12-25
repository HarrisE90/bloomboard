import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';

interface RotaryKnobProps {
  value: number; // 0-100
  onChange: (value: number) => void;
  color?: string;
  label?: string;
}

export function RotaryKnob({ value, onChange, color = '#E8D5B7', label }: RotaryKnobProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const startYRef = useRef(0);
  const startValueRef = useRef(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startYRef.current = e.clientY;
    startValueRef.current = value;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    startYRef.current = e.touches[0].clientY;
    startValueRef.current = value;
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMove = (clientY: number) => {
      const deltaY = startYRef.current - clientY;
      const newValue = Math.max(0, Math.min(100, startValueRef.current + deltaY * 0.5));
      onChange(newValue);
    };

    const handleMouseMove = (e: MouseEvent) => handleMove(e.clientY);
    const handleTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientY);
    
    const handleEnd = () => setIsDragging(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleEnd);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchend', handleEnd);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleEnd);
    };
  }, [isDragging, onChange]);

  const rotation = (value / 100) * 270 - 135; // -135 to 135 degrees

  return (
    <div className="relative group">
      {/* Hover Glow */}
      <motion.div
        className="absolute -inset-2 rounded-full pointer-events-none"
        animate={{
          opacity: isHovered ? 0.4 : 0,
          scale: isHovered ? 1.15 : 1,
        }}
        style={{
          background: 'radial-gradient(circle, rgba(232, 213, 183, 0.5), transparent 70%)',
          filter: 'blur(12px)',
        }}
        transition={{ duration: 0.3 }}
      />

      <motion.div
        className="w-14 h-14 rounded-full cursor-grab active:cursor-grabbing relative"
        style={{
          background: `
            radial-gradient(circle at 30% 30%, #F0E6D2, #E8D5B7 40%, #C9B59A 100%)
          `,
          boxShadow: isDragging
            ? `0 2px 6px rgba(0,0,0,0.35), 
               0 1px 3px rgba(0,0,0,0.25),
               inset 0 2px 4px rgba(255,255,255,0.5),
               inset 0 -2px 4px rgba(150,130,110,0.4)`
            : isHovered
            ? `0 8px 20px rgba(0,0,0,0.25),
               0 3px 8px rgba(0,0,0,0.18),
               0 0 0 2px rgba(232, 213, 183, 0.3),
               inset 0 2px 4px rgba(255,255,255,0.5),
               inset 0 -2px 4px rgba(150,130,110,0.4)`
            : `0 6px 16px rgba(0,0,0,0.2),
               0 2px 4px rgba(0,0,0,0.15),
               inset 0 2px 4px rgba(255,255,255,0.5),
               inset 0 -2px 4px rgba(150,130,110,0.4)`,
          backgroundImage: `
            repeating-linear-gradient(
              90deg,
              transparent,
              transparent 1px,
              rgba(200, 180, 150, 0.1) 1px,
              rgba(200, 180, 150, 0.1) 2px
            ),
            repeating-linear-gradient(
              0deg,
              transparent,
              transparent 1px,
              rgba(200, 180, 150, 0.1) 1px,
              rgba(200, 180, 150, 0.1) 2px
            ),
            linear-gradient(145deg, rgba(255,255,255,0.3), transparent 50%)
          `,
        }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
      >
        {/* Brushed metal circular texture */}
        <div className="absolute inset-0 rounded-full overflow-hidden opacity-30 pointer-events-none">
          {[...Array(48)].map((_, i) => (
            <div
              key={i}
              className="absolute w-px h-full"
              style={{
                left: '50%',
                background: 'linear-gradient(to bottom, transparent 30%, rgba(140,120,100,0.3) 50%, transparent 70%)',
                transformOrigin: 'center',
                transform: `rotate(${(i * 360) / 48}deg)`,
              }}
            />
          ))}
        </div>

        {/* Outer metallic ring */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            border: '2px solid rgba(200, 180, 150, 0.4)',
            boxShadow: 'inset 0 0 8px rgba(255,255,255,0.3)',
          }}
        />

        {/* Indicator line */}
        <motion.div
          className="absolute top-2 left-1/2 w-1 h-5 rounded-full"
          style={{
            transformOrigin: `center ${28 - 8}px`,
            x: '-50%',
            background: 'linear-gradient(to bottom, #3a3a3a, #5a5a5a)',
            boxShadow: '0 1px 3px rgba(0,0,0,0.4)',
          }}
          animate={{ rotate: rotation }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />

        {/* Center cap */}
        <div
          className="absolute top-1/2 left-1/2 w-4 h-4 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{ 
            background: 'radial-gradient(circle at 30% 30%, #6a6a6a, #3a3a3a)',
            boxShadow: '0 2px 4px rgba(0,0,0,0.3), inset 0 1px 2px rgba(255,255,255,0.2)',
          }}
        />
      </motion.div>

      {/* Hover Tooltip with Value */}
      {label && (
        <motion.div
          className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1.5 rounded-lg bg-gray-900 text-white text-xs pointer-events-none"
          initial={{ opacity: 0, y: 5 }}
          animate={{ 
            opacity: isHovered || isDragging ? 1 : 0,
            y: isHovered || isDragging ? 0 : 5,
          }}
          transition={{ duration: 0.2 }}
          style={{
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          }}
        >
          {label}: {Math.round(value)}%
          <div 
            className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"
          />
        </motion.div>
      )}
    </div>
  );
}
