import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

export function RotaryKnob({ value, onChange, color = '#E8D5B7', label }) {
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showValue, setShowValue] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const startYRef = useRef(0);
  const startValueRef = useRef(0);
  const valueTimeoutRef = useRef(null);
  const knobRef = useRef(null);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    startYRef.current = e.clientY;
    startValueRef.current = value;
  };

  const handleTouchStart = (e) => {
    setIsDragging(true);
    startYRef.current = e.touches[0].clientY;
    startValueRef.current = value;
  };

  // Keyboard controls for accessibility
  const handleKeyDown = useCallback((e) => {
    let newValue = value;
    const step = e.shiftKey ? 10 : 1;
    
    switch(e.key) {
      case 'ArrowUp':
      case 'ArrowRight':
        e.preventDefault();
        newValue = Math.min(100, value + step);
        break;
      case 'ArrowDown':
      case 'ArrowLeft':
        e.preventDefault();
        newValue = Math.max(0, value - step);
        break;
      case 'Home':
        e.preventDefault();
        newValue = 0;
        break;
      case 'End':
        e.preventDefault();
        newValue = 100;
        break;
      default:
        return;
    }
    
    onChange(newValue);
    setShowValue(true);
    if (valueTimeoutRef.current) {
      clearTimeout(valueTimeoutRef.current);
    }
    valueTimeoutRef.current = setTimeout(() => {
      setShowValue(false);
    }, 2000);
  }, [value, onChange]);

  useEffect(() => {
    if (!isDragging) return;

    const handleMove = (clientY) => {
      const deltaY = startYRef.current - clientY;
      const newValue = Math.max(0, Math.min(100, startValueRef.current + deltaY * 0.5));
      onChange(newValue);
      
      // Show value and reset timeout
      setShowValue(true);
      if (valueTimeoutRef.current) {
        clearTimeout(valueTimeoutRef.current);
      }
      valueTimeoutRef.current = setTimeout(() => {
        setShowValue(false);
      }, 2000);
    };

    const handleMouseMove = (e) => handleMove(e.clientY);
    const handleTouchMove = (e) => handleMove(e.touches[0].clientY);
    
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
        ref={knobRef}
        className="w-[68px] h-[68px] rounded-full cursor-grab active:cursor-grabbing relative focus:outline-none"
        style={{
          background: `
            radial-gradient(circle at 25% 25%, #FAF0E0, #E8D5B7 30%, #D4C2A8 50%, #C0AE98 70%, #A89880 100%)
          `,
          boxShadow: isDragging
            ? `0 3px 8px rgba(0,0,0,0.4), 
               0 2px 4px rgba(0,0,0,0.3),
               inset 0 3px 6px rgba(255,255,255,0.6),
               inset 0 -3px 6px rgba(130,110,90,0.5)`
            : isFocused
            ? `0 10px 25px rgba(0,0,0,0.3),
               0 5px 12px rgba(0,0,0,0.22),
               0 0 0 3px rgba(244, 194, 211, 0.6),
               inset 0 3px 6px rgba(255,255,255,0.6),
               inset 0 -3px 6px rgba(130,110,90,0.5)`
            : isHovered
            ? `0 10px 25px rgba(0,0,0,0.3),
               0 5px 12px rgba(0,0,0,0.22),
               0 0 0 3px rgba(232, 213, 183, 0.4),
               inset 0 3px 6px rgba(255,255,255,0.6),
               inset 0 -3px 6px rgba(130,110,90,0.5)`
            : `0 8px 20px rgba(0,0,0,0.25),
               0 4px 8px rgba(0,0,0,0.18),
               inset 0 3px 6px rgba(255,255,255,0.6),
               inset 0 -3px 6px rgba(130,110,90,0.5)`,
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
          minWidth: '44px',
          minHeight: '44px',
        }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onKeyDown={handleKeyDown}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        tabIndex={0}
        role="slider"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(value)}
        aria-valuetext={`${Math.round(value)} percent`}
      >
        {/* Knurling texture - stronger radial lines */}
        <div className="absolute inset-0 rounded-full overflow-hidden opacity-50 pointer-events-none">
          {[...Array(96)].map((_, i) => (
            <div
              key={i}
              className="absolute w-[1.5px] h-full"
              style={{
                left: '50%',
                background: 'linear-gradient(to bottom, transparent 20%, rgba(140,120,100,0.7) 50%, transparent 80%)',
                transformOrigin: 'center',
                transform: `rotate(${(i * 360) / 96}deg)`,
              }}
            />
          ))}
        </div>

        {/* Diamond knurling pattern - cross hatch */}
        <div className="absolute inset-0 rounded-full overflow-hidden opacity-35 pointer-events-none">
          {[...Array(48)].map((_, i) => (
            <div
              key={i}
              className="absolute w-px h-full"
              style={{
                left: '50%',
                background: 'linear-gradient(to bottom, transparent 25%, rgba(180,160,140,0.6) 50%, transparent 75%)',
                transformOrigin: 'center',
                transform: `rotate(${(i * 360) / 48}deg)`,
              }}
            />
          ))}
        </div>

        {/* Outer metallic ring - thicker */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            border: '4px solid rgba(200, 180, 150, 0.6)',
            boxShadow: 'inset 0 0 12px rgba(255,255,255,0.5), 0 3px 6px rgba(0,0,0,0.25)',
          }}
        />

        {/* Indicator dot at 12 o'clock - rotates with knob */}
        <motion.div
          className="absolute top-3 left-1/2 w-2 h-2 rounded-full"
          style={{
            transformOrigin: `center ${34 - 12}px`,
            x: '-50%',
            background: 'radial-gradient(circle, #ffffff, #e8e8e8)',
            boxShadow: '0 2px 4px rgba(0,0,0,0.6), inset 0 1px 2px rgba(255,255,255,0.8)',
          }}
          animate={{ rotate: rotation }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />

        {/* Center cap - larger */}
        <div
          className="absolute top-1/2 left-1/2 w-6 h-6 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{ 
            background: 'radial-gradient(circle at 30% 30%, #8a8a8a, #5a5a5a, #3a3a3a, #1a1a1a)',
            boxShadow: '0 3px 6px rgba(0,0,0,0.5), inset 0 2px 4px rgba(255,255,255,0.4)',
          }}
        />
      </motion.div>

      {/* Hover Tooltip with Value */}
      {label && (
        <motion.div
          className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1.5 rounded-lg bg-gray-900 text-white pointer-events-none"
          initial={{ opacity: 0, y: 5, scale: 1 }}
          animate={{ 
            opacity: isHovered || isDragging || showValue ? 1 : 0,
            y: isHovered || isDragging || showValue ? 0 : 5,
            scale: showValue ? 1.15 : 1,
          }}
          transition={{ duration: 0.2 }}
          style={{
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            fontSize: showValue ? '14px' : '12px',
          }}
        >
          <span style={{ fontWeight: showValue ? 600 : 400 }}>
          {label}: {Math.round(value)}%
          </span>
          <div 
            className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"
          />
        </motion.div>
      )}
    </div>
  );
}
