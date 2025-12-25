import { motion } from 'framer-motion';

// Reusable Mini Waveform Component
export function MiniWaveform({ 
  width = 60, 
  height = 24, 
  color = '#FFB6C1', 
  barCount = 12,
  animated = false,
  className = '',
}) {
  // Generate consistent bar heights
  const bars = Array.from({ length: barCount }, (_, i) => {
    const seed = (i * 7 + 3) % 10;
    return 30 + seed * 7;
  });

  return (
    <div 
      className={`flex items-center gap-px rounded overflow-hidden ${className}`}
      style={{ 
        width, 
        height,
        backgroundColor: 'rgba(0,0,0,0.05)',
        padding: '2px',
      }}
    >
      {bars.map((barHeight, i) => (
        <motion.div
          key={i}
          className="flex-1 rounded-full"
          style={{
            height: `${barHeight}%`,
            backgroundColor: color,
          }}
          animate={animated ? {
            height: [`${barHeight}%`, `${Math.max(20, barHeight - 20)}%`, `${barHeight}%`],
          } : {}}
          transition={animated ? {
            duration: 0.8 + (i % 3) * 0.2,
            repeat: Infinity,
            delay: i * 0.05,
          } : {}}
        />
      ))}
    </div>
  );
}

// Larger waveform for detailed views
export function WaveformPreview({ 
  mixName, 
  duration, 
  date,
  color = '#FFB6C1',
  onClick,
  showPlayButton = true,
}) {
  return (
    <motion.button
      className="w-full p-3 rounded-xl bg-gray-50 flex items-center gap-3 text-left"
      style={{ border: '1px solid rgba(0,0,0,0.05)' }}
      whileHover={{ backgroundColor: '#fafafa' }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
    >
      {/* Waveform visualization */}
      <div 
        className="flex items-center gap-0.5 rounded-lg overflow-hidden flex-shrink-0"
        style={{ 
          width: 80, 
          height: 36,
          backgroundColor: 'rgba(0,0,0,0.05)',
          padding: '4px',
        }}
      >
        {[...Array(16)].map((_, i) => {
          const height = 30 + ((i * 7 + 3) % 10) * 7;
          return (
            <div
              key={i}
              className="flex-1 rounded-full"
              style={{
                height: `${height}%`,
                backgroundColor: color,
                opacity: 0.8,
              }}
            />
          );
        })}
      </div>

      {/* Mix info */}
      <div className="flex-1 min-w-0">
        <p className="text-[13px] font-medium text-[#2D2D2D] truncate">{mixName}</p>
        <div className="flex items-center gap-2 text-[11px] text-[#999]">
          <span>{duration}</span>
          {date && (
            <>
              <span>•</span>
              <span>{date}</span>
            </>
          )}
        </div>
      </div>

      {/* Play button */}
      {showPlayButton && (
        <div 
          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: color }}
        >
          <span className="text-white text-sm ml-0.5">▶</span>
        </div>
      )}
    </motion.button>
  );
}

