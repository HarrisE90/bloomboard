import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Heart, Download, TrendingUp, PieChart, Lightbulb, BookOpen } from 'lucide-react';

// Mood definitions with colors
const moodData = {
  peaceful: { emoji: '😌', label: 'Peaceful', color: '#87CEEB', bgColor: 'rgba(135,206,235,0.2)' },
  joyful: { emoji: '😊', label: 'Joyful', color: '#FFD700', bgColor: 'rgba(255,215,0,0.2)' },
  neutral: { emoji: '😐', label: 'Neutral', color: '#A0A0A0', bgColor: 'rgba(160,160,160,0.2)' },
  melancholy: { emoji: '😔', label: 'Melancholy', color: '#9370DB', bgColor: 'rgba(147,112,219,0.2)' },
  frustrated: { emoji: '😤', label: 'Frustrated', color: '#FF6B6B', bgColor: 'rgba(255,107,107,0.2)' },
};

// Sample mood log data
const sampleMoodLogs = [
  { id: '1', mood: 'joyful', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
  { id: '2', mood: 'peaceful', timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString() },
  { id: '3', mood: 'joyful', timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '4', mood: 'neutral', timestamp: new Date(Date.now() - 1.5 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '5', mood: 'peaceful', timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '6', mood: 'melancholy', timestamp: new Date(Date.now() - 2.5 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '7', mood: 'joyful', timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '8', mood: 'peaceful', timestamp: new Date(Date.now() - 3.5 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '9', mood: 'joyful', timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '10', mood: 'frustrated', timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '11', mood: 'neutral', timestamp: new Date(Date.now() - 5.5 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '12', mood: 'peaceful', timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString() },
];

// Sample bloom counts by mood
const bloomsByMood = {
  peaceful: 12,
  joyful: 8,
  neutral: 5,
  melancholy: 3,
  frustrated: 2,
};

// Time Range Selector
function TimeRangeSelector({ value, onChange }) {
  const ranges = ['Week', 'Month', 'Year'];
  
  return (
    <div className="flex bg-white/20 rounded-full p-0.5">
      {ranges.map((range) => (
        <motion.button
          key={range}
          className="px-3 py-1 rounded-full text-[11px] font-medium transition-all"
          style={{
            backgroundColor: value === range ? 'white' : 'transparent',
            color: value === range ? '#2D2D2D' : 'white',
          }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onChange(range)}
        >
          {range}
        </motion.button>
      ))}
    </div>
  );
}

// Current Mood Widget
function CurrentMoodWidget({ onSelectMood, lastMood }) {
  const [selectedMood, setSelectedMood] = useState(null);
  const [showHeartbeat, setShowHeartbeat] = useState(false);

  const handleMoodSelect = (moodId) => {
    setSelectedMood(moodId);
    setShowHeartbeat(true);
    setTimeout(() => setShowHeartbeat(false), 1000);
    onSelectMood?.(moodId);
  };

  return (
    <motion.div
      className="mx-4 rounded-2xl p-4 bg-white/95"
      style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <p className="text-[14px] font-medium text-[#2D2D2D] mb-3 text-center">
        How are you feeling right now?
      </p>
      
      <div className="flex justify-between gap-1">
        {Object.entries(moodData).map(([id, mood]) => {
          const isSelected = selectedMood === id;
          return (
            <motion.button
              key={id}
              className="flex flex-col items-center gap-1 flex-1"
              whileTap={{ scale: 0.95 }}
              onClick={() => handleMoodSelect(id)}
            >
              <motion.div
                className="w-11 h-11 rounded-full flex items-center justify-center text-xl transition-all"
                style={{
                  backgroundColor: isSelected ? mood.color : '#f5f5f5',
                  boxShadow: isSelected ? `0 4px 12px ${mood.color}60` : 'none',
                }}
                animate={isSelected && showHeartbeat ? {
                  scale: [1, 1.2, 1, 1.15, 1],
                } : {}}
                transition={{ duration: 0.6 }}
              >
                {mood.emoji}
              </motion.div>
              <span 
                className="text-[9px] font-medium"
                style={{ color: isSelected ? mood.color : '#999' }}
              >
                {mood.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      {selectedMood && (
        <motion.p
          className="text-[11px] text-center text-green-600 mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          ✓ Mood logged
        </motion.p>
      )}
    </motion.div>
  );
}

// Mood Trends Chart (improved visual with responsive container)
function MoodTrendsChart({ moodLogs, timeRange }) {
  // Group logs by day and get mood for each
  const chartData = useMemo(() => {
    const days = timeRange === 'Week' ? 7 : timeRange === 'Month' ? 30 : 365;
    const now = new Date();
    const data = [];
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now - i * 24 * 60 * 60 * 1000);
      const dateStr = date.toISOString().split('T')[0];
      const dayLogs = moodLogs.filter(log => 
        log.timestamp.startsWith(dateStr)
      );
      
      // Get the most recent mood for that day
      const mood = dayLogs.length > 0 ? dayLogs[0].mood : null;
      data.push({
        date: dateStr,
        dayLabel: date.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 2),
        mood,
      });
    }
    
    return timeRange === 'Week' ? data : data.slice(-7);
  }, [moodLogs, timeRange]);

  // Map moods to Y positions (percentages)
  const moodOrder = ['joyful', 'peaceful', 'neutral', 'melancholy', 'frustrated'];
  const getMoodY = (mood) => {
    const index = moodOrder.indexOf(mood);
    return index >= 0 ? 15 + index * 17.5 : 50; // Evenly space from 15% to 85%
  };

  // Calculate dynamic height based on data points
  const chartHeight = useMemo(() => {
    const dataPoints = chartData.length;
    if (dataPoints > 20) return 140; // More data = taller chart
    if (dataPoints > 10) return 130;
    return 120; // Default height
  }, [chartData.length]);

  return (
    <motion.div
      className="mx-4 rounded-2xl p-4 bg-white/95"
      style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <div className="flex items-center gap-2 mb-3">
        <TrendingUp className="w-4 h-4 text-pink-500" />
        <h3 className="text-[14px] font-semibold text-[#2D2D2D]">Mood Trends</h3>
      </div>

      {/* Chart Container with Responsive Height */}
      <div className="flex gap-2" style={{ minHeight: `${chartHeight}px` }}>
        {/* Y-axis labels */}
        <div 
          className="flex flex-col justify-between flex-shrink-0"
          style={{ 
            width: '24px',
            paddingTop: '2px',
            paddingBottom: '18px', // Account for x-axis labels
          }}
        >
          {moodOrder.map((mood) => (
            <div key={mood} className="flex items-center justify-center" style={{ height: '20px' }}>
              <span className="text-sm leading-none">{moodData[mood].emoji}</span>
            </div>
          ))}
        </div>

        {/* Chart Area - Responsive Container */}
        <div 
          className="flex-1 relative bg-gradient-to-b from-gray-50 to-gray-100 rounded-xl overflow-hidden"
          style={{ 
            height: `${chartHeight}px`,
            width: '100%',
            minWidth: 0, // Allow flex shrinking
            boxSizing: 'border-box',
          }}
        >
          {/* Horizontal grid lines */}
          <div 
            className="absolute flex flex-col justify-between"
            style={{
              top: '12px',
              bottom: '20px',
              left: '8px',
              right: '8px',
            }}
          >
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="border-t border-gray-200/50" style={{ width: '100%' }} />
            ))}
          </div>

          {/* SVG Chart - Properly sized */}
          <svg 
            className="absolute" 
            style={{
              top: '12px',
              bottom: '20px',
              left: '8px',
              right: '8px',
              width: 'calc(100% - 16px)',
              height: `calc(100% - 32px)`,
            }}
            viewBox="0 0 100 100" 
            preserveAspectRatio="none"
          >
            {/* Connection lines with gradient */}
            {chartData.map((point, i) => {
              if (!point.mood || i === 0) return null;
              const prevPoint = chartData[i - 1];
              if (!prevPoint?.mood) return null;
              
              const x1 = ((i - 1) / (chartData.length - 1)) * 100;
              const x2 = (i / (chartData.length - 1)) * 100;
              const y1 = getMoodY(prevPoint.mood);
              const y2 = getMoodY(point.mood);
              
              return (
                <line
                  key={`line-${i}`}
                  x1={`${x1}%`}
                  y1={`${y1}%`}
                  x2={`${x2}%`}
                  y2={`${y2}%`}
                  stroke="url(#lineGradient)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              );
            })}
            
            {/* Gradient definition */}
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFB6C1" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#DDA0DD" stopOpacity="0.8" />
              </linearGradient>
            </defs>
          </svg>

          {/* Data Points (positioned absolutely within proper bounds) */}
          <div 
            className="absolute"
            style={{
              top: '12px',
              bottom: '20px',
              left: '8px',
              right: '8px',
              width: 'calc(100% - 16px)',
              height: `calc(100% - 32px)`,
              pointerEvents: 'none',
            }}
          >
            {chartData.map((point, i) => {
              if (!point.mood) return null;
              const x = (i / (chartData.length - 1)) * 100;
              const y = getMoodY(point.mood);
              const color = moodData[point.mood].color;
              
              return (
                <motion.div
                  key={`point-${i}`}
                  className="absolute rounded-full"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    transform: 'translate(-50%, -50%)',
                    width: '14px',
                    height: '14px',
                    backgroundColor: color,
                    border: '2px solid white',
                    boxShadow: `0 2px 6px ${color}60`,
                    pointerEvents: 'auto',
                  }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                  whileHover={{ scale: 1.2 }}
                />
              );
            })}
          </div>

          {/* X-axis labels - Fixed at bottom */}
          <div 
            className="absolute bottom-0 left-0 right-0 flex justify-between"
            style={{ 
              paddingLeft: '8px', 
              paddingRight: '8px', 
              paddingBottom: '2px',
              height: '18px',
            }}
          >
            {chartData.map((point, i) => (
              <span 
                key={i} 
                className="text-[9px] text-gray-400 font-medium flex-1 text-center"
              >
                {point.dayLabel}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Mood Distribution
function MoodDistribution({ moodLogs }) {
  const distribution = useMemo(() => {
    const counts = { peaceful: 0, joyful: 0, neutral: 0, melancholy: 0, frustrated: 0 };
    moodLogs.forEach(log => {
      if (counts[log.mood] !== undefined) {
        counts[log.mood]++;
      }
    });
    
    const total = moodLogs.length || 1;
    return Object.entries(counts).map(([mood, count]) => ({
      mood,
      count,
      percentage: Math.round((count / total) * 100),
      ...moodData[mood],
    })).sort((a, b) => b.count - a.count);
  }, [moodLogs]);

  const topMood = distribution[0];

  return (
    <motion.div
      className="mx-4 rounded-2xl p-4 bg-white/95"
      style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="flex items-center gap-2 mb-3">
        <PieChart className="w-4 h-4 text-pink-500" />
        <h3 className="text-[14px] font-semibold text-[#2D2D2D]">Mood Distribution</h3>
      </div>

      {/* Bar Chart */}
      <div className="space-y-2">
        {distribution.slice(0, 3).map((item) => (
          <div key={item.mood} className="flex items-center gap-2">
            <span className="text-lg w-6">{item.emoji}</span>
            <div className="flex-1 h-5 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ 
                  backgroundColor: item.color,
                  boxShadow: item.mood === topMood.mood ? `0 0 10px ${item.color}` : 'none',
                }}
                initial={{ width: 0 }}
                animate={{ width: `${item.percentage}%` }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
            </div>
            <span className="text-[12px] font-medium text-[#666] w-10 text-right">
              {item.percentage}%
            </span>
          </div>
        ))}
      </div>

      {topMood.count > 0 && (
        <p className="text-[11px] text-center text-[#666] mt-3">
          You felt <span className="font-medium" style={{ color: topMood.color }}>{topMood.label}</span> {topMood.percentage}% of the time
        </p>
      )}
    </motion.div>
  );
}

// Pattern Insights
function PatternInsights({ moodLogs }) {
  const insights = useMemo(() => {
    // Generate simple insights based on mood patterns
    const morningMoods = moodLogs.filter(log => {
      const hour = new Date(log.timestamp).getHours();
      return hour >= 6 && hour < 12;
    });
    
    const peacefulMornings = morningMoods.filter(m => m.mood === 'peaceful').length;
    const peacefulRatio = morningMoods.length > 0 ? peacefulMornings / morningMoods.length : 0;
    
    const joyfulCount = moodLogs.filter(m => m.mood === 'joyful').length;
    const totalCount = moodLogs.length;
    
    const generatedInsights = [];
    
    if (peacefulRatio > 0.4) {
      generatedInsights.push({
        icon: '🌅',
        text: 'You tend to feel Peaceful in the mornings',
      });
    }
    
    if (joyfulCount / totalCount > 0.3) {
      generatedInsights.push({
        icon: '✨',
        text: 'Joy appears frequently in your emotional garden',
      });
    }
    
    generatedInsights.push({
      icon: '🎵',
      text: 'Your mood improves on days you create DJ mixes',
    });
    
    return generatedInsights.slice(0, 3);
  }, [moodLogs]);

  return (
    <motion.div
      className="mx-4 rounded-2xl p-4 bg-white/95"
      style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="flex items-center gap-2 mb-3">
        <Lightbulb className="w-4 h-4 text-yellow-500" />
        <h3 className="text-[14px] font-semibold text-[#2D2D2D]">Pattern Insights</h3>
      </div>

      <div className="space-y-2">
        {insights.map((insight, i) => (
          <motion.div
            key={i}
            className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.1 }}
          >
            <span className="text-lg">{insight.icon}</span>
            <span className="text-[12px] text-[#444]">{insight.text}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// Blooms by Mood
function BloomsByMood({ bloomsByMood, onSelectMood }) {
  return (
    <motion.div
      className="mx-4 rounded-2xl p-4 bg-white/95"
      style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <div className="flex items-center gap-2 mb-3">
        <BookOpen className="w-4 h-4 text-pink-500" />
        <h3 className="text-[14px] font-semibold text-[#2D2D2D]">Blooms by Mood</h3>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {Object.entries(moodData).map(([id, mood]) => {
          const count = bloomsByMood[id] || 0;
          return (
            <motion.button
              key={id}
              className="flex-shrink-0 flex flex-col items-center p-3 rounded-xl"
              style={{ backgroundColor: mood.bgColor, minWidth: '70px' }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectMood?.(id)}
            >
              <span className="text-2xl">{mood.emoji}</span>
              <span className="text-[14px] font-bold mt-1" style={{ color: mood.color }}>
                {count}
              </span>
              <span className="text-[9px] text-[#666]">blooms</span>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}

// Mood Prompt Card
function MoodPromptCard({ dominantMood, onTap }) {
  const prompts = {
    joyful: { text: "What's bringing you joy?", icon: '✨' },
    peaceful: { text: "What peace have you found?", icon: '🌿' },
    neutral: { text: "What patterns do you notice?", icon: '🔍' },
    melancholy: { text: "What needs tending?", icon: '🌱' },
    frustrated: { text: "What's asking for release?", icon: '💨' },
  };

  const prompt = prompts[dominantMood] || prompts.neutral;

  return (
    <motion.button
      className="mx-4 rounded-2xl p-4 text-left"
      style={{
        background: 'linear-gradient(135deg, rgba(255,182,193,0.9) 0%, rgba(255,218,185,0.9) 100%)',
        boxShadow: '0 4px 20px rgba(255,182,193,0.3)',
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      onClick={onTap}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[12px] text-white/80 font-medium">Reflect on this...</p>
          <p className="text-[15px] font-semibold text-white mt-1">
            {prompt.text} {prompt.icon}
          </p>
        </div>
        <span className="text-3xl opacity-30">{moodData[dominantMood]?.emoji || '💗'}</span>
      </div>
    </motion.button>
  );
}

// Empty State
function EmptyState({ onLogMood }) {
  return (
    <motion.div
      className="flex-1 flex flex-col items-center justify-center px-8 text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Heart to flower illustration */}
      <div className="relative w-28 h-28 mb-4">
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-6xl">💗</span>
        </motion.div>
        <motion.div
          className="absolute -top-2 -right-2"
          animate={{ opacity: [0, 1, 0], y: [0, -10, -20] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        >
          <span className="text-2xl">🌸</span>
        </motion.div>
      </div>
      
      <h3 className="text-[18px] font-semibold text-white mb-2">
        Start tracking your emotional garden
      </h3>
      <p className="text-[14px] text-white/80 mb-5">
        Track moods over time to discover patterns and nurture your wellbeing.
      </p>
      
      <motion.button
        className="px-6 py-3 rounded-xl text-[14px] font-semibold bg-white text-pink-500"
        style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onLogMood}
      >
        Log your first mood 💗
      </motion.button>
    </motion.div>
  );
}

// Main Mood Insights Component
export function MoodInsights({ onBack, onShowToast, onCreateBloom }) {
  const [timeRange, setTimeRange] = useState('Week');
  const [moodLogs, setMoodLogs] = useState(sampleMoodLogs);
  
  const dominantMood = useMemo(() => {
    const counts = {};
    moodLogs.forEach(log => {
      counts[log.mood] = (counts[log.mood] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'neutral';
  }, [moodLogs]);

  const handleLogMood = (mood) => {
    const newLog = {
      id: String(Date.now()),
      mood,
      timestamp: new Date().toISOString(),
    };
    setMoodLogs([newLog, ...moodLogs]);
    onShowToast?.(`Mood logged: ${moodData[mood].label} ${moodData[mood].emoji}`);
  };

  const handleExport = () => {
    onShowToast?.('Mood report exported ✨');
  };

  const handlePromptTap = () => {
    onShowToast?.('Opening journal with prompt...');
    onCreateBloom?.();
  };

  const hasData = moodLogs.length > 0;

  return (
    <div 
      className="absolute inset-0 w-full h-full flex flex-col overflow-hidden"
      style={{ 
        borderRadius: '16px', 
        background: 'linear-gradient(180deg, #FFDAB9 0%, #FFB6C1 100%)',
      }}
    >
      {/* Header */}
      <div 
        className="flex items-center justify-between px-4 flex-shrink-0 relative z-20"
        style={{ height: '60px' }}
      >
        <motion.button
          className="flex items-center gap-1 text-[14px] text-white font-medium"
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </motion.button>
        
        <div className="flex items-center gap-1.5">
          <Heart className="w-4 h-4 text-white" fill="white" />
          <h1 className="text-[16px] font-semibold text-white">Mood Insights</h1>
        </div>

        <TimeRangeSelector value={timeRange} onChange={setTimeRange} />
      </div>

      {/* Content */}
      {!hasData ? (
        <EmptyState onLogMood={() => handleLogMood('neutral')} />
      ) : (
        <div className="flex-1 overflow-y-auto scrollbar-hide pb-20">
          <div className="flex flex-col gap-3 py-3">
            {/* Current Mood Widget */}
            <CurrentMoodWidget 
              onSelectMood={handleLogMood}
              lastMood={moodLogs[0]?.mood}
            />

            {/* Mood Trends Chart */}
            <MoodTrendsChart moodLogs={moodLogs} timeRange={timeRange} />

            {/* Mood Distribution */}
            <MoodDistribution moodLogs={moodLogs} />

            {/* Pattern Insights */}
            <PatternInsights moodLogs={moodLogs} />

            {/* Blooms by Mood */}
            <BloomsByMood 
              bloomsByMood={bloomsByMood}
              onSelectMood={(mood) => onShowToast?.(`Viewing ${moodData[mood].label} blooms...`)}
            />

            {/* Mood Prompt */}
            <MoodPromptCard 
              dominantMood={dominantMood}
              onTap={handlePromptTap}
            />
          </div>
        </div>
      )}

      {/* Export Button */}
      {hasData && (
        <motion.button
          className="absolute bottom-4 left-4 right-4 py-3.5 rounded-xl flex items-center justify-center gap-2 z-20 bg-white"
          style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.1)' }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={handleExport}
        >
          <Download className="w-4 h-4 text-pink-500" />
          <span className="text-[14px] font-semibold text-pink-500">Export Mood Report</span>
        </motion.button>
      )}
    </div>
  );
}

