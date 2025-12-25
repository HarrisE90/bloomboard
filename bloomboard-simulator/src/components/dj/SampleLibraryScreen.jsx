import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Plus, Music, Drum, Radio, Mic, Disc } from 'lucide-react';

// Skeleton loading component
function SampleSkeleton() {
  return (
    <div className="bg-white rounded-xl p-4 shadow-md animate-pulse" style={{ height: '80px' }}>
      <div className="flex items-center gap-4 h-full">
        <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0" />
        <div className="flex-1 flex flex-col justify-center gap-2">
          <div className="h-4 w-32 bg-gray-200 rounded" />
          <div className="h-3 w-24 bg-gray-100 rounded" />
        </div>
        <div className="h-3 w-12 bg-gray-100 rounded" />
      </div>
    </div>
  );
}

export function SampleLibraryScreen({ onBack, onSelectSample, activePadIndex }) {
  const [filterCategory, setFilterCategory] = useState('All');
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading delay
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const samples = [
    { 
      id: 1, 
      name: 'Bloom Kick', 
      category: 'Drum', 
      duration: '0:02',
      icon: Drum,
      color: '#F4C2D3',
      loadedOnPad: 1
    },
    { 
      id: 2, 
      name: 'Petal Snare', 
      category: 'Drum', 
      duration: '0:01',
      icon: Drum,
      color: '#F4C2D3',
      loadedOnPad: null
    },
    { 
      id: 3, 
      name: 'Garden Bass', 
      category: 'Bass', 
      duration: '0:03',
      icon: Radio,
      color: '#B4E7CE',
      loadedOnPad: 3
    },
    { 
      id: 4, 
      name: 'Meadow Synth', 
      category: 'Synth', 
      duration: '0:04',
      icon: Disc,
      color: '#D4BCDB',
      loadedOnPad: null
    },
    { 
      id: 5, 
      name: 'Morning Vocals', 
      category: 'Vocal', 
      duration: '0:05',
      icon: Mic,
      color: '#FFDAB9',
      loadedOnPad: null
    },
    { 
      id: 6, 
      name: 'Lotus Pad', 
      category: 'Synth', 
      duration: '0:06',
      icon: Disc,
      color: '#D4BCDB',
      loadedOnPad: 2
    },
  ];

  const categories = ['All', 'Drums', 'Synth', 'Bass', 'Vocal'];

  const filteredSamples = samples.filter(sample => {
    const matchesCategory = filterCategory === 'All' || sample.category === filterCategory;
    return matchesCategory;
  });

  const handleSampleSelect = (sample) => {
    onSelectSample(sample);
    // Show toast notification would go here
    setTimeout(() => onBack(), 300);
  };

  return (
    <div className="absolute inset-0 w-full h-full flex flex-col bg-[#F5F5F5]">
      {/* Header Bar */}
      <div className="h-[50px] flex items-center justify-between px-4 bg-white border-b border-gray-200">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="flex items-center gap-2 text-gray-700 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 rounded-lg px-2 py-1"
          style={{ minWidth: '44px', minHeight: '44px' }}
          aria-label="Go back to main view"
        >
          <ArrowLeft className="w-5 h-5" strokeWidth={2} />
          <span className="text-sm font-medium">Back</span>
        </motion.button>
        
        <h2 className="text-lg font-semibold text-gray-800">Sample Library</h2>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-1.5 text-[#F4C2D3] hover:text-[#E8B0C3] focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 rounded-lg px-2 py-1"
          style={{ minWidth: '44px', minHeight: '44px' }}
          aria-label="Upload new sample"
        >
          <Plus className="w-5 h-5" strokeWidth={2} />
          <span className="text-sm font-medium">Upload</span>
        </motion.button>
      </div>

      {/* Filter Bar */}
      <div className="h-[60px] flex items-center justify-between px-4 bg-white border-b border-gray-200">
        <span className="text-sm font-medium text-gray-600" id="filter-label">Filter by:</span>
        
        {/* Category Filter Buttons */}
        <div className="flex gap-2" role="group" aria-labelledby="filter-label">
          {categories.map(cat => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilterCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 ${
                filterCategory === cat
                  ? 'bg-[#F4C2D3] text-white shadow-md'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
              style={{ minHeight: '44px' }}
              aria-pressed={filterCategory === cat}
              aria-label={`Filter by ${cat}`}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Scrollable Sample List */}
      <div 
        className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-hide"
        role="list"
        aria-label="Sample library"
      >
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              {[1, 2, 3, 4].map((i) => (
                <SampleSkeleton key={i} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-3"
            >
              {filteredSamples.map((sample, index) => (
                <motion.button
                  key={sample.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSampleSelect(sample)}
                  className={`w-full bg-white rounded-xl p-4 shadow-md cursor-pointer transition-all text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2 ${
                    sample.loadedOnPad ? 'ring-2 ring-[#F4C2D3]' : ''
                  }`}
                  style={{ height: '80px', minHeight: '44px' }}
                  role="listitem"
                  aria-label={`${sample.name}, ${sample.category}, ${sample.duration}${sample.loadedOnPad ? `, loaded on Pad ${sample.loadedOnPad}` : ''}`}
                >
                  <div className="flex items-center gap-4 h-full">
                    {/* Icon */}
                    <div 
                      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${sample.color}40` }}
                      aria-hidden="true"
                    >
                      <sample.icon className="w-5 h-5" style={{ color: sample.color }} strokeWidth={2} />
                    </div>

                    {/* Sample Info */}
                    <div className="flex-1 flex flex-col justify-center min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-base font-bold text-gray-800 truncate">{sample.name}</h3>
                        <span 
                          className="px-2 py-0.5 rounded-full text-[10px] font-medium"
                          style={{ 
                            backgroundColor: `${sample.color}30`,
                            color: sample.color
                          }}
                        >
                          {sample.category}
                        </span>
                      </div>
                      
                      {/* Mini Waveform Preview */}
                      <div className="w-[100px] h-4" aria-hidden="true">
                        <svg className="w-full h-full" viewBox="0 0 100 16" preserveAspectRatio="none">
                          <path
                            d={`M 0 8 ${Array.from({ length: 50 }, (_, i) => {
                              const x = i * 2;
                              // Use seeded random for consistent waveforms
                              const seed = Math.sin(i * 0.5 + sample.id * 2.7) * 10000;
                              const pseudoRandom = seed - Math.floor(seed);
                              const amplitude = 2 + pseudoRandom * 4;
                              const y = 8 + Math.sin(i * 0.5) * amplitude;
                              return `L ${x} ${y}`;
                            }).join(' ')}`}
                            fill="none"
                            stroke={sample.color}
                            strokeWidth="1.5"
                            opacity="0.6"
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Duration and Loaded Indicator */}
                    <div className="flex flex-col items-end justify-center gap-1 flex-shrink-0">
                      <span className="text-xs text-gray-500">{sample.duration}</span>
                      {sample.loadedOnPad && (
                        <span className="text-[10px] font-medium text-[#F4C2D3]">
                          → Pad {sample.loadedOnPad}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {!isLoading && filteredSamples.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Music className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            </motion.div>
            <p className="text-gray-500">No samples found</p>
            <p className="text-gray-400 text-sm mt-1">Try a different filter</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

