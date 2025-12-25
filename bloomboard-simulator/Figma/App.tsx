import { useState } from 'react';
import { BloomboardDevice } from './components/BloomboardDevice';
import { SampleLibrary } from './components/SampleLibrary';
import { EffectControls } from './components/EffectControls';
import { WaveformDisplay } from './components/WaveformDisplay';
import { Tabs, TabsList, TabsTrigger } from './components/ui/tabs';

export default function App() {
  const [mode, setMode] = useState<'dj' | 'journal'>('dj');
  // Start with first pad active to show interactive state
  const [activePads, setActivePads] = useState<boolean[]>([true, false, false, false]);
  const [knobValues, setKnobValues] = useState<number[]>([50, 50, 50]);
  // Set reverb to mid-high position to show active state
  const [effectValues, setEffectValues] = useState({
    reverb: 65,
    delay: 20,
    filter: 50,
  });
  const [playingSample, setPlayingSample] = useState<number>(2); // Highlight third sample as playing

  const togglePad = (index: number) => {
    setActivePads(prev => {
      const newPads = [...prev];
      newPads[index] = !newPads[index];
      return newPads;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5EEE6] via-[#F2EBE3] to-[#EFE7DC] p-8 lg:p-12 relative overflow-hidden">
      {/* Subtle grain texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />
      
      <div className="max-w-[1600px] mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl mb-2 tracking-wide" style={{ fontFamily: 'var(--font-family-display)' }}>
            Bloomboard
          </h1>
          <p className="text-[#6B5D54]">Intuitive DJ Interface & Creative Studio</p>
        </div>

        {/* Mode Switcher */}
        <div className="flex justify-center mb-12">
          <Tabs value={mode} onValueChange={(v) => setMode(v as 'dj' | 'journal')} className="w-auto">
            <TabsList className="bg-white/70 backdrop-blur-sm border border-[#E8D5B7]/30 rounded-full p-1.5 shadow-sm">
              <TabsTrigger 
                value="dj" 
                className="data-[state=active]:bg-[#F4C2D3] data-[state=active]:text-white rounded-full px-6 py-2 transition-all duration-300 data-[state=active]:shadow-md"
              >
                DJ Mode
              </TabsTrigger>
              <TabsTrigger 
                value="journal" 
                className="data-[state=active]:bg-[#D4BCDB] data-[state=active]:text-white rounded-full px-6 py-2 transition-all duration-300 data-[state=active]:shadow-md"
              >
                Journal Mode
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Panel - Sample Library */}
          <div className="lg:col-span-3">
            <SampleLibrary 
              playingSample={playingSample}
              onSelectSample={setPlayingSample}
            />
          </div>

          {/* Center - Device */}
          <div className="lg:col-span-6 flex items-center justify-center py-8">
            <BloomboardDevice
              activePads={activePads}
              togglePad={togglePad}
              knobValues={knobValues}
              setKnobValues={setKnobValues}
              mode={mode}
            />
          </div>

          {/* Right Panel - Effect Controls */}
          <div className="lg:col-span-3">
            <EffectControls
              effectValues={effectValues}
              setEffectValues={setEffectValues}
            />
          </div>
        </div>

        {/* Bottom - Waveform Display */}
        <div className="mt-12">
          <WaveformDisplay activePads={activePads} />
        </div>
      </div>
    </div>
  );
}
