import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Grid3X3, List, Filter, Search, Star, Music, Heart, X, Trash2, Share2, Eye } from 'lucide-react';

// Sample memory data
const sampleMemories = [
  {
    id: '1',
    content: 'Today I realized that creativity flows best when I stop forcing it. The music came through me like water finding its path. I spent hours mixing sounds that felt like they came from another dimension.',
    moods: ['joyful', 'peaceful'],
    tags: ['creativity', 'flow', 'music'],
    createdAt: '2024-03-15T10:30:00Z',
    linkedMix: { id: 'mix1', name: 'Morning Flow' },
    reactions: 12,
    isFirstBloom: true,
  },
  {
    id: '2',
    content: 'The full moon brought clarity. I finally understood why I\'ve been holding on so tightly. Time to release and trust the process.',
    moods: ['peaceful'],
    tags: ['moon', 'release', 'clarity'],
    createdAt: '2024-04-08T22:15:00Z',
    linkedMix: null,
    reactions: 8,
  },
  {
    id: '3',
    content: 'A year of growth. Looking back at where I started versus where I am now - the transformation is breathtaking. Grateful for every step.',
    moods: ['joyful'],
    tags: ['gratitude', 'growth', 'anniversary'],
    createdAt: '2024-06-22T14:00:00Z',
    linkedMix: { id: 'mix2', name: 'Reflection Suite' },
    reactions: 24,
    isAnniversary: true,
  },
  {
    id: '4',
    content: 'Sometimes the quietest moments hold the deepest truths. Sitting with silence today.',
    moods: ['peaceful', 'melancholy'],
    tags: ['silence', 'reflection'],
    createdAt: '2024-07-10T08:00:00Z',
    linkedMix: null,
    reactions: 5,
  },
  {
    id: '5',
    content: 'Created something magical today. The sounds blended in ways I never expected. This mix feels like a journey through starlight.',
    moods: ['joyful'],
    tags: ['creation', 'magic', 'music'],
    createdAt: '2024-08-05T16:45:00Z',
    linkedMix: { id: 'mix3', name: 'Starlight Journey' },
    reactions: 18,
  },
  {
    id: '6',
    content: 'Feeling the warmth of community today. The garden is growing, and I\'m not alone in this journey.',
    moods: ['joyful', 'peaceful'],
    tags: ['community', 'connection'],
    createdAt: '2024-09-12T11:30:00Z',
    linkedMix: null,
    reactions: 31,
    isCommunityFavorite: true,
  },
];

// Mood emoji mapping
const moodEmojis = {
  peaceful: '😌',
  joyful: '😊',
  neutral: '😐',
  melancholy: '😔',
  frustrated: '😤',
};

// Format date helper
function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

// Time ago helper
function timeAgo(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const days = Math.floor((now - date) / (1000 * 60 * 60 * 24));
  
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  if (days < 365) return `${Math.floor(days / 30)} months ago`;
  return `${Math.floor(days / 365)} years ago`;
}

// Garden background with illustrated elements
function GardenBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Base gradient */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #F0FFF4 0%, #FFF5F7 30%, #FFFAF0 100%)',
        }}
      />
      
      {/* Illustrated flowers and plants */}
      <div className="absolute bottom-0 left-0 right-0 h-32 opacity-20">
        <svg viewBox="0 0 400 100" className="w-full h-full" preserveAspectRatio="xMidYMax slice">
          {/* Grass */}
          <path d="M0 100 Q50 80 100 100 Q150 85 200 100 Q250 80 300 100 Q350 90 400 100 L400 100 L0 100 Z" fill="#90EE90" opacity="0.5" />
          {/* Flowers */}
          <circle cx="50" cy="70" r="8" fill="#FFB6C1" opacity="0.6" />
          <circle cx="120" cy="65" r="6" fill="#DDA0DD" opacity="0.6" />
          <circle cx="180" cy="72" r="7" fill="#FFD700" opacity="0.5" />
          <circle cx="280" cy="68" r="9" fill="#FFB6C1" opacity="0.6" />
          <circle cx="350" cy="75" r="5" fill="#87CEEB" opacity="0.5" />
          {/* Stems */}
          <line x1="50" y1="78" x2="50" y2="100" stroke="#90EE90" strokeWidth="2" opacity="0.4" />
          <line x1="120" y1="71" x2="120" y2="100" stroke="#90EE90" strokeWidth="2" opacity="0.4" />
          <line x1="180" y1="79" x2="180" y2="100" stroke="#90EE90" strokeWidth="2" opacity="0.4" />
          <line x1="280" y1="77" x2="280" y2="100" stroke="#90EE90" strokeWidth="2" opacity="0.4" />
          <line x1="350" y1="80" x2="350" y2="100" stroke="#90EE90" strokeWidth="2" opacity="0.4" />
        </svg>
      </div>

      {/* Floating petals */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-300 opacity-30"
          style={{
            left: `${10 + i * 12}%`,
            top: `${20 + (i % 3) * 15}%`,
            fontSize: '12px',
          }}
          animate={{
            y: [0, -10, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.3,
          }}
        >
          🌸
        </motion.div>
      ))}
    </div>
  );
}

// Stats Bar
function GardenStatsBar({ memories }) {
  const oldestDate = memories.length > 0 
    ? new Date(Math.min(...memories.map(m => new Date(m.createdAt))))
    : null;
  const newestDate = memories.length > 0 
    ? new Date(Math.max(...memories.map(m => new Date(m.createdAt))))
    : null;

  return (
    <motion.div
      className="mx-4 rounded-2xl p-3 bg-white/80 backdrop-blur-sm"
      style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex justify-between">
        <div className="flex-1 text-center border-r border-gray-100">
          <p className="text-[18px] font-bold text-[#2D2D2D]">{memories.length}</p>
          <p className="text-[10px] text-[#666]">Blooms Preserved</p>
        </div>
        <div className="flex-1 text-center border-r border-gray-100">
          <p className="text-[12px] font-semibold text-[#2D2D2D]">
            {oldestDate ? oldestDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : '-'}
          </p>
          <p className="text-[10px] text-[#666]">Oldest Memory</p>
        </div>
        <div className="flex-1 text-center">
          <p className="text-[12px] font-semibold text-[#2D2D2D]">
            {newestDate ? timeAgo(newestDate.toISOString()) : '-'}
          </p>
          <p className="text-[10px] text-[#666]">Most Recent</p>
        </div>
      </div>
    </motion.div>
  );
}

// Search Bar
function SearchBar({ value, onChange }) {
  return (
    <div className="mx-4 relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search memories..."
        className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200/50 text-[13px] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-200"
      />
      {value && (
        <button
          className="absolute right-3 top-1/2 -translate-y-1/2"
          onClick={() => onChange('')}
        >
          <X className="w-4 h-4 text-gray-400" />
        </button>
      )}
    </div>
  );
}

// Memory Card Badges
function MemoryBadges({ memory }) {
  return (
    <div className="flex flex-wrap gap-1 mb-2">
      {memory.isFirstBloom && (
        <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[8px] font-medium bg-gradient-to-r from-yellow-100 to-amber-100 text-amber-700">
          <Star className="w-2.5 h-2.5" fill="currentColor" />
          First Bloom
        </span>
      )}
      {memory.isCommunityFavorite && (
        <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[8px] font-medium bg-gradient-to-r from-pink-100 to-rose-100 text-rose-600">
          <Heart className="w-2.5 h-2.5" fill="currentColor" />
          Community Favorite
        </span>
      )}
      {memory.isAnniversary && (
        <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[8px] font-medium bg-gradient-to-r from-purple-100 to-indigo-100 text-purple-600">
          ✨ Anniversary
        </span>
      )}
      {memory.linkedMix && (
        <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[8px] font-medium bg-gradient-to-r from-blue-50 to-cyan-50 text-cyan-600">
          <Music className="w-2.5 h-2.5" />
          Linked
        </span>
      )}
    </div>
  );
}

// Memory Card (Grid view)
function MemoryCard({ memory, onClick, onLongPress, index }) {
  const [isPressed, setIsPressed] = useState(false);
  const [pressTimer, setPressTimer] = useState(null);

  const handlePressStart = () => {
    const timer = setTimeout(() => {
      setIsPressed(false);
      onLongPress?.(memory);
    }, 500);
    setPressTimer(timer);
    setIsPressed(true);
  };

  const handlePressEnd = () => {
    if (pressTimer) {
      clearTimeout(pressTimer);
      setPressTimer(null);
    }
    if (isPressed) {
      onClick?.(memory);
    }
    setIsPressed(false);
  };

  // Vary card height based on content length
  const contentLines = Math.min(5, Math.ceil(memory.content.length / 40));
  const minHeight = 140 + contentLines * 12;

  return (
    <motion.div
      className="rounded-2xl bg-white overflow-hidden cursor-pointer"
      style={{
        boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
        border: '1px solid rgba(0,0,0,0.04)',
        minHeight: `${minHeight}px`,
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4, boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}
      whileTap={{ scale: 0.98 }}
      onMouseDown={handlePressStart}
      onMouseUp={handlePressEnd}
      onMouseLeave={handlePressEnd}
      onTouchStart={handlePressStart}
      onTouchEnd={handlePressEnd}
    >
      <div className="p-4">
        {/* Date */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] text-gray-400 font-medium">
            {formatDate(memory.createdAt)}
          </span>
          <Star className="w-3.5 h-3.5 text-amber-400" fill="currentColor" />
        </div>

        {/* Badges */}
        <MemoryBadges memory={memory} />

        {/* Mood */}
        {memory.moods?.length > 0 && (
          <div className="flex gap-1 mb-2">
            {memory.moods.slice(0, 2).map((mood) => (
              <span key={mood} className="text-2xl">{moodEmojis[mood]}</span>
            ))}
          </div>
        )}

        {/* Content Preview */}
        <div className="relative">
          <p 
            className="text-[13px] text-[#444] leading-relaxed"
            style={{
              display: '-webkit-box',
              WebkitLineClamp: contentLines,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {memory.content}
          </p>
          <div 
            className="absolute bottom-0 left-0 right-0 h-6 pointer-events-none"
            style={{ background: 'linear-gradient(transparent, white)' }}
          />
        </div>

        {/* Tags */}
        {memory.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {memory.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[9px] font-medium px-2 py-0.5 rounded-full bg-green-50 text-green-600"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

// Timeline View
function TimelineView({ memories, onSelect }) {
  // Group by month
  const groupedMemories = useMemo(() => {
    const groups = {};
    memories.forEach((memory) => {
      const monthKey = new Date(memory.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      if (!groups[monthKey]) groups[monthKey] = [];
      groups[monthKey].push(memory);
    });
    return groups;
  }, [memories]);

  return (
    <div className="px-4 py-2">
      {Object.entries(groupedMemories).map(([month, monthMemories]) => (
        <div key={month} className="mb-6">
          {/* Month Header */}
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 rounded-full bg-pink-400" />
            <h3 className="text-[14px] font-semibold text-[#2D2D2D]">{month}</h3>
            <div className="flex-1 h-px bg-pink-200" />
          </div>

          {/* Timeline entries */}
          <div className="relative pl-6 border-l-2 border-pink-200/50">
            {monthMemories.map((memory, i) => (
              <motion.div
                key={memory.id}
                className="relative mb-4"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                {/* Timeline dot */}
                <div 
                  className="absolute -left-[25px] top-3 w-3 h-3 rounded-full bg-white border-2 border-pink-300"
                />
                
                {/* Card */}
                <motion.button
                  className="w-full text-left rounded-xl bg-white p-3"
                  style={{
                    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                    border: '1px solid rgba(0,0,0,0.04)',
                  }}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => onSelect?.(memory)}
                >
                  <div className="flex items-start gap-2">
                    {memory.moods?.length > 0 && (
                      <span className="text-xl">{moodEmojis[memory.moods[0]]}</span>
                    )}
                    <div className="flex-1 min-w-0">
                      <p 
                        className="text-[12px] text-[#444] leading-relaxed"
                        style={{
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {memory.content}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[9px] text-gray-400">
                          {new Date(memory.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}
                        </span>
                        <MemoryBadges memory={memory} />
                      </div>
                    </div>
                  </div>
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// Quick Actions Menu
function QuickActionsMenu({ memory, isOpen, onClose, onAction }) {
  const actions = [
    { id: 'view', label: 'View Bloom', icon: <Eye className="w-4 h-4" /> },
    { id: 'remove', label: 'Remove from Garden', icon: <Trash2 className="w-4 h-4" />, danger: true },
    { id: 'share', label: 'Share', icon: <Share2 className="w-4 h-4" /> },
  ];

  if (!memory?.linkedMix) {
    actions.splice(2, 0, { id: 'link', label: 'Link to Mix', icon: <Music className="w-4 h-4" /> });
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="absolute inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/30" onClick={onClose} />
          
          <motion.div
            className="relative bg-white rounded-2xl p-2 mx-6 min-w-[200px]"
            initial={{ scale: 0.9, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 10 }}
          >
            {actions.map((action) => (
              <motion.button
                key={action.id}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left"
                style={{
                  color: action.danger ? '#EF4444' : '#2D2D2D',
                }}
                whileHover={{ backgroundColor: action.danger ? '#FEE2E2' : '#F5F5F5' }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onAction(action.id)}
              >
                {action.icon}
                <span className="text-[14px] font-medium">{action.label}</span>
              </motion.button>
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Remove Confirmation Modal
function RemoveConfirmation({ isOpen, onConfirm, onCancel }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="absolute inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/40" onClick={onCancel} />
          
          <motion.div
            className="relative bg-white rounded-2xl p-5 mx-6 max-w-sm w-full text-center"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
          >
            <span className="text-4xl">🌿</span>
            <h3 className="text-[16px] font-semibold text-[#2D2D2D] mt-3">
              Remove from Memory Garden?
            </h3>
            <p className="text-[13px] text-[#666] mt-2">
              This bloom will remain in your journal but won't appear in the garden.
            </p>
            
            <div className="flex gap-3 mt-5">
              <button
                className="flex-1 py-2.5 px-4 rounded-xl text-[14px] font-medium bg-gray-100 text-[#666]"
                onClick={onCancel}
              >
                Keep Growing
              </button>
              <button
                className="flex-1 py-2.5 px-4 rounded-xl text-[14px] font-medium bg-amber-100 text-amber-700"
                onClick={onConfirm}
              >
                Remove
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Empty State
function EmptyState({ onBrowse }) {
  return (
    <motion.div
      className="flex-1 flex flex-col items-center justify-center px-8 text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Garden bench illustration */}
      <div className="relative w-32 h-24 mb-4">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-8 bg-amber-200/50 rounded-lg" />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-20 h-2 bg-amber-300/50 rounded" />
        <motion.span
          className="absolute top-2 left-1/2 -translate-x-1/2 text-3xl opacity-40"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          🌸
        </motion.span>
      </div>
      
      <h3 className="text-[16px] font-semibold text-[#2D2D2D] mb-2">
        Your memory garden awaits
      </h3>
      <p className="text-[13px] text-[#666] mb-5">
        Add special blooms to preserve them in your garden forever.
      </p>
      
      <motion.button
        className="px-5 py-2.5 rounded-xl text-[13px] font-semibold text-white"
        style={{
          background: 'linear-gradient(135deg, #90EE90 0%, #98D8AA 100%)',
          boxShadow: '0 4px 12px rgba(144,238,144,0.4)',
        }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onBrowse}
      >
        Browse Your Blooms 🌸
      </motion.button>
    </motion.div>
  );
}

// Main Memory Garden Component
export function MemoryGarden({ onBack, onShowToast, onViewBloom, onBrowseBlooms }) {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'timeline'
  const [searchQuery, setSearchQuery] = useState('');
  const [memories, setMemories] = useState(sampleMemories);
  const [selectedMemory, setSelectedMemory] = useState(null);
  const [showQuickActions, setShowQuickActions] = useState(false);
  const [showRemoveConfirm, setShowRemoveConfirm] = useState(false);
  const [memoryToRemove, setMemoryToRemove] = useState(null);

  // Filter memories by search
  const filteredMemories = useMemo(() => {
    if (!searchQuery.trim()) return memories;
    const query = searchQuery.toLowerCase();
    return memories.filter((m) => 
      m.content.toLowerCase().includes(query) ||
      m.tags?.some((t) => t.toLowerCase().includes(query))
    );
  }, [memories, searchQuery]);

  // Sort by date (newest first)
  const sortedMemories = useMemo(() => {
    return [...filteredMemories].sort((a, b) => 
      new Date(b.createdAt) - new Date(a.createdAt)
    );
  }, [filteredMemories]);

  const handleLongPress = (memory) => {
    setSelectedMemory(memory);
    setShowQuickActions(true);
  };

  const handleQuickAction = (actionId) => {
    setShowQuickActions(false);
    
    if (actionId === 'view') {
      onViewBloom?.(selectedMemory);
    } else if (actionId === 'remove') {
      setMemoryToRemove(selectedMemory);
      setShowRemoveConfirm(true);
    } else if (actionId === 'share') {
      onShowToast?.('Share options coming soon');
    } else if (actionId === 'link') {
      onShowToast?.('Link to mix coming soon');
    }
  };

  const handleRemoveConfirm = () => {
    setMemories((prev) => prev.filter((m) => m.id !== memoryToRemove.id));
    setShowRemoveConfirm(false);
    setMemoryToRemove(null);
    onShowToast?.('Bloom removed from garden');
  };

  const hasMemories = memories.length > 0;

  return (
    <div 
      className="absolute inset-0 w-full h-full flex flex-col overflow-hidden"
      style={{ borderRadius: '16px' }}
    >
      {/* Garden Background */}
      <GardenBackground />

      {/* Header */}
      <div 
        className="flex items-center justify-between px-4 flex-shrink-0 relative z-20"
        style={{ 
          height: '60px',
          backgroundColor: 'rgba(255,255,255,0.85)',
          backdropFilter: 'blur(8px)',
          borderBottom: '1px solid rgba(0,0,0,0.05)',
        }}
      >
        <motion.button
          className="flex items-center gap-1 text-[14px] text-[#666] font-medium"
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </motion.button>
        
        <div className="flex items-center gap-1.5">
          <span className="text-lg">🏛️</span>
          <h1 className="text-[16px] font-semibold text-[#2D2D2D]">Memory Garden</h1>
        </div>

        {/* View Toggle */}
        <div className="flex bg-gray-100 rounded-lg p-0.5">
          <motion.button
            className="p-1.5 rounded-md"
            style={{
              backgroundColor: viewMode === 'grid' ? 'white' : 'transparent',
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setViewMode('grid')}
          >
            <Grid3X3 className="w-4 h-4" style={{ color: viewMode === 'grid' ? '#2D2D2D' : '#999' }} />
          </motion.button>
          <motion.button
            className="p-1.5 rounded-md"
            style={{
              backgroundColor: viewMode === 'timeline' ? 'white' : 'transparent',
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setViewMode('timeline')}
          >
            <List className="w-4 h-4" style={{ color: viewMode === 'timeline' ? '#2D2D2D' : '#999' }} />
          </motion.button>
        </div>
      </div>

      {/* Content */}
      {!hasMemories ? (
        <EmptyState onBrowse={onBrowseBlooms} />
      ) : (
        <div className="flex-1 overflow-y-auto scrollbar-hide relative z-10">
          <div className="py-3 flex flex-col gap-3">
            {/* Stats Bar */}
            <GardenStatsBar memories={memories} />

            {/* Search */}
            <SearchBar value={searchQuery} onChange={setSearchQuery} />

            {/* Grid or Timeline View */}
            {viewMode === 'grid' ? (
              <div 
                className="px-4 grid gap-3"
                style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}
              >
                {sortedMemories.map((memory, index) => (
                  <MemoryCard
                    key={memory.id}
                    memory={memory}
                    index={index}
                    onClick={(m) => onViewBloom?.(m)}
                    onLongPress={handleLongPress}
                  />
                ))}
              </div>
            ) : (
              <TimelineView 
                memories={sortedMemories}
                onSelect={(m) => onViewBloom?.(m)}
              />
            )}

            {/* Bottom padding */}
            <div className="h-4" />
          </div>
        </div>
      )}

      {/* Quick Actions Menu */}
      <QuickActionsMenu
        memory={selectedMemory}
        isOpen={showQuickActions}
        onClose={() => setShowQuickActions(false)}
        onAction={handleQuickAction}
      />

      {/* Remove Confirmation */}
      <RemoveConfirmation
        isOpen={showRemoveConfirm}
        onConfirm={handleRemoveConfirm}
        onCancel={() => {
          setShowRemoveConfirm(false);
          setMemoryToRemove(null);
        }}
      />
    </div>
  );
}

