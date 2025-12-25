import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { WaveformVisualization } from './WaveformVisualization';
import { SampleLibraryScreen } from './SampleLibraryScreen';
import { JournalModeScreen } from '../journal/JournalModeScreen';
import { MenuOverlay } from './MenuOverlay';
import { Toast } from '../shared/Toast';
import { PetalPad } from './PetalPad';
import { RotaryKnob } from './RotaryKnob';
import { CircleButton } from './CircleButton';
import { ModeButton } from './ModeButton';
import { Volume2, Music, Zap, Power, ChevronLeft, ChevronRight, BookOpen, Disc } from 'lucide-react';

// Ripple effect component for touch feedback
function Ripple({ x, y, color = 'rgba(255, 255, 255, 0.4)' }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: x,
        top: y,
        width: 10,
        height: 10,
        background: color,
        transform: 'translate(-50%, -50%)',
      }}
      initial={{ scale: 0, opacity: 0.8 }}
      animate={{ scale: 8, opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    />
  );
}

export function BloomboardDevice({
  activePads,
  togglePad,
  knobValues,
  setKnobValues,
  deviceMode = 'dj',
  onSwitchMode,
  currentScreen,
  onShowSampleLibrary,
  onShowMainView,
  onShowSettings,
  onSelectSample,
  isMenuOpen,
  onOpenMenu,
  onCloseMenu,
  onButtonPress,
  onShowToast,
  toast,
  onCloseToast,
}) {
  const updateKnob = (index, value) => {
    const newValues = [...knobValues];
    newValues[index] = value;
    setKnobValues(newValues);
  };

  // Different glow colors for each pad in flower arrangement (center + 4 petals)
  const padColors = [
    { rgb: '255, 245, 238', hex: '#FFF5EE' }, // Cream - Center
    { rgb: '244, 194, 211', hex: '#F4C2D3' }, // Pink - Top
    { rgb: '232, 213, 183', hex: '#E8D5B7' }, // Gold - Right
    { rgb: '212, 188, 219', hex: '#D4BCDB' }, // Lavender - Bottom
    { rgb: '255, 182, 193', hex: '#FFB6C1' }, // Light Pink - Left
  ];

  // Calculate positions for flower arrangement: 1 center + 4 petals around it
  const circleRadius = 110; // Distance from center for outer pads (increased to prevent overlap)
  const padPositions = [
    // Center pad
    { x: 0, y: 0, isCenter: true },
    // 4 outer petals arranged in a circle (cross pattern)
    { x: 0, y: -circleRadius, angle: 0 },           // Top
    { x: circleRadius, y: 0, angle: 90 },            // Right
    { x: 0, y: circleRadius, angle: 180 },          // Bottom
    { x: -circleRadius, y: 0, angle: 270 },         // Left
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative"
    >
      {/* Device Shadow (underneath) */}
      <div
        className="absolute left-1/2 -translate-x-1/2 rounded-[48px]"
        style={{
          width: '100%',
          maxWidth: '100%',
          aspectRatio: '4/3',
          top: '20px',
          background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.2) 0%, transparent 70%)',
          filter: 'blur(25px)',
          zIndex: -1,
        }}
      />

      {/* Device Frame - BLUSH PINK */}
      <div
        className="relative rounded-[48px] p-8 bg-[#F4C2D3]"
        style={{
          width: '100%',
          maxWidth: '100%',
          aspectRatio: '4/6.5', // Much taller to accommodate larger screen with all content
          boxShadow: `
            0 2px 6px rgba(255, 220, 230, 0.8) inset,
            0 -2px 6px rgba(220, 160, 180, 0.6) inset,
            0 20px 40px rgba(0, 0, 0, 0.15),
            0 8px 16px rgba(0, 0, 0, 0.1),
            0 0 0 1px rgba(255, 200, 215, 0.3)
          `,
          backgroundImage: `
            repeating-linear-gradient(
              90deg,
              transparent,
              transparent 2px,
              rgba(255, 255, 255, 0.04) 2px,
              rgba(255, 255, 255, 0.04) 4px
            ),
            repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              rgba(255, 255, 255, 0.04) 2px,
              rgba(255, 255, 255, 0.04) 4px
            )
          `,
        }}
      >
        {/* Embossed Bloomboard Logo - Darker & Perfectly Centered */}
        <motion.div 
          className="pointer-events-none select-none"
          style={{
            position: 'absolute',
            top: '18px',
            left: 0,
            right: 0,
            zIndex: 10,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p
            style={{
              fontFamily: "'Great Vibes', 'Parisienne', cursive",
              fontSize: '42px',
              fontWeight: 400,
              letterSpacing: '0.08em',
              textAlign: 'center',
              margin: 0,
              padding: 0,
              whiteSpace: 'nowrap',
              /* Darker dusty mauve rose - like original mockup */
              color: '#C494A5',
              /* Embossed effect with stronger contrast */
              textShadow: `
                -1px -1px 0px rgba(255, 240, 245, 0.4),
                1px 1px 0px rgba(170, 110, 130, 0.75),
                2px 2px 2px rgba(0, 0, 0, 0.28),
                2.5px 2.5px 3px rgba(0, 0, 0, 0.18),
                0px 2px 8px rgba(0, 0, 0, 0.12)
              `,
              /* Sharp and clear text */
              WebkitFontSmoothing: 'antialiased',
              MozOsxFontSmoothing: 'grayscale',
            }}
          >
            Bloomboard
          </p>
        </motion.div>

          {/* Main Content Container */}
          <div className="relative h-full flex flex-col pt-10 pb-6">
            {/* Touchscreen Display */}
          <div 
            className="rounded-3xl overflow-hidden mb-8 relative"
            style={{ 
              height: '580px',
              minHeight: '580px',
              background: 'linear-gradient(135deg, #1a1520 0%, #0f0a12 100%)',
              boxShadow: `
                inset 0 4px 12px rgba(0, 0, 0, 0.8),
                inset 0 1px 3px rgba(0, 0, 0, 0.9),
                inset 0 -2px 6px rgba(40, 30, 35, 0.3),
                0 2px 8px rgba(0, 0, 0, 0.4)
              `,
              border: '2px solid #0a0608',
            }}
          >
            {/* Inner bezel shadow */}
            <div 
              className="absolute inset-0 pointer-events-none rounded-3xl"
              style={{
                boxShadow: 'inset 0 0 20px rgba(0, 0, 0, 0.6)',
                border: '1px solid rgba(255, 255, 255, 0.03)',
              }}
            />
            {/* Render content based on device mode with smooth transitions */}
            <AnimatePresence mode="wait">
              {deviceMode === 'journal' ? (
                <motion.div
                  key="journal-mode"
                  initial={{ x: '100%', opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: '100%', opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                  className="absolute inset-0"
                >
                  <JournalModeScreen 
                    onSwitchToDJ={onSwitchMode}
                    onShowToast={onShowToast}
                  />
                </motion.div>
              ) : currentScreen === 'main' ? (
                <motion.div
                  key="dj-main"
                  initial={{ x: '-100%', opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: '-100%', opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className="absolute inset-0"
                >
                  <WaveformVisualization activePads={activePads} mode={deviceMode} />
                </motion.div>
              ) : (
                <motion.div
                  key="dj-sampleLibrary"
                  initial={{ x: '100%', opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: '100%', opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className="absolute inset-0"
                >
                  <SampleLibraryScreen 
                    onBack={onShowMainView}
                    onSelectSample={onSelectSample}
                    activePadIndex={activePads.findIndex(p => p)}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Menu Overlay - Rendered on screen */}
            <MenuOverlay
              isOpen={isMenuOpen}
              onClose={onCloseMenu}
              onOpenSampleLibrary={onShowSampleLibrary}
              onOpenSettings={onShowSettings}
              onShowToast={onShowToast}
            />

            {/* Toast Notification - Rendered on screen */}
            {toast && (
              <div className="absolute inset-0 pointer-events-none z-[60] flex items-start justify-center pt-3">
                <div className="pointer-events-auto">
                  <Toast
                    message={toast.message}
                    icon={toast.icon}
                    isVisible={toast.isVisible}
                    onClose={onCloseToast}
                  />
                </div>
              </div>
            )}
            
            {/* Screen surface reflection */}
            <div 
              className="absolute inset-0 pointer-events-none rounded-3xl z-50"
              style={{
                background: `
                  linear-gradient(
                    165deg,
                    rgba(255, 255, 255, 0.08) 0%,
                    rgba(255, 255, 255, 0.03) 20%,
                    rgba(255, 255, 255, 0) 40%,
                    rgba(255, 255, 255, 0) 100%
                  )
                `,
              }}
            />
          </div>

          {/* Control Layout */}
          <div className="flex-1 flex gap-6 items-center px-4">
            {/* Left Side - Knobs and Navigation Buttons */}
            <div className="flex flex-col justify-center gap-7">
              {/* Rotary Knobs - 28px spacing */}
              <motion.div 
                className="flex flex-col items-center gap-2"
                animate={{ opacity: deviceMode === 'journal' ? 0.5 : 1 }}
                transition={{ duration: 0.3 }}
              >
                <RotaryKnob
                  value={knobValues[0]}
                  onChange={(v) => deviceMode === 'dj' && updateKnob(0, v)}
                  color="#E8D5B7"
                  label="Gain"
                />
                <span className="text-[12px] text-[#A88A98] uppercase tracking-wider font-medium">Gain</span>
              </motion.div>
              <motion.div 
                className="flex flex-col items-center gap-2"
                animate={{ opacity: deviceMode === 'journal' ? 0.5 : 1 }}
                transition={{ duration: 0.3 }}
              >
                <RotaryKnob
                  value={knobValues[1]}
                  onChange={(v) => deviceMode === 'dj' && updateKnob(1, v)}
                  color="#E8D5B7"
                  label="Tone"
                />
                <span className="text-[12px] text-[#A88A98] uppercase tracking-wider font-medium">Tone</span>
              </motion.div>
              <motion.div 
                className="flex flex-col items-center gap-2"
                animate={{ opacity: deviceMode === 'journal' ? 0.5 : 1 }}
                transition={{ duration: 0.3 }}
              >
                <RotaryKnob
                  value={knobValues[2]}
                  onChange={(v) => deviceMode === 'dj' && updateKnob(2, v)}
                  color="#E8D5B7"
                  label="Mix"
                />
                <span className="text-[12px] text-[#A88A98] uppercase tracking-wider font-medium">Mix</span>
              </motion.div>

              {/* Navigation Buttons - 48px below Mix knob */}
              <div className="flex flex-col items-center gap-4 mt-12">
                <NavigationButton icon={ChevronLeft} label="MENU" onClick={onOpenMenu} />
                <NavigationButton icon={ChevronRight} label="SELECT" />
              </div>
            </div>

            {/* Center - Petal Pads in Flower Bloom Arrangement (1 center + 4 around) */}
            <motion.div 
              className="flex-1 flex items-center justify-center"
              animate={{
                opacity: deviceMode === 'journal' ? 0.5 : 1,
              }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative" style={{ width: '320px', height: '320px' }}>
                {/* 5 Pads: 1 Center + 4 Petals arranged around it */}
                {padPositions.map((pos, index) => (
                  <div
                    key={index}
                    className="absolute"
                    style={{
                      left: '50%',
                      top: '50%',
                      transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))`,
                      zIndex: pos.isCenter ? 10 : 1, // Center pad on top
                    }}
                  >
                    <PetalPad
                      active={deviceMode === 'dj' && activePads[index]}
                      onClick={() => deviceMode === 'dj' && togglePad(index)}
                      glowColor={padColors[index]}
                      padNumber={index + 1}
                      isCenter={pos.isCenter}
                    />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Side - Control Buttons - 24px spacing */}
            <div className="flex flex-col justify-center gap-6">
              <div className="flex flex-col items-center gap-2">
                <CircleButton icon={Power} label="Power" onClick={() => onButtonPress?.('power')} />
                <span className="text-[10px] text-[#A88A98] uppercase tracking-wider font-medium">Power</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <CircleButton icon={Volume2} label="Volume" onClick={() => onButtonPress?.('volume')} />
                <span className="text-[10px] text-[#A88A98] uppercase tracking-wider font-medium">Volume</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <CircleButton icon={Music} label="Music" onClick={onShowSampleLibrary} />
                <span className="text-[10px] text-[#A88A98] uppercase tracking-wider font-medium">Music</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <CircleButton icon={Zap} label="FX" onClick={() => onButtonPress?.('fx')} />
                <span className="text-[10px] text-[#A88A98] uppercase tracking-wider font-medium">FX</span>
              </div>
              {/* Mode Switch Button - 5th button */}
              <div className="flex flex-col items-center gap-2">
                <ModeButton 
                  deviceMode={deviceMode} 
                  onClick={() => onButtonPress?.('modeSwitch')} 
                />
                <span className="text-[10px] text-[#A88A98] uppercase tracking-wider font-medium">
                  {deviceMode === 'journal' ? 'DJ Mode' : 'Journal'}
                </span>
              </div>
            </div>
          </div>

          {/* Speaker Grilles at Bottom Edge - 60px from bottom */}
          <div className="flex justify-center gap-12 mt-auto mb-2">
            <SpeakerGrille isPlaying={deviceMode === 'dj' && activePads.some(Boolean)} />
            <SpeakerGrille isPlaying={deviceMode === 'dj' && activePads.some(Boolean)} />
          </div>
        </div>

        {/* Port Cluster - Lower Left Corner */}
        <div 
          className="absolute flex gap-5 items-end"
          style={{
            bottom: '80px',
            left: '60px',
          }}
        >
          {/* 1. MIC IN Port */}
          <div className="flex flex-col items-center gap-1">
            <div 
              className="relative rounded-full flex items-center justify-center"
              style={{
                width: '16px',
                height: '16px',
                background: 'linear-gradient(135deg, #E8C8A0, #D4AF8C, #C09A78)',
                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.25), 0 2px 4px rgba(0,0,0,0.15)',
              }}
            >
              {/* Microphone icon */}
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <rect x="4" y="1" width="2" height="4" rx="1" fill="#6B5A4A" />
                <path d="M2.5 4.5C2.5 5.88 3.62 7 5 7C6.38 7 7.5 5.88 7.5 4.5" stroke="#6B5A4A" strokeWidth="0.8" strokeLinecap="round" />
                <line x1="5" y1="7" x2="5" y2="8.5" stroke="#6B5A4A" strokeWidth="0.8" />
                <line x1="3.5" y1="8.5" x2="6.5" y2="8.5" stroke="#6B5A4A" strokeWidth="0.8" strokeLinecap="round" />
              </svg>
            </div>
            <span className="text-[7px] font-medium uppercase tracking-wide text-gray-400">
              MIC IN
            </span>
          </div>

          {/* 2. USB-C Port (middle) */}
          <div className="flex flex-col items-center gap-1">
            <div 
              className="relative rounded-full flex items-center justify-center"
              style={{
                width: '20px',
                height: '10px',
                background: 'linear-gradient(180deg, #3a3a3a, #2a2a2a, #1a1a1a)',
                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.8), 0 2px 4px rgba(0,0,0,0.15)',
                borderRadius: '5px',
              }}
            >
              {/* Inner recess */}
              <div 
                className="absolute rounded-sm"
                style={{
                  width: '14px',
                  height: '4px',
                  background: '#0a0a0a',
                  boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.9)',
                  borderRadius: '2px',
                }}
              />
            </div>
            <span className="text-[7px] font-medium uppercase tracking-wide text-gray-400">
              USB-C
            </span>
          </div>

          {/* 3. Headphone Jack */}
          <div className="flex flex-col items-center gap-1">
            <div 
              className="relative rounded-full flex items-center justify-center"
              style={{
                width: '14px',
                height: '14px',
                background: 'radial-gradient(circle, #2a2a2a, #1a1a1a, #0a0a0a)',
                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.9), 0 2px 4px rgba(0,0,0,0.15)',
              }}
            >
              {/* Inner black circle */}
              <div 
                className="absolute rounded-full"
                style={{
                  width: '8px',
                  height: '8px',
                  background: '#050505',
                  boxShadow: 'inset 0 1px 2px rgba(0,0,0,1)',
                }}
              />
            </div>
            <span className="text-[7px] font-medium uppercase tracking-wide text-gray-400">
              3.5mm
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function NavigationButton({ icon: Icon, label, onClick }) {
  const [ripples, setRipples] = useState([]);
  const [isPressed, setIsPressed] = useState(false);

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
    <div className="flex flex-col items-center gap-2">
      <motion.button
        whileHover={{ scale: 1.05, y: -1 }}
        whileTap={{ scale: 0.92 }}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onMouseLeave={() => setIsPressed(false)}
        onClick={handleClick}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="relative rounded-full flex items-center justify-center overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2"
        style={{
          width: '48px',
          height: '48px',
          minWidth: '44px',
          minHeight: '44px',
          background: 'linear-gradient(145deg, #FFFBF7, #F8F0E8, #F2E8DE)',
          boxShadow: isPressed 
            ? `0 1px 2px rgba(0, 0, 0, 0.2),
               inset 0 3px 6px rgba(0, 0, 0, 0.15)`
            : `0 4px 8px rgba(0, 0, 0, 0.2),
               0 2px 5px rgba(0, 0, 0, 0.15),
               inset 0 2px 3px rgba(255, 255, 255, 0.95),
               inset 0 -2px 3px rgba(210, 190, 170, 0.4)`,
          transform: isPressed ? 'translateY(3px)' : 'translateY(0)',
          transition: 'box-shadow 0.1s ease, transform 0.1s ease',
        }}
        aria-label={label}
      >
        <motion.div
          animate={{ rotate: isPressed ? 0 : 0 }}
          transition={{ duration: 0.1 }}
        >
          <Icon className="w-6 h-6 text-gray-700" strokeWidth={3} />
        </motion.div>
        {ripples.map((ripple) => (
          <Ripple key={ripple.id} x={ripple.x} y={ripple.y} />
        ))}
      </motion.button>
      <span className="text-[11px] text-[#A88A98] uppercase tracking-[0.5px] font-medium select-none">
        {label}
      </span>
    </div>
  );
}

function SpeakerGrille({ isPlaying = true }) {
  return (
    <motion.div 
      className="flex gap-[3px] px-5 py-2.5 rounded-2xl" 
      style={{
        background: 'linear-gradient(180deg, rgba(235,185,205,0.4), rgba(225,175,195,0.5), rgba(215,165,185,0.6))',
        boxShadow: 'inset 0 4px 8px rgba(0,0,0,0.28), inset 0 -3px 4px rgba(255,220,230,0.35), 0 3px 6px rgba(0,0,0,0.12)',
        width: '180px',
        height: '32px',
      }}
      animate={isPlaying ? {
        boxShadow: [
          'inset 0 4px 8px rgba(0,0,0,0.28), inset 0 -3px 4px rgba(255,220,230,0.35), 0 3px 6px rgba(0,0,0,0.12)',
          'inset 0 4px 8px rgba(0,0,0,0.28), inset 0 -3px 4px rgba(255,220,230,0.35), 0 3px 8px rgba(244,194,211,0.3)',
          'inset 0 4px 8px rgba(0,0,0,0.28), inset 0 -3px 4px rgba(255,220,230,0.35), 0 3px 6px rgba(0,0,0,0.12)',
        ]
      } : {}}
      transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      {[...Array(28)].map((_, i) => (
        <motion.div
          key={i}
          className="w-1 h-full rounded-full"
          style={{
            background: 'linear-gradient(180deg, rgba(215,165,185,0.65), rgba(195,145,165,0.8), rgba(185,135,155,0.85))',
            boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.6), 0 1px 2px rgba(255,235,240,0.2)',
          }}
          animate={isPlaying ? {
            scaleY: [1, 0.85 + Math.random() * 0.3, 1],
          } : {}}
          transition={{
            duration: 0.3 + Math.random() * 0.2,
            repeat: Infinity,
            delay: i * 0.02,
            ease: 'easeInOut',
          }}
        />
      ))}
    </motion.div>
  );
}
