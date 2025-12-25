import { motion } from 'motion/react';
import { Music, Disc, Mic, Drum, Activity } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

const samples = [
  { id: 1, name: 'Bloom Kick', type: 'drum', icon: Drum, color: '#F4C2D3', waveform: [0.3, 0.8, 0.5, 0.9, 0.4] },
  { id: 2, name: 'Petal Snare', type: 'drum', icon: Drum, color: '#E8D5B7', waveform: [0.5, 0.9, 0.6, 0.7, 0.3] },
  { id: 3, name: 'Garden Bass', type: 'bass', icon: Music, color: '#D4BCDB', waveform: [0.7, 0.5, 0.8, 0.4, 0.6] },
  { id: 4, name: 'Meadow Synth', type: 'synth', icon: Disc, color: '#F4C2D3', waveform: [0.4, 0.6, 0.8, 0.5, 0.7] },
  { id: 5, name: 'Morning Vocals', type: 'vocal', icon: Mic, color: '#E8D5B7', waveform: [0.6, 0.4, 0.7, 0.9, 0.5] },
  { id: 6, name: 'Lotus Pad', type: 'synth', icon: Disc, color: '#D4BCDB', waveform: [0.5, 0.7, 0.4, 0.8, 0.6] },
  { id: 7, name: 'Cherry Hi-Hat', type: 'drum', icon: Drum, color: '#F4C2D3', waveform: [0.8, 0.3, 0.6, 0.4, 0.7] },
  { id: 8, name: 'Blossom Lead', type: 'synth', icon: Music, color: '#E8D5B7', waveform: [0.4, 0.8, 0.5, 0.6, 0.9] },
];

interface SampleLibraryProps {
  playingSample?: number;
  onSelectSample?: (index: number) => void;
}

export function SampleLibrary({ playingSample, onSelectSample }: SampleLibraryProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-gradient-to-br from-white/70 to-white/50 backdrop-blur-sm rounded-3xl p-8 border border-[#E8D5B7]/20"
      style={{ boxShadow: '0px 4px 16px rgba(0, 0, 0, 0.08)' }}
    >
      <h2 className="mb-6 text-[#6B5D54]">Sample Library</h2>
      
      <ScrollArea className="h-[540px] pr-4">
        <div className="space-y-3">
          {samples.map((sample, index) => {
            const isPlaying = playingSample === index;
            
            return (
              <motion.button
                key={sample.id}
                onClick={() => onSelectSample?.(index)}
                className={`
                  w-full p-4 rounded-2xl transition-all duration-300 text-left flex items-center gap-4 group shadow-sm border
                  ${isPlaying 
                    ? 'bg-gradient-to-r from-white via-white/95 to-white/90 shadow-xl border-[#F4C2D3] ring-2 ring-[#F4C2D3]/30' 
                    : 'bg-white/90 hover:bg-white hover:shadow-lg border-white/50 hover:border-[#E8D5B7]/30'
                  }
                `}
                whileHover={{ scale: 1.02, x: 6 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <div
                  className={`
                    w-12 h-12 rounded-xl flex items-center justify-center shadow-sm transition-all duration-300
                    ${isPlaying ? 'shadow-lg scale-110' : 'group-hover:shadow-md'}
                  `}
                  style={{ 
                    backgroundColor: isPlaying ? `${sample.color}60` : `${sample.color}40`,
                  }}
                >
                  <sample.icon 
                    className={`w-5 h-5 ${isPlaying ? 'animate-pulse' : ''}`} 
                    style={{ color: sample.color }} 
                    strokeWidth={isPlaying ? 2 : 1.5} 
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className={`text-sm transition-colors ${isPlaying ? 'text-black' : 'text-gray-900 group-hover:text-black'}`}>
                      {sample.name}
                    </p>
                    {isPlaying && (
                      <motion.div
                        className="flex items-center gap-0.5"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                      >
                        <Activity className="w-3 h-3 text-[#F4C2D3]" strokeWidth={2} />
                      </motion.div>
                    )}
                  </div>
                  <p className="text-xs text-gray-600 capitalize">{sample.type}</p>
                </div>
                
                {/* Waveform mini visualization */}
                <div className="flex items-center gap-0.5 h-6">
                  {sample.waveform.map((height, i) => (
                    <motion.div
                      key={i}
                      className={`w-1 rounded-full transition-all duration-300 ${isPlaying ? 'opacity-100' : 'opacity-40 group-hover:opacity-100'}`}
                      style={{
                        height: `${height * 100}%`,
                        backgroundColor: sample.color,
                      }}
                      animate={isPlaying ? {
                        scaleY: [1, 1.2, 0.8, 1],
                        transition: {
                          duration: 0.6,
                          repeat: Infinity,
                          delay: i * 0.1,
                        }
                      } : {}}
                    />
                  ))}
                </div>
              </motion.button>
            );
          })}
        </div>
      </ScrollArea>
    </motion.div>
  );
}
