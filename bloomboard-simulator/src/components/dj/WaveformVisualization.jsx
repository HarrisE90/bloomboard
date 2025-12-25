import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Battery, Circle, Waves, Clock, SlidersHorizontal, Music, Disc } from 'lucide-react';

// Tappable effect value component with enlarge animation
function EffectValue({ icon: Icon, label, value, color = '#FFB6C1' }) {
  const [isEnlarged, setIsEnlarged] = useState(false);

  const handleTap = () => {
    setIsEnlarged(true);
    setTimeout(() => setIsEnlarged(false), 2000);
  };

  return (
    <motion.button
      className="flex items-center justify-center gap-2 flex-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 rounded-lg py-1"
      onClick={handleTap}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      style={{ minHeight: '44px' }}
      aria-label={`${label}: ${value}`}
    >
      <Icon className="w-4 h-4 text-white/80" strokeWidth={2} />
      <span className="text-white text-sm">{label}:</span>
      <motion.span 
        className="font-bold"
        style={{ color }}
        animate={{
          scale: isEnlarged ? 1.4 : 1,
          textShadow: isEnlarged ? `0 0 12px ${color}` : 'none',
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      >
        {value}
      </motion.span>
    </motion.button>
  );
}

// Empty state component
function EmptyState({ type = 'noSamples' }) {
  const messages = {
    noSamples: {
      icon: Music,
      title: 'No samples loaded',
      subtitle: 'Tap Music button to browse samples',
    },
    noWaveform: {
      icon: Disc,
      title: 'Ready to create',
      subtitle: 'Press a petal pad to start playing',
    },
  };

  const { icon: Icon, title, subtitle } = messages[type];

  return (
    <motion.div 
      className="absolute inset-0 flex flex-col items-center justify-center gap-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="w-16 h-16 rounded-full flex items-center justify-center"
        style={{ 
          background: 'radial-gradient(circle, rgba(244,194,211,0.2), transparent 70%)',
        }}
      >
        <Icon className="w-8 h-8 text-pink-300/60" />
      </motion.div>
      <div className="text-center">
        <p className="text-white/60 text-sm font-medium">{title}</p>
        <p className="text-white/40 text-xs mt-1">{subtitle}</p>
      </div>
    </motion.div>
  );
}

// Loading dots animation
function LoadingDots() {
  return (
    <div className="flex gap-1 items-center justify-center">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-2 h-2 rounded-full bg-pink-400"
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{ 
            duration: 0.8, 
            repeat: Infinity, 
            delay: i * 0.15,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

export function WaveformVisualization({ activePads, mode }) {
  const mainCanvasRef = useRef(null);
  const waveformContainerRef = useRef(null);
  const trackScrollRef = useRef(null);
  const animationRef = useRef();
  const timeRef = useRef(0);
  const playheadRef = useRef(0);
  const activePadsRef = useRef(activePads); // Ref to track pads without triggering effect re-run
  const [currentTime, setCurrentTime] = useState('3:42 PM');
  const [currentTrackTime, setCurrentTrackTime] = useState('1:23');
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [maxScroll, setMaxScroll] = useState(0);
  
  const hasActivePads = activePads.some(Boolean);

  // Keep activePadsRef in sync with activePads prop (without re-triggering animation)
  useEffect(() => {
    activePadsRef.current = activePads;
  }, [activePads]);

  // Handle waveform scrubbing
  const handleWaveformInteraction = useCallback((e) => {
    if (!waveformContainerRef.current) return;
    const rect = waveformContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, x / rect.width));
    playheadRef.current = percentage;
    
    // Update time display based on scrub position
    const totalSeconds = Math.floor(percentage * 120); // 2 minute track
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    setCurrentTrackTime(`${minutes}:${seconds.toString().padStart(2, '0')}`);
  }, []);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    handleWaveformInteraction(e);
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      handleWaveformInteraction(e);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Handle track strip scroll
  const handleTrackScroll = useCallback(() => {
    if (!trackScrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = trackScrollRef.current;
    setScrollPosition(scrollLeft);
    setMaxScroll(scrollWidth - clientWidth);
  }, []);

  // Initialize scroll position on mount
  useEffect(() => {
    if (trackScrollRef.current) {
      const { scrollWidth, clientWidth } = trackScrollRef.current;
      setMaxScroll(scrollWidth - clientWidth);
    }
  }, []);

  // Track data with colors and better names
  const tracks = [
    { id: 1, name: 'Bloom Kick', color: '#FFB6C1', active: activePads[0], volume: 85 }, // Pink
    { id: 2, name: 'Petal Snare', color: '#FFE4CC', active: activePads[1], volume: 72 }, // Cream
    { id: 3, name: 'Garden Bass', color: '#8B9DC3', active: activePads[2], volume: 0 }, // Blue-gray
    { id: 4, name: 'Meadow Synth', color: '#B3E5D5', active: activePads[3], volume: 68 }, // Mint
    { id: 5, name: 'Voice', color: '#FFDAB9', active: activePads[4], volume: 0 }, // Peach
  ];

  // Update time every minute
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // Global mouse up listener for drag end
  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => window.removeEventListener('mouseup', handleGlobalMouseUp);
  }, []);

  // Main waveform animation - always runs, handles empty state internally
  useEffect(() => {
    const canvas = mainCanvasRef.current;
    if (!canvas) {
      console.warn('Waveform canvas ref not available');
      return;
    }

    // Check if canvas is visible and mounted in DOM
    if (!canvas.offsetParent && canvas.style.display !== 'block') {
      console.warn('Waveform canvas not visible in DOM');
      return;
    }

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) {
      console.error('Failed to get 2d context from canvas');
      return;
    }
    
    // Cancel any existing animation before starting new one (CRITICAL for race condition fix)
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }

    const width = canvas.width;
    const height = canvas.height;
    const particles = [];
    let isAnimating = true; // Track animation state

    console.log('Waveform animation started:', {
      canvasSize: { width, height },
      hasActivePads,
      activePadCount: activePads.filter(Boolean).length
    });

    const createParticle = (x, y) => ({
      x,
      y,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      life: 0,
      maxLife: 80 + Math.random() * 40,
      size: 1 + Math.random() * 1.5,
      hue: 330 + Math.random() * 30,
    });

    const animate = () => {
      // Safety check: verify canvas is still valid and component hasn't unmounted
      if (!isAnimating || !canvas || !canvas.offsetParent) {
        console.log('Animation stopped: component unmounted or canvas removed');
        return;
      }

      // Verify context is still valid
      const currentCtx = canvas.getContext('2d');
      if (!currentCtx) {
        console.error('Canvas context lost during animation');
        return;
      }

      timeRef.current += 0.012;
      playheadRef.current = (playheadRef.current + 0.002) % 1;
      
      // Dark background
      ctx.fillStyle = '#2A2A2A';
      ctx.fillRect(0, 0, width, height);

      // Draw subtle grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;
      
      // Vertical grid lines (time markers)
      for (let i = 0; i <= 5; i++) {
        const x = (i / 5) * width;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      
      // Horizontal grid lines
      for (let i = 1; i <= 4; i++) {
        const y = (i / 5) * height;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Use activePadsRef.current to get latest pad state without re-triggering effect
      const currentActivePads = activePadsRef.current;
      const activeCount = currentActivePads.filter(Boolean).length;
      const baseAmplitude = 25 + activeCount * 15;

      // Draw ethereal flowing waveforms with gradient depth
      for (let wave = 0; wave < 4; wave++) {
        ctx.beginPath();
        
        // Enhanced gradient from pink to white
        const gradient = ctx.createLinearGradient(0, height / 2 - baseAmplitude * 1.5, 0, height / 2 + baseAmplitude * 1.5);
        const alpha = 0.5 - wave * 0.08;
        gradient.addColorStop(0, `rgba(255, 255, 255, ${alpha * 0.8})`); // White at top
        gradient.addColorStop(0.5, `rgba(255, 182, 193, ${alpha})`); // Pink in middle
        gradient.addColorStop(1, `rgba(244, 194, 211, ${alpha * 0.6})`); // Softer pink at bottom
        
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 3 - wave * 0.4;
        ctx.shadowBlur = 15 + wave * 2;
        ctx.shadowColor = 'rgba(255, 182, 193, 0.5)';
        ctx.lineCap = 'round';

        for (let x = 0; x < width; x += 1) {
          const frequency1 = 3 + wave * 0.2;
          const frequency2 = 1.5 + wave * 0.15;
          
          const y =
            height / 2 +
            Math.sin((x / width) * Math.PI * frequency1 + timeRef.current + wave * 0.5) * 
              baseAmplitude * (1.1 - wave * 0.12) +
            Math.sin((x / width) * Math.PI * frequency2 + timeRef.current * 1.3) * 
              (baseAmplitude * 0.3);

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.stroke();
      }

      // Add sparkle particles
      if (activeCount > 0 && Math.random() < 0.25 * activeCount) {
          const x = Math.random() * width;
          const y = height / 2 + 
          Math.sin((x / width) * Math.PI * 3 + timeRef.current) * baseAmplitude +
          (Math.random() - 0.5) * 25;
        particles.push(createParticle(x, y));
        }

        // Update and draw particles
        ctx.shadowBlur = 0;
      for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
          particle.x += particle.vx;
          particle.y += particle.vy;
          particle.life += 1;

          const lifeRatio = particle.life / particle.maxLife;
        if (lifeRatio >= 1) {
          particles.splice(i, 1);
          continue;
        }

        const opacity = Math.sin(lifeRatio * Math.PI) * 0.9;
          
          ctx.save();
        ctx.shadowBlur = 6;
          ctx.shadowColor = `hsla(${particle.hue}, 70%, 80%, ${opacity})`;
          
          const glowGradient = ctx.createRadialGradient(
            particle.x, particle.y, 0,
          particle.x, particle.y, particle.size * 2.5
          );
        glowGradient.addColorStop(0, `hsla(${particle.hue}, 100%, 90%, ${opacity * 0.7})`);
          glowGradient.addColorStop(1, `hsla(${particle.hue}, 100%, 70%, 0)`);
          
          ctx.fillStyle = glowGradient;
          ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 2.5, 0, Math.PI * 2);
          ctx.fill();
          
        ctx.restore();
      }

      // Draw playhead indicator - 4px wide with bright white glow
      const playheadX = playheadRef.current * width;
      
      // Outer glow layer
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 16;
      ctx.shadowBlur = 20;
      ctx.shadowColor = 'rgba(255, 255, 255, 0.4)';
      ctx.beginPath();
      ctx.moveTo(playheadX, 0);
      ctx.lineTo(playheadX, height);
      ctx.stroke();
      
      // Inner glow layer
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.lineWidth = 10;
      ctx.shadowBlur = 12;
      ctx.shadowColor = 'rgba(255, 255, 255, 0.6)';
      ctx.beginPath();
      ctx.moveTo(playheadX, 0);
      ctx.lineTo(playheadX, height);
      ctx.stroke();
      
      // Main playhead line - 4px
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(255, 255, 255, 1)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(playheadX, 0);
      ctx.lineTo(playheadX, height);
      ctx.stroke();

      animationRef.current = requestAnimationFrame(animate);
    };

    // Start the animation loop
    animate();

    // CLEANUP FUNCTION (CRITICAL for preventing race conditions)
    return () => {
      console.log('Cleaning up waveform animation');
      
      // Stop animation flag
      isAnimating = false;
      
      // Cancel animation frame
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
      
      // Clear canvas one final time to prevent ghosting
      if (canvas && ctx) {
        try {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.fillStyle = '#2A2A2A';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        } catch (error) {
          console.warn('Error clearing canvas during cleanup:', error);
        }
      }
    };
  }, []); // Empty dependency array - animation runs continuously, reads current pad state via activePads

  return (
    <div className="absolute inset-0 w-full h-full flex flex-col overflow-hidden" style={{ borderRadius: '16px', background: 'linear-gradient(180deg, #2A2A2A 0%, #1F1F1F 100%)' }}>
      {/* Status Bar - 36px */}
      <div className="h-[36px] flex items-center justify-between px-4 bg-gradient-to-b from-black/30 via-black/15 to-transparent flex-shrink-0">
        <div className="flex items-center gap-2">
          <Moon className="w-3.5 h-3.5 text-gray-300" strokeWidth={2} />
          <span className="text-[10px] text-gray-400 font-medium">Waxing Gibbous</span>
        </div>
        <div className="text-sm font-bold text-white tracking-wide">{currentTime}</div>
        <div className="flex items-center gap-1.5">
          <motion.div
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Circle className="w-2.5 h-2.5 text-red-500 fill-red-500" />
          </motion.div>
          <Battery className="w-4 h-4 text-gray-300" strokeWidth={2} />
          <span className="text-[11px] text-gray-300 font-semibold">78%</span>
        </div>
      </div>

      {/* Main Waveform Display - 240px */}
      <div className="relative flex-shrink-0 flex items-center justify-center" style={{ height: '240px' }}>
        {/* Canvas container - 90% width, 160px height, centered */}
        <div 
          ref={waveformContainerRef}
          className="relative cursor-crosshair select-none"
          style={{ width: '90%', height: '160px' }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          role="slider"
          aria-label="Waveform scrubber"
          aria-valuemin={0}
          aria-valuemax={120}
          aria-valuenow={Math.floor(playheadRef.current * 120)}
          tabIndex={0}
        >
          {/* Canvas is always rendered to maintain animation state */}
          <canvas
            ref={mainCanvasRef}
            width={1200}
            height={160}
            className="w-full h-full rounded-lg"
            style={{ display: 'block' }}
          />
          
          {/* Empty state overlay - shown when no pads active */}
          <AnimatePresence>
            {!hasActivePads && (
              <motion.div
                key="empty-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 rounded-lg"
                style={{ background: 'rgba(42, 42, 42, 0.95)' }}
              >
                <EmptyState type="noWaveform" />
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Current Time Badge - Above Playhead */}
          <AnimatePresence>
            {hasActivePads && (
              <motion.div
                key="time-badge"
                className="absolute -top-8 bg-black/80 text-white text-base font-bold px-4 py-2 rounded-full z-10 pointer-events-none"
                style={{ 
                  left: `${playheadRef.current * 100}%`,
                  transform: 'translateX(-50%)',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.6)',
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ 
                  opacity: isDragging ? 1 : [0.9, 1, 0.9],
                  scale: isDragging ? 1.1 : 1,
                  y: 0,
                }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: isDragging ? 0.1 : 2, repeat: isDragging ? 0 : Infinity }}
              >
                {currentTrackTime}
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Loading state */}
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-lg z-20">
              <LoadingDots />
            </div>
          )}
          
          {/* Time Markers - Below Waveform */}
          <div className="absolute -bottom-6 left-0 right-0 flex justify-between text-[11px] text-[#888] font-medium pointer-events-none">
            <span>0:00</span>
            <span>0:30</span>
            <span>1:00</span>
            <span>1:30</span>
            <span>2:00</span>
          </div>
        </div>
      </div>

      {/* Effect Controls Bar - 50px */}
      <div 
        className="flex-shrink-0 h-[50px] flex items-center justify-around px-4"
        style={{ 
          background: 'rgba(50, 50, 50, 0.9)',
          borderTop: '1px solid rgba(255, 255, 255, 0.12)',
        }}
      >
        <EffectValue icon={Waves} label="Reverb" value="65%" />
        <div className="w-px h-6 bg-white/10" />
        <EffectValue icon={Clock} label="Delay" value="20%" />
        <div className="w-px h-6 bg-white/10" />
        <EffectValue icon={SlidersHorizontal} label="Filter" value="50%" />
      </div>

      {/* Track Strip Section - fills remaining space */}
      <div 
        className="flex-1 flex flex-col min-h-0"
        style={{
          background: '#2B2B2B',
        }}
      >
        {/* Track Strip Header - 24px */}
        <div 
          className="h-[24px] flex items-center justify-between px-4 flex-shrink-0"
          style={{ background: 'rgba(0, 0, 0, 0.2)' }}
        >
          <span className="text-[11px] text-[#999] font-medium select-none">Tracks</span>
          <div className="flex gap-5 text-[9px] text-[#777] font-medium select-none">
            <span>0:00</span>
            <span>1:00</span>
            <span>2:00</span>
          </div>
        </div>

        {/* Track Cards Container - Horizontal scrollable */}
        <div className="flex-1 relative">
          {/* Left scroll fade indicator */}
          <motion.div 
            className="absolute left-0 top-0 bottom-0 w-12 pointer-events-none z-10"
            style={{
              background: 'linear-gradient(to right, #2B2B2B 0%, transparent 100%)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: scrollPosition > 5 ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          />
          
          {/* Right scroll fade indicator */}
          <motion.div 
            className="absolute right-0 top-0 bottom-0 w-12 pointer-events-none z-10"
            style={{
              background: 'linear-gradient(to left, #2B2B2B 0%, transparent 100%)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: maxScroll > 0 && scrollPosition < maxScroll - 5 ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          />
          
          <div 
            ref={trackScrollRef}
            className="h-full flex gap-3 px-3 py-2 items-center overflow-x-auto overflow-y-hidden scrollbar-hide"
            onScroll={handleTrackScroll}
            style={{
              scrollBehavior: 'smooth',
              WebkitOverflowScrolling: 'touch',
              msOverflowStyle: 'none',
              scrollbarWidth: 'none',
            }}
          >
          {tracks.map((track, index) => (
            <motion.button
              key={track.id}
              className="flex flex-col rounded-lg flex-shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-800"
              style={{
                width: '150px',
                height: '145px',
                minWidth: '44px',
                minHeight: '44px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: track.active 
                  ? `3px solid ${track.color}` 
                  : '1px solid rgba(255,255,255,0.08)',
                boxShadow: track.active 
                  ? `0 0 20px ${track.color}80` 
                  : 'none',
              }}
              whileHover={{ 
                scale: 1.03,
                boxShadow: `0 0 15px ${track.color}40`,
              }}
              whileTap={{ scale: 0.98 }}
              animate={
                track.active 
                  ? { y: -4 }
                  : { y: 0 }
              }
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              aria-label={`${track.name} - ${track.active ? 'Playing' : 'Stopped'}`}
              role="button"
              tabIndex={0}
            >
              {/* Header - 32px */}
              <div className="flex items-center gap-2 px-3 h-[32px] flex-shrink-0">
                <motion.div
                  className="rounded-full flex-shrink-0"
                  style={{ 
                    width: '10px',
                    height: '10px',
                    backgroundColor: track.color,
                  }}
                  animate={
                    track.active 
                      ? { 
                          boxShadow: [
                            `0 0 0px ${track.color}`,
                            `0 0 12px ${track.color}`,
                            `0 0 0px ${track.color}`,
                          ],
                          scale: [1, 1.2, 1],
                        }
                      : {}
                  }
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                />
                <span 
                  className="text-[13px] font-medium truncate text-white text-left"
                >
                  {track.name}
                </span>
              </div>
            
              {/* Waveform Visualization - 85px */}
              <div 
                className="mx-2 mb-1 rounded-md relative overflow-hidden flex-shrink-0"
                style={{ 
                  height: '85px',
                  background: 'rgba(0, 0, 0, 0.5)',
                  padding: '5px',
                }}
              >
                <svg
                  className="w-full h-full"
                  viewBox="0 0 140 88"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  {/* Waveform path - using seeded random for consistency */}
                  <motion.path
                    d={`M 0 44 ${Array.from({ length: 70 }, (_, i) => {
                      const x = i * 2;
                      // Use track.id as seed for consistent waveform
                      const seed = Math.sin(i * 0.5 + track.id * 3.7) * 10000;
                      const pseudoRandom = seed - Math.floor(seed);
                      const amplitude = track.active ? 16 + pseudoRandom * 10 : 10 + pseudoRandom * 5;
                      const y = 44 + Math.sin(i * 0.22 + (track.id * 0.75)) * amplitude;
                      return `L ${x} ${y}`;
                    }).join(' ')}`}
                    fill="none"
                    stroke={track.color}
                    strokeWidth={track.active ? '2.5' : '2'}
                    initial={{ opacity: 0.2 }}
                    animate={{ opacity: track.active ? 0.9 : 0.4 }}
                    transition={{ duration: 0.3 }}
                    strokeLinecap="round"
                  />
                  {/* Playhead line if playing */}
                  {track.active && (
                    <motion.line
                      x1={playheadRef.current * 140}
                      y1="4"
                      x2={playheadRef.current * 140}
                      y2="84"
                      stroke={track.color}
                      strokeWidth="2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.85 }}
                    />
                  )}
                </svg>
                
                {/* Volume meter indicator */}
                {track.active && track.volume > 0 && (
                  <motion.div 
                    className="absolute bottom-1 right-1 flex gap-0.5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {[0, 1, 2, 3].map((bar) => (
                      <motion.div
                        key={bar}
                        className="w-1 rounded-full"
                        style={{ 
                          height: `${6 + bar * 3}px`,
                          backgroundColor: bar < Math.floor(track.volume / 25) ? track.color : 'rgba(255,255,255,0.2)',
                        }}
                        animate={bar < Math.floor(track.volume / 25) ? {
                          opacity: [0.6, 1, 0.6],
                        } : {}}
                        transition={{ duration: 0.4 + bar * 0.1, repeat: Infinity }}
                      />
                    ))}
                  </motion.div>
                )}
              </div>

              {/* Footer - 24px */}
              <div className="px-3 h-[24px] flex items-center justify-between flex-shrink-0">
                {track.active ? (
                  <>
                    <div className="flex items-center gap-1">
                      <motion.div
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: track.color }}
                        animate={{ 
                          opacity: [1, 0.3, 1],
                          scale: [1, 1.2, 1],
        }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
                      />
                      <span className="text-[10px] text-gray-400 font-medium">Playing</span>
                    </div>
                    <span className="text-[10px] text-gray-500 font-medium">2:15</span>
                  </>
                ) : (
                  <span className="text-[10px] text-gray-600">—</span>
                )}
              </div>
            </motion.button>
          ))}
          </div>
        </div>
      </div>
    </div>
  );
}
