import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Battery, Circle, Plus, Flower2 } from 'lucide-react';
import { DailyBloomEditor } from './DailyBloomEditor';
import { BloomListView } from './BloomListView';
import { MoonRoom } from './MoonRoom';
import { MoodInsights } from './MoodInsights';
import { MemoryGarden } from './MemoryGarden';

// Compact Stat Card Component
function StatCard({ icon, value, label, bgColor, delay = 0 }) {
  return (
    <motion.div
      className="flex-1 rounded-xl flex flex-col items-center justify-center text-center"
      style={{ 
        background: bgColor,
        border: '1px solid rgba(0,0,0,0.05)',
        padding: '12px',
        height: '85px',
      }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3, ease: 'easeOut' }}
      whileHover={{ scale: 1.02, y: -1 }}
    >
      <span className="text-[28px] leading-none">{icon}</span>
      <span className="text-[32px] font-semibold text-[#2D2D2D] leading-tight" style={{ letterSpacing: '-0.02em' }}>{value}</span>
      <span className="text-[11px] text-[#666] font-medium leading-tight">{label}</span>
    </motion.div>
  );
}

// Compact Navigation Card Component
function NavCard({ icon, title, description, gradient, onClick, delay = 0 }) {
  const [ripples, setRipples] = useState([]);

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((prev) => [...prev, { id, x, y }]);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 600);
    onClick?.();
  };

  return (
    <motion.button
      className="rounded-2xl flex flex-col items-center justify-center text-center overflow-hidden relative focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2"
      style={{ 
        background: gradient,
        boxShadow: '0 4px 12px rgba(0,0,0,0.06), 0 2px 4px rgba(0,0,0,0.03)',
        padding: '16px',
        height: '120px',
        minHeight: '44px',
      }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3, ease: 'easeOut' }}
      whileHover={{ 
        scale: 1.03, 
        boxShadow: '0 8px 20px rgba(0,0,0,0.1), 0 4px 8px rgba(0,0,0,0.06)',
      }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
    >
      <span className="text-4xl leading-none">{icon}</span>
      <h3 
        className="text-[17px] font-semibold text-[#2D2D2D] mt-2" 
        style={{ letterSpacing: '-0.02em', lineHeight: '1.2' }}
      >
        {title}
      </h3>
      <p 
        className="text-[12px] text-[#666] mt-1" 
        style={{ lineHeight: '1.3' }}
      >
        {description}
      </p>
      
      {/* Ripple effects */}
      {ripples.map((ripple) => (
        <motion.div
          key={ripple.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: 10,
            height: 10,
            background: 'rgba(244, 194, 211, 0.4)',
            transform: 'translate(-50%, -50%)',
          }}
          initial={{ scale: 0, opacity: 0.6 }}
          animate={{ scale: 15, opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      ))}
    </motion.button>
  );
}

// Compact Floating Action Button
function FloatingActionButton({ onClick }) {
  return (
    <motion.button
      className="absolute w-14 h-14 rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2 z-20"
      style={{
        bottom: '16px',
        right: '16px',
        background: 'linear-gradient(135deg, #FFB6C1 0%, #F4C2D3 50%, #FFD1DC 100%)',
        boxShadow: '0 6px 20px rgba(255,182,193,0.45), 0 3px 10px rgba(0,0,0,0.12)',
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.4, type: 'spring', stiffness: 400, damping: 20 }}
      whileHover={{ 
        scale: 1.08,
        boxShadow: '0 10px 28px rgba(255,182,193,0.55), 0 5px 14px rgba(0,0,0,0.15)',
      }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      aria-label="Create new bloom"
    >
      <Plus className="w-7 h-7 text-white" strokeWidth={2.5} />
    </motion.button>
  );
}

export function JournalModeScreen({ 
  onSwitchToDJ, 
  onShowToast,
  preLinkedMix = null, // Mix pre-linked from DJ mode
  initialScreen = 'home', // Can be set to 'dailyBloom' to open directly
}) {
  const [currentTime, setCurrentTime] = useState('3:42 PM');
  const [currentScreen, setCurrentScreen] = useState(initialScreen);
  const [bloomCount, setBloomCount] = useState(12);
  const [pendingMixLink, setPendingMixLink] = useState(preLinkedMix);
  const [linkedMixCount, setLinkedMixCount] = useState(5);

  // If preLinkedMix is passed, open daily bloom editor directly
  useEffect(() => {
    if (preLinkedMix && initialScreen === 'dailyBloom') {
      setPendingMixLink(preLinkedMix);
    }
  }, [preLinkedMix, initialScreen]);

  // Get greeting based on time of day
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning,';
    if (hour < 17) return 'Good Afternoon,';
    return 'Good Evening,';
  }, []);

  // Get formatted date
  const formattedDate = useMemo(() => {
    const now = new Date();
    return now.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  }, []);

  // Update time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleNewBloom = () => {
    setCurrentScreen('dailyBloom');
  };

  const handleNavigation = (destination) => {
    if (destination === 'Daily Bloom') {
      setCurrentScreen('dailyBloom');
    } else if (destination === 'Memory Garden') {
      setCurrentScreen('memoryGarden');
    } else if (destination === 'Moon Room') {
      setCurrentScreen('moonRoom');
    } else if (destination === 'Mood Insights') {
      setCurrentScreen('moodInsights');
    } else {
      onShowToast?.(`Opening ${destination}...`);
    }
  };

  const handleSaveBloom = (bloomData) => {
    console.log('Saving bloom:', bloomData);
    setBloomCount((prev) => prev + 1);
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
  };

  // Render Daily Bloom Editor
  if (currentScreen === 'dailyBloom') {
    return (
      <DailyBloomEditor
        onBack={() => {
          setPendingMixLink(null);
          handleBackToHome();
        }}
        onSave={(bloomData) => {
          handleSaveBloom(bloomData);
          if (pendingMixLink) {
            setLinkedMixCount((prev) => prev + 1);
          }
          setPendingMixLink(null);
        }}
        onShowToast={onShowToast}
        isFirstEntry={bloomCount === 0}
        preLinkedMix={pendingMixLink}
        initialPrompt={pendingMixLink ? 'What inspired this mix? ✨' : ''}
        initialMoods={pendingMixLink ? ['joyful'] : []}
      />
    );
  }

  // Render Memory Garden
  if (currentScreen === 'memoryGarden') {
    return (
      <MemoryGarden
        onBack={handleBackToHome}
        onShowToast={onShowToast}
        onViewBloom={(bloom) => onShowToast?.(`Viewing: ${bloom.content.substring(0, 30)}...`)}
        onBrowseBlooms={() => setCurrentScreen('bloomList')}
      />
    );
  }

  // Render Bloom List (All Blooms)
  if (currentScreen === 'bloomList') {
    return (
      <BloomListView
        onBack={handleBackToHome}
        onShowToast={onShowToast}
        onCreateBloom={() => setCurrentScreen('dailyBloom')}
      />
    );
  }

  // Render Moon Room
  if (currentScreen === 'moonRoom') {
    return (
      <MoonRoom
        onBack={handleBackToHome}
        onShowToast={onShowToast}
        onCreateBloom={(data) => {
          // Could pre-fill the editor with moon phase data
          setCurrentScreen('dailyBloom');
        }}
      />
    );
  }

  // Render Mood Insights
  if (currentScreen === 'moodInsights') {
    return (
      <MoodInsights
        onBack={handleBackToHome}
        onShowToast={onShowToast}
        onCreateBloom={() => setCurrentScreen('dailyBloom')}
      />
    );
  }

  // Render Journal Home Screen
  return (
    <div 
      className="absolute inset-0 w-full h-full flex flex-col overflow-hidden" 
      style={{ 
        borderRadius: '16px', 
        background: 'linear-gradient(180deg, #FFF0F5 0%, #FFF5EE 60%, #FFFAF8 100%)',
      }}
    >
      {/* Subtle texture overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Status Bar - 36px */}
      <div className="flex items-center justify-between px-4 flex-shrink-0 relative z-10" style={{ height: '36px' }}>
        <div className="flex items-center gap-2">
          <Moon className="w-3.5 h-3.5 text-gray-500" strokeWidth={2} />
          <span className="text-[10px] text-gray-500 font-medium">Waxing Gibbous</span>
        </div>
        <div className="text-sm font-bold text-gray-700 tracking-wide">{currentTime}</div>
        <div className="flex items-center gap-1.5">
          <motion.div
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Circle className="w-2.5 h-2.5 text-green-500 fill-green-500" />
          </motion.div>
          <Battery className="w-4 h-4 text-gray-500" strokeWidth={2} />
          <span className="text-[11px] text-gray-500 font-semibold">78%</span>
        </div>
      </div>

      {/* Main Content Area - NO SCROLL */}
      <div className="flex-1 flex flex-col relative z-10" style={{ padding: '0 20px' }}>
        
        {/* Welcome Header - 90px */}
        <motion.div 
          className="flex-shrink-0"
          style={{ height: '90px', paddingTop: '12px', paddingBottom: '8px' }}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <p 
            className="font-medium" 
            style={{ 
              fontSize: '22px', 
              color: '#2D2D2D', 
              lineHeight: '1.2', 
              letterSpacing: '-0.01em',
              marginBottom: '2px',
            }}
          >
            {greeting}
          </p>
          <h1 
            className="font-semibold flex items-center"
            style={{ 
              fontSize: '26px', 
              color: '#FFB6C1', 
              lineHeight: '1.2', 
              letterSpacing: '-0.02em',
              gap: '6px',
            }}
          >
            Beautiful Soul <span style={{ fontSize: '24px' }}>🌸</span>
          </h1>
          <p 
            className="flex items-center"
            style={{ 
              fontSize: '13px', 
              color: '#666', 
              lineHeight: '1.4',
              marginTop: '4px',
              gap: '6px',
            }}
          >
            <span>{formattedDate}</span>
            <span style={{ color: '#999' }}>•</span>
            <span className="flex items-center gap-1">
              <span style={{ fontSize: '14px' }}>🌙</span>
              <span>Waxing Gibbous</span>
            </span>
          </p>
        </motion.div>

        {/* Gap: 12px */}
        <div className="flex-shrink-0" style={{ height: '12px' }} />

        {/* Quick Stats Cards - 85px */}
        <div className="flex flex-shrink-0" style={{ gap: '12px', height: '85px' }}>
          <StatCard 
            icon="🌸" 
            value={String(bloomCount)} 
            label="Blooms Created" 
            bgColor="rgba(255,182,193,0.12)"
            delay={0.08}
          />
          <StatCard 
            icon="📅" 
            value="3" 
            label="This Week" 
            bgColor="rgba(230,230,250,0.15)"
            delay={0.12}
          />
          <StatCard 
            icon="🎵" 
            value={String(linkedMixCount)} 
            label="Linked Mixes" 
            bgColor="rgba(232,213,183,0.15)"
            delay={0.16}
          />
        </div>

        {/* Gap: 16px */}
        <div className="flex-shrink-0" style={{ height: '16px' }} />

        {/* Main Navigation Cards - 2x2 Grid, 252px total (120px × 2 + 12px gap) */}
        <div 
          className="grid grid-cols-2 flex-shrink-0"
          style={{ gap: '12px', height: '252px' }}
        >
          <NavCard
            icon="🌸"
            title="Daily Bloom"
            description="Journal your thoughts"
            gradient="linear-gradient(135deg, rgba(255,182,193,0.2) 0%, rgba(255,240,245,0.35) 100%)"
            onClick={() => handleNavigation('Daily Bloom')}
            delay={0.15}
          />
          <NavCard
            icon="🌙"
            title="Moon Room"
            description="Track lunar phases"
            gradient="linear-gradient(135deg, rgba(230,230,250,0.25) 0%, rgba(245,245,255,0.35) 100%)"
            onClick={() => handleNavigation('Moon Room')}
            delay={0.19}
          />
          <NavCard
            icon="🏛️"
            title="Memory Garden"
            description="Archive & reflect"
            gradient="linear-gradient(135deg, rgba(255,245,238,0.35) 0%, rgba(255,250,245,0.45) 100%)"
            onClick={() => handleNavigation('Memory Garden')}
            delay={0.23}
          />
          <NavCard
            icon="💗"
            title="Mood Insights"
            description="Track your feelings"
            gradient="linear-gradient(135deg, rgba(255,218,185,0.2) 0%, rgba(255,245,238,0.35) 100%)"
            onClick={() => handleNavigation('Mood Insights')}
            delay={0.27}
          />
        </div>

        {/* Remaining space for FAB clearance */}
      </div>

      {/* Floating Action Button */}
      <FloatingActionButton onClick={handleNewBloom} />
    </div>
  );
}

