import { useState, useCallback } from 'react';
import { BloomboardDevice } from './BloomboardDevice';
import { Music, BookOpen, Disc } from 'lucide-react';

export default function DJMode() {
  // Start with center and alternating pads active (5 pads: center + 4 around)
  const [activePads, setActivePads] = useState([true, true, false, true, false]);
  const [knobValues, setKnobValues] = useState([50, 50, 50]);
  const [currentScreen, setCurrentScreen] = useState('main'); // 'main', 'sampleLibrary', 'settings'
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [toast, setToast] = useState({ isVisible: false, message: '', icon: null });
  
  // Device mode: 'dj' or 'journal'
  const [deviceMode, setDeviceMode] = useState('dj');
  
  // Preserved state for mode switching
  const [djState, setDjState] = useState({
    playheadPosition: 0,
    effectSettings: { reverb: 65, delay: 20, filter: 50 },
  });
  const [journalState, setJournalState] = useState({
    scrollPosition: 0,
    currentEntry: null,
  });

  const togglePad = (index) => {
    setActivePads(prev => {
      const newPads = [...prev];
      newPads[index] = !newPads[index];
      return newPads;
    });
  };

  const showSampleLibrary = () => {
    setCurrentScreen('sampleLibrary');
  };

  const showMainView = () => {
    setCurrentScreen('main');
  };

  const showSettings = () => {
    setCurrentScreen('settings');
  };

  const openMenu = () => {
    setIsMenuOpen(true);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const showToast = (message, icon = null) => {
    setToast({ isVisible: true, message, icon });
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, isVisible: false }));
  };

  const handleSelectSample = (sample) => {
    console.log('Selected sample:', sample);
    const activePadIndex = activePads.findIndex(p => p);
    const padNumber = activePadIndex !== -1 ? activePadIndex + 1 : 1;
    showToast(`Sample loaded to Pad ${padNumber}`, Music);
  };

  // Switch between DJ and Journal modes
  const switchMode = useCallback(() => {
    const newMode = deviceMode === 'dj' ? 'journal' : 'dj';
    
    // Save current state before switching
    if (deviceMode === 'dj') {
      setDjState(prev => ({
        ...prev,
        // Could save playhead position, effect settings, etc.
      }));
    } else {
      setJournalState(prev => ({
        ...prev,
        // Could save scroll position, current entry, etc.
      }));
    }
    
    setDeviceMode(newMode);
    
    // Show toast notification
    const icon = newMode === 'journal' ? BookOpen : Disc;
    const message = newMode === 'journal' ? 'Switched to Journal Mode' : 'Switched to DJ Mode';
    showToast(message, icon);
  }, [deviceMode]);

  const handleButtonPress = (buttonName) => {
    switch (buttonName) {
      case 'power':
        showToast('Device powered on');
        break;
      case 'volume':
        showToast('Volume adjusted');
        break;
      case 'fx':
        showToast('FX panel opened');
        break;
      case 'modeSwitch':
        switchMode();
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5EEE6] via-[#F2EBE3] to-[#EFE7DC] py-8 px-8 relative overflow-hidden">
      {/* Subtle grain texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />
      
      {/* Centered Device - Enlarged and Primary Focus */}
      <div className="h-full flex items-center justify-center relative z-10">
        <div className="w-full max-w-[920px] relative">
          <BloomboardDevice
            activePads={activePads}
            togglePad={togglePad}
            knobValues={knobValues}
            setKnobValues={setKnobValues}
            deviceMode={deviceMode}
            onSwitchMode={switchMode}
            currentScreen={currentScreen}
            onShowSampleLibrary={showSampleLibrary}
            onShowMainView={showMainView}
            onShowSettings={showSettings}
            onSelectSample={handleSelectSample}
            isMenuOpen={isMenuOpen}
            onOpenMenu={openMenu}
            onCloseMenu={closeMenu}
            onButtonPress={handleButtonPress}
            onShowToast={showToast}
            toast={toast}
            onCloseToast={hideToast}
          />
        </div>
      </div>
    </div>
  );
}
