import { motion } from 'motion/react';
import { WaveformVisualization } from './WaveformVisualization';
import { PetalPad } from './PetalPad';
import { RotaryKnob } from './RotaryKnob';
import { CircleButton } from './CircleButton';
import { Volume2, Music, Zap, Settings, Power } from 'lucide-react';

interface BloomboardDeviceProps {
  activePads: boolean[];
  togglePad: (index: number) => void;
  knobValues: number[];
  setKnobValues: (values: number[]) => void;
  mode: 'dj' | 'journal';
}

export function BloomboardDevice({
  activePads,
  togglePad,
  knobValues,
  setKnobValues,
  mode,
}: BloomboardDeviceProps) {
  const updateKnob = (index: number, value: number) => {
    const newValues = [...knobValues];
    newValues[index] = value;
    setKnobValues(newValues);
  };

  // Different glow colors for each pad: pink, cream, gold, lavender
  const padColors = [
    { rgb: '244, 194, 211', hex: '#F4C2D3' }, // Pink
    { rgb: '255, 245, 238', hex: '#FFF5EE' }, // Cream
    { rgb: '232, 213, 183', hex: '#E8D5B7' }, // Gold
    { rgb: '212, 188, 219', hex: '#D4BCDB' }, // Lavender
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
          width: '800px',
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
          width: '800px',
          maxWidth: '100%',
          aspectRatio: '4/3',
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
        {/* Embossed Bloomboard Logo */}
        <div 
          className="absolute top-5 left-1/2 -translate-x-1/2"
          style={{
            textShadow: `
              2px 2px 3px rgba(255, 240, 245, 0.9),
              -1px -1px 2px rgba(210, 150, 170, 0.8),
              0 2px 6px rgba(0, 0, 0, 0.12)
            `,
          }}
        >
          <p
            style={{
              fontFamily: "'Dancing Script', 'Brush Script MT', cursive",
              fontSize: '36px',
              fontWeight: 700,
              color: '#D99FB5',
              letterSpacing: '3px',
              opacity: 0.9,
            }}
          >
            Bloomboard
          </p>
        </div>

        {/* Main Content Container */}
        <div className="relative h-full flex flex-col pt-10 pb-6">
          {/* Touchscreen Display */}
          <div 
            className="rounded-3xl overflow-hidden mb-6 relative"
            style={{ 
              height: '180px',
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
            <WaveformVisualization activePads={activePads} mode={mode} />
            {/* Screen surface reflection */}
            <div 
              className="absolute inset-0 pointer-events-none rounded-3xl"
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
            {/* Left Side - Knobs */}
            <div className="flex flex-col justify-center gap-8">
              {/* Rotary Knobs */}
              <div className="flex flex-col items-center gap-1">
                <RotaryKnob
                  value={knobValues[0]}
                  onChange={(v) => updateKnob(0, v)}
                  color="#E8D5B7"
                  label="Gain"
                />
                <span className="text-[8px] text-[#B89AA8] uppercase tracking-wider">Gain</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <RotaryKnob
                  value={knobValues[1]}
                  onChange={(v) => updateKnob(1, v)}
                  color="#E8D5B7"
                  label="Tone"
                />
                <span className="text-[8px] text-[#B89AA8] uppercase tracking-wider">Tone</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <RotaryKnob
                  value={knobValues[2]}
                  onChange={(v) => updateKnob(2, v)}
                  color="#E8D5B7"
                  label="Mix"
                />
                <span className="text-[8px] text-[#B89AA8] uppercase tracking-wider">Mix</span>
              </div>
            </div>

            {/* Center - Petal Pads with 32px gap */}
            <div className="flex-1 flex items-center justify-center">
              <div className="grid grid-cols-2 gap-8">
                {[0, 1, 2, 3].map((index) => (
                  <PetalPad
                    key={index}
                    active={activePads[index]}
                    onClick={() => togglePad(index)}
                    glowColor={padColors[index]}
                    padNumber={index + 1}
                  />
                ))}
              </div>
            </div>

            {/* Right Side - Control Buttons */}
            <div className="flex flex-col justify-center gap-4 pr-2">
              <CircleButton icon={Power} label="Power" />
              <CircleButton icon={Volume2} label="Volume" />
              <CircleButton icon={Music} label="Music" />
              <CircleButton icon={Zap} label="FX" />
              <CircleButton icon={Settings} label="Settings" />
            </div>
          </div>

          {/* Speaker Grilles at Bottom Edge */}
          <div className="flex justify-center gap-12 mt-4">
            <SpeakerGrille />
            <SpeakerGrille />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SpeakerGrille() {
  return (
    <div 
      className="flex gap-0.5 px-3 py-1.5 rounded-full" 
      style={{
        background: 'linear-gradient(180deg, rgba(220,170,190,0.3), rgba(200,150,170,0.5))',
        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.2), inset 0 -1px 2px rgba(255,255,255,0.2)',
        width: 'fit-content',
      }}
    >
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="w-0.5 h-3 rounded-full"
          style={{
            background: 'linear-gradient(180deg, rgba(200,150,170,0.5), rgba(180,130,150,0.7))',
            boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.4), 0 1px 1px rgba(255,255,255,0.1)',
          }}
        />
      ))}
    </div>
  );
}
