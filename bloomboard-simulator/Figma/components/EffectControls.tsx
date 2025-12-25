import { motion } from 'motion/react';
import { Slider } from './ui/slider';
import { Waves, Clock, Filter } from 'lucide-react';

interface EffectControlsProps {
  effectValues: {
    reverb: number;
    delay: number;
    filter: number;
  };
  setEffectValues: (values: { reverb: number; delay: number; filter: number }) => void;
}

export function EffectControls({ effectValues, setEffectValues }: EffectControlsProps) {
  const effects = [
    {
      name: 'Reverb',
      icon: Waves,
      value: effectValues.reverb,
      onChange: (value: number[]) => setEffectValues({ ...effectValues, reverb: value[0] }),
      color: '#F4C2D3',
    },
    {
      name: 'Delay',
      icon: Clock,
      value: effectValues.delay,
      onChange: (value: number[]) => setEffectValues({ ...effectValues, delay: value[0] }),
      color: '#E8D5B7',
    },
    {
      name: 'Filter',
      icon: Filter,
      value: effectValues.filter,
      onChange: (value: number[]) => setEffectValues({ ...effectValues, filter: value[0] }),
      color: '#D4BCDB',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-gradient-to-br from-white/70 to-white/50 backdrop-blur-sm rounded-3xl p-8 border border-[#E8D5B7]/20"
      style={{ boxShadow: '0px 4px 16px rgba(0, 0, 0, 0.08)' }}
    >
      <h2 className="mb-8 text-[#6B5D54]">Effect Controls</h2>
      
      <div className="space-y-8">
        {effects.map((effect, index) => {
          // Reverb is active (value > 50)
          const isActive = effect.name === 'Reverb' && effect.value > 50;
          
          return (
            <motion.div
              key={effect.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
              className={`
                space-y-3 p-4 rounded-2xl transition-all duration-300
                ${isActive ? 'bg-gradient-to-r from-white/50 to-white/30 shadow-md ring-1 ring-[#F4C2D3]/20' : ''}
              `}
            >
              <div className="flex items-center gap-3">
                <motion.div
                  className={`
                    w-10 h-10 rounded-xl flex items-center justify-center shadow-sm transition-all duration-300
                    ${isActive ? 'shadow-lg' : ''}
                  `}
                  style={{ 
                    backgroundColor: isActive ? `${effect.color}60` : `${effect.color}40`,
                  }}
                  animate={isActive ? {
                    scale: [1, 1.1, 1],
                  } : {}}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                >
                  <effect.icon 
                    className={`w-5 h-5 ${isActive ? 'animate-pulse' : ''}`} 
                    style={{ color: effect.color }} 
                    strokeWidth={isActive ? 2 : 1.5} 
                  />
                </motion.div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className={`text-sm transition-colors ${isActive ? 'text-black' : 'text-gray-900'}`}>
                      {effect.name}
                    </p>
                    {isActive && (
                      <motion.div
                        className="w-2 h-2 rounded-full bg-[#F4C2D3]"
                        initial={{ scale: 0 }}
                        animate={{ 
                          scale: [1, 1.3, 1],
                          opacity: [1, 0.6, 1],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                        }}
                      />
                    )}
                  </div>
                  <p className="text-xs text-gray-600">{effect.value}%</p>
                </div>
              </div>
              
              <div className="relative">
                <Slider
                  value={[effect.value]}
                  onValueChange={effect.onChange}
                  max={100}
                  step={1}
                  className="w-full"
                />
                {isActive && (
                  <motion.div
                    className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-[#F4C2D3] to-transparent rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${effect.value}%` }}
                    transition={{ duration: 0.5 }}
                  />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Preset Buttons */}
      <div className="mt-10 space-y-3">
        <p className="text-sm text-[#6B5D54] mb-4">Quick Presets</p>
        {['Soft & Dreamy', 'Punchy Club', 'Ethereal Ambient'].map((preset, index) => (
          <motion.button
            key={preset}
            className="w-full p-4 rounded-2xl bg-white/90 hover:bg-white transition-all duration-300 text-sm text-gray-800 hover:text-gray-950 border border-white/50 hover:border-[#F4C2D3]/40 relative overflow-hidden group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.6 + index * 0.05 }}
            style={{ boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.06)' }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#F4C2D3]/0 via-[#F4C2D3]/10 to-[#F4C2D3]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10">{preset}</span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
