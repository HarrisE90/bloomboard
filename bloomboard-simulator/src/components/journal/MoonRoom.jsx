import { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Info, ChevronLeft, ChevronRight } from 'lucide-react';

// Moon phase data with meanings and prompts
const moonPhaseData = {
  0: {
    name: 'New Moon',
    emoji: '🌑',
    meaning: 'New beginnings, setting intentions',
    energy: 'A time to plant seeds of intention and dream new possibilities into being.',
    prompts: [
      'What intention do I want to set for this cycle?',
      'What new beginning am I ready to embrace?',
      'What seeds of change am I planting?',
    ],
  },
  1: {
    name: 'Waxing Crescent',
    emoji: '🌒',
    meaning: 'Building momentum, taking first steps',
    energy: 'Energy is building. Take the first small steps toward your intentions.',
    prompts: [
      'What small step can I take today toward my goals?',
      'What is emerging in my life?',
      'What needs my attention and nurturing?',
    ],
  },
  2: {
    name: 'First Quarter',
    emoji: '🌓',
    meaning: 'Action, decisions, challenges',
    energy: 'Time to take decisive action. Face challenges with courage.',
    prompts: [
      'What decision have I been putting off?',
      'What challenge is asking me to grow?',
      'Where do I need more courage?',
    ],
  },
  3: {
    name: 'Waxing Gibbous',
    emoji: '🌔',
    meaning: 'Refining, adjusting, persevering',
    energy: 'Almost there. Refine your approach and stay committed.',
    prompts: [
      'What adjustments do I need to make?',
      'How can I refine my approach?',
      'What is working and what needs changing?',
    ],
  },
  4: {
    name: 'Full Moon',
    emoji: '🌕',
    meaning: 'Culmination, release, gratitude',
    energy: 'Peak illumination. Celebrate achievements and release what no longer serves.',
    prompts: [
      'What am I grateful for right now?',
      'What am I ready to release?',
      'What has come to fruition?',
    ],
  },
  5: {
    name: 'Waning Gibbous',
    emoji: '🌖',
    meaning: 'Sharing wisdom, gratitude, introspection',
    energy: 'Time to share what you\'ve learned and express gratitude.',
    prompts: [
      'What wisdom have I gained this cycle?',
      'What can I share with others?',
      'What lessons am I integrating?',
    ],
  },
  6: {
    name: 'Last Quarter',
    emoji: '🌗',
    meaning: 'Releasing, forgiving, letting go',
    energy: 'Release old patterns and forgive. Make space for the new.',
    prompts: [
      'What am I ready to let go of?',
      'Who or what do I need to forgive?',
      'What patterns no longer serve me?',
    ],
  },
  7: {
    name: 'Waning Crescent',
    emoji: '🌘',
    meaning: 'Rest, surrender, renewal',
    energy: 'Rest and restore. Surrender to the quiet before renewal.',
    prompts: [
      'How can I rest and restore myself?',
      'What do I need to surrender?',
      'What is asking for stillness?',
    ],
  },
};

// Calculate moon phase (simplified 8-phase model)
function calculateMoonPhase(date = new Date()) {
  const knownNewMoon = new Date('2000-01-06T18:14:00Z').getTime();
  const lunation = 29.53058867; // days
  const dayMs = 24 * 60 * 60 * 1000;
  
  const daysSince = (date.getTime() - knownNewMoon) / dayMs;
  const currentCycle = daysSince / lunation;
  const cyclePosition = currentCycle - Math.floor(currentCycle);
  
  // 8 phases, each ~3.69 days
  const phase = Math.floor(cyclePosition * 8) % 8;
  const daysInPhase = (cyclePosition * lunation) % (lunation / 8);
  const daysUntilNext = Math.ceil((lunation / 8) - daysInPhase);
  
  return { phase, daysUntilNext, cyclePosition };
}

// Get moon phase for a specific date
function getMoonPhaseForDate(date) {
  return calculateMoonPhase(date).phase;
}

// Twinkling Stars Background
function TwinklingStars() {
  const stars = useMemo(() => {
    return Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 3,
      duration: Math.random() * 2 + 2,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

// Moon Visualization Component
function MoonVisualization({ phase, size = 120 }) {
  // Calculate illumination and side
  const getPhaseStyles = () => {
    const illumination = [0, 0.25, 0.5, 0.75, 1, 0.75, 0.5, 0.25][phase];
    const isWaxing = phase < 4;
    
    // Create moon appearance based on phase
    const baseColor = '#E8E4D9';
    const shadowColor = '#2C2444';
    
    let gradient;
    
    switch (phase) {
      case 0: // New Moon
        gradient = `radial-gradient(circle, ${shadowColor} 100%, ${shadowColor} 100%)`;
        break;
      case 1: // Waxing Crescent
        gradient = `linear-gradient(90deg, ${shadowColor} 65%, ${baseColor} 65%)`;
        break;
      case 2: // First Quarter
        gradient = `linear-gradient(90deg, ${shadowColor} 50%, ${baseColor} 50%)`;
        break;
      case 3: // Waxing Gibbous
        gradient = `linear-gradient(90deg, ${shadowColor} 25%, ${baseColor} 25%)`;
        break;
      case 4: // Full Moon
        gradient = `radial-gradient(circle, ${baseColor} 100%, ${baseColor} 100%)`;
        break;
      case 5: // Waning Gibbous
        gradient = `linear-gradient(90deg, ${baseColor} 75%, ${shadowColor} 75%)`;
        break;
      case 6: // Last Quarter
        gradient = `linear-gradient(90deg, ${baseColor} 50%, ${shadowColor} 50%)`;
        break;
      case 7: // Waning Crescent
        gradient = `linear-gradient(90deg, ${baseColor} 35%, ${shadowColor} 35%)`;
        break;
      default:
        gradient = `radial-gradient(circle, ${baseColor} 100%, ${baseColor} 100%)`;
    }
    
    const glowIntensity = illumination * 30;
    const glow = `0 0 ${glowIntensity}px rgba(255, 255, 220, ${illumination * 0.5})`;
    
    return { gradient, glow };
  };

  const { gradient, glow } = getPhaseStyles();

  return (
    <motion.div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Outer glow */}
      <div
        className="absolute rounded-full"
        style={{
          width: size * 1.3,
          height: size * 1.3,
          background: 'radial-gradient(circle, rgba(255,255,220,0.15) 0%, transparent 70%)',
        }}
      />
      
      {/* Moon surface */}
      <motion.div
        className="rounded-full"
        style={{
          width: size,
          height: size,
          background: gradient,
          boxShadow: glow,
        }}
        animate={{ rotate: 0 }}
      >
        {/* Crater texture overlay */}
        <div
          className="absolute inset-0 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle at 30% 30%, rgba(0,0,0,0.2) 2%, transparent 15%), radial-gradient(circle at 70% 60%, rgba(0,0,0,0.15) 3%, transparent 20%), radial-gradient(circle at 50% 80%, rgba(0,0,0,0.1) 2%, transparent 12%)',
          }}
        />
      </motion.div>
    </motion.div>
  );
}

// Moon Phase Info Card
function PhaseInfoCard({ phase, onShowPrompts }) {
  const data = moonPhaseData[phase];

  return (
    <motion.div
      className="mx-4 rounded-2xl p-4 bg-white/95"
      style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="flex items-start justify-between mb-2">
        <div>
          <h3 className="text-[16px] font-semibold text-[#2D2D2D]">{data.name}</h3>
          <p className="text-[12px] text-[#666]">{data.meaning}</p>
        </div>
        <motion.button
          className="w-7 h-7 rounded-full bg-purple-50 flex items-center justify-center"
          whileTap={{ scale: 0.95 }}
          onClick={onShowPrompts}
        >
          <Info className="w-4 h-4 text-purple-500" />
        </motion.button>
      </div>
      
      <p className="text-[13px] text-[#444] leading-relaxed">{data.energy}</p>
    </motion.div>
  );
}

// Journaling Prompts Modal
function PromptsModal({ phase, isOpen, onClose }) {
  const data = moonPhaseData[phase];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="absolute inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/50" onClick={onClose} />
          
          <motion.div
            className="relative bg-white rounded-2xl p-5 mx-6 max-w-sm w-full"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">{data.emoji}</span>
              <h3 className="text-[16px] font-semibold text-[#2D2D2D]">{data.name} Prompts</h3>
            </div>
            
            <ul className="space-y-3">
              {data.prompts.map((prompt, index) => (
                <li 
                  key={index}
                  className="flex items-start gap-2 text-[14px] text-[#444]"
                >
                  <span className="text-purple-400 mt-0.5">•</span>
                  <span>{prompt}</span>
                </li>
              ))}
            </ul>
            
            <motion.button
              className="w-full mt-5 py-2.5 rounded-xl text-[14px] font-medium text-white"
              style={{ background: 'linear-gradient(135deg, #7C6B9E 0%, #9D8AC4 100%)' }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
            >
              Close
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Mini Moon Icon
function MiniMoon({ phase, size = 20, hasBloom = false }) {
  const illumination = [0, 0.25, 0.5, 0.75, 1, 0.75, 0.5, 0.25][phase];
  const baseColor = '#E8E4D9';
  const shadowColor = '#4A3A5C';
  
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <div
        className="rounded-full"
        style={{
          width: size,
          height: size,
          background: phase === 0 
            ? shadowColor 
            : phase === 4 
            ? baseColor 
            : `linear-gradient(${phase < 4 ? '90deg' : '-90deg'}, ${shadowColor} ${50 - illumination * 50}%, ${baseColor} ${50 - illumination * 50}%)`,
          border: `1px solid ${phase === 0 ? '#5A4A6C' : '#D4D0C5'}`,
        }}
      />
      {hasBloom && (
        <div 
          className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-pink-400"
          style={{ boxShadow: '0 0 4px rgba(255,182,193,0.8)' }}
        />
      )}
    </div>
  );
}

// Monthly Calendar
function MoonCalendar({ currentDate, bloomDates, onSelectDate }) {
  const [viewDate, setViewDate] = useState(new Date(currentDate));
  
  const calendarData = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startPadding = firstDay.getDay();
    
    const days = [];
    
    // Add empty cells for padding
    for (let i = 0; i < startPadding; i++) {
      days.push({ day: null, date: null });
    }
    
    // Add days of month
    for (let day = 1; day <= lastDay.getDate(); day++) {
      const date = new Date(year, month, day);
      const phase = getMoonPhaseForDate(date);
      const dateStr = date.toISOString().split('T')[0];
      const hasBloom = bloomDates.includes(dateStr);
      
      days.push({ day, date, phase, hasBloom });
    }
    
    return days;
  }, [viewDate, bloomDates]);

  const monthName = viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="mx-4 rounded-2xl bg-white/10 backdrop-blur-sm p-3">
      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-3">
        <motion.button
          className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center"
          whileTap={{ scale: 0.95 }}
          onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1))}
        >
          <ChevronLeft className="w-4 h-4 text-white" />
        </motion.button>
        
        <h4 className="text-[14px] font-medium text-white">{monthName}</h4>
        
        <motion.button
          className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center"
          whileTap={{ scale: 0.95 }}
          onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1))}
        >
          <ChevronRight className="w-4 h-4 text-white" />
        </motion.button>
      </div>

      {/* Day Headers */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
          <div key={i} className="text-center text-[10px] text-white/60 font-medium py-1">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {calendarData.map((item, index) => {
          if (!item.day) {
            return <div key={index} className="h-10" />;
          }
          
          const dateStr = item.date.toISOString().split('T')[0];
          const isToday = dateStr === today;
          
          return (
            <motion.button
              key={index}
              className="h-10 flex flex-col items-center justify-center rounded-lg relative"
              style={{
                backgroundColor: isToday ? 'rgba(255,182,193,0.3)' : 'transparent',
                border: isToday ? '1px solid rgba(255,182,193,0.6)' : 'none',
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelectDate?.(item.date)}
            >
              <span className="text-[11px] text-white/90 font-medium">{item.day}</span>
              <MiniMoon phase={item.phase} size={14} hasBloom={item.hasBloom} />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

// Phase Bloom Cards (horizontal scroll)
function PhaseBlooms({ phase, blooms }) {
  const data = moonPhaseData[phase];
  const phaseBlooms = blooms.filter(b => b.moonPhase === phase);

  return (
    <div className="mt-4">
      <div className="px-4 mb-2 flex items-center justify-between">
        <h4 className="text-[13px] font-medium text-white/80">
          Blooms during {data.name}
        </h4>
        <span className="text-[11px] text-white/50">{phaseBlooms.length} entries</span>
      </div>
      
      {phaseBlooms.length === 0 ? (
        <div className="mx-4 py-6 rounded-xl bg-white/5 text-center">
          <span className="text-2xl">{data.emoji}</span>
          <p className="text-[12px] text-white/50 mt-2">
            No blooms during this phase yet
          </p>
        </div>
      ) : (
        <div className="flex gap-3 overflow-x-auto px-4 pb-2 scrollbar-hide">
          {phaseBlooms.map((bloom) => (
            <motion.div
              key={bloom.id}
              className="flex-shrink-0 w-36 h-24 rounded-xl bg-white/10 backdrop-blur-sm p-3"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <p className="text-[11px] text-white/90 line-clamp-3">
                {bloom.content.substring(0, 80)}...
              </p>
              <p className="text-[9px] text-white/50 mt-2">
                {new Date(bloom.createdAt).toLocaleDateString()}
              </p>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

// Sample blooms with moon phases
const sampleMoonBlooms = [
  { id: '1', content: 'Setting intentions for this new cycle. I want to focus on creativity and connection.', moonPhase: 0, createdAt: '2024-12-01' },
  { id: '2', content: 'The full moon illuminates everything. Time to release old patterns.', moonPhase: 4, createdAt: '2024-12-15' },
  { id: '3', content: 'Building momentum slowly. Each small step matters.', moonPhase: 1, createdAt: '2024-12-05' },
  { id: '4', content: 'Grateful for the lessons this cycle has brought.', moonPhase: 5, createdAt: '2024-12-18' },
];

// Main Moon Room Component
export function MoonRoom({ onBack, onShowToast, onCreateBloom }) {
  const [showPrompts, setShowPrompts] = useState(false);
  const { phase, daysUntilNext } = useMemo(() => calculateMoonPhase(), []);
  const phaseData = moonPhaseData[phase];
  
  // Sample bloom dates for demo
  const bloomDates = ['2024-12-01', '2024-12-05', '2024-12-15', '2024-12-18', '2024-12-22'];

  const handleQuickBloom = () => {
    onShowToast?.(`Creating bloom for ${phaseData.name}...`);
    onCreateBloom?.({ moonPhase: phase, prompt: phaseData.prompts[0] });
  };

  return (
    <div 
      className="absolute inset-0 w-full h-full flex flex-col overflow-hidden"
      style={{ 
        borderRadius: '16px', 
        background: 'linear-gradient(180deg, #2C2444 0%, #4A3A5C 100%)',
      }}
    >
      {/* Twinkling Stars */}
      <TwinklingStars />

      {/* Header */}
      <div 
        className="flex items-center justify-between px-4 flex-shrink-0 relative z-20"
        style={{ 
          height: '60px',
          backgroundColor: 'rgba(44,36,68,0.8)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <motion.button
          className="flex items-center gap-1 text-[14px] text-white/90 font-medium"
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </motion.button>
        
        <h1 
          className="text-[16px] font-semibold text-white"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          Moon Room
        </h1>

        <div className="text-[11px] text-white/70 text-right">
          <span>{phaseData.emoji}</span>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide relative z-10">
        
        {/* Current Moon Phase Display */}
        <div className="flex flex-col items-center py-6">
          <MoonVisualization phase={phase} size={120} />
          
          <motion.h2 
            className="text-[18px] font-medium text-white mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {phaseData.name}
          </motion.h2>
          
          <p className="text-[12px] text-white/60 mt-1">
            {daysUntilNext === 1 ? '1 day' : `${daysUntilNext} days`} until next phase
          </p>
        </div>

        {/* Phase Info Card */}
        <PhaseInfoCard phase={phase} onShowPrompts={() => setShowPrompts(true)} />

        {/* Gap */}
        <div className="h-4" />

        {/* Monthly Calendar */}
        <MoonCalendar 
          currentDate={new Date()} 
          bloomDates={bloomDates}
          onSelectDate={(date) => onShowToast?.(`Viewing ${date.toLocaleDateString()}`)}
        />

        {/* Phase Blooms */}
        <PhaseBlooms phase={phase} blooms={sampleMoonBlooms} />

        {/* Bottom padding */}
        <div className="h-24" />
      </div>

      {/* Quick Bloom Button */}
      <motion.button
        className="absolute bottom-4 left-4 right-4 py-3.5 rounded-xl flex items-center justify-center gap-2 z-20"
        style={{
          background: 'linear-gradient(135deg, #7C6B9E 0%, #9D8AC4 100%)',
          boxShadow: '0 4px 16px rgba(124,107,158,0.4)',
        }}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleQuickBloom}
      >
        <span className="text-lg">🌙</span>
        <span className="text-[14px] font-semibold text-white">Bloom with the Moon</span>
      </motion.button>

      {/* Prompts Modal */}
      <PromptsModal 
        phase={phase} 
        isOpen={showPrompts} 
        onClose={() => setShowPrompts(false)} 
      />
    </div>
  );
}

