import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Filter, X, Lock, Users, Globe, Music, ChevronDown, Edit2, Trash2, Share2, Bookmark, Play } from 'lucide-react';
import { MiniWaveform } from '../shared/MiniWaveform';

// Sample bloom data for demonstration
const sampleBlooms = [
  {
    id: '1',
    type: 'bloom',
    content: 'Today was a beautiful day of creativity and connection. I spent the morning working on a new mix that really captured the essence of spring. The sounds flowed together like petals in the wind, creating something truly magical.',
    moods: ['joyful', 'peaceful'],
    tags: ['creativity', 'music', 'spring'],
    privacy: 'private',
    linkedMix: { id: 'mix1', name: 'Morning Flow', duration: '3:42' },
    reactions: [{ type: 'bloom', count: 5 }, { type: 'sparkle', count: 3 }],
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
  },
  {
    id: '2',
    type: 'whisper',
    content: 'A fleeting thought: the best music comes from the heart, not the mind.',
    moods: ['peaceful'],
    tags: [],
    privacy: 'private',
    linkedMix: null,
    reactions: [],
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12 hours ago
    expiresAt: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(), // 12 hours remaining
  },
  {
    id: '3',
    type: 'bloom',
    content: 'Reflection on the week: I\'ve grown so much as a creator. Each day brings new inspirations and the courage to express them.',
    moods: ['joyful'],
    tags: ['reflection', 'growth'],
    privacy: 'shared',
    linkedMix: null,
    reactions: [{ type: 'bloom', count: 12 }, { type: 'moon', count: 4 }],
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
  },
  {
    id: '4',
    type: 'bloom',
    content: 'Sometimes silence speaks louder than any melody. Today I sat with the quiet and found peace within it.',
    moods: ['peaceful', 'melancholy'],
    tags: ['silence', 'peace'],
    privacy: 'private',
    linkedMix: { id: 'mix2', name: 'Evening Calm', duration: '5:18' },
    reactions: [],
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 1 week ago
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

// Privacy icons
const privacyIcons = {
  private: { icon: <Lock className="w-3.5 h-3.5" />, label: 'Private' },
  shared: { icon: <span className="text-sm">🌸</span>, label: 'Shared' },
  public: { icon: <Globe className="w-3.5 h-3.5" />, label: 'Public' },
};

// Reaction types
const reactionTypes = [
  { type: 'bloom', emoji: '🌸', label: 'Bloom' },
  { type: 'dew', emoji: '💧', label: 'Dew' },
  { type: 'sparkle', emoji: '✨', label: 'Sparkle' },
  { type: 'moon', emoji: '🌙', label: 'Moon' },
];

// Time ago helper
function timeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);
  
  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)} days ago`;
  if (seconds < 2592000) return `${Math.floor(seconds / 604800)} weeks ago`;
  return date.toLocaleDateString();
}

// Time remaining for whispers
function timeRemaining(expiresAt) {
  const expires = new Date(expiresAt);
  const now = new Date();
  const hours = Math.max(0, Math.floor((expires - now) / (1000 * 60 * 60)));
  return `Fades in ${hours}h`;
}

// Filter Panel Component
function FilterPanel({ isOpen, filters, onChange, onClose }) {
  const timeOptions = ['All Time', 'This Week', 'This Month', 'This Year'];
  const typeOptions = ['All', 'Blooms', 'Whispers'];
  const sortOptions = ['Newest First', 'Oldest First'];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="overflow-hidden bg-white border-b border-gray-100"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="p-4 flex flex-col gap-3">
            {/* Time Filter */}
            <div>
              <p className="text-[11px] text-[#666] font-medium mb-1.5">Time</p>
              <div className="flex flex-wrap gap-1.5">
                {timeOptions.map((option) => (
                  <button
                    key={option}
                    className="px-3 py-1.5 rounded-full text-[11px] font-medium transition-all"
                    style={{
                      backgroundColor: filters.time === option ? '#FFB6C1' : '#f5f5f5',
                      color: filters.time === option ? 'white' : '#666',
                    }}
                    onClick={() => onChange({ ...filters, time: option })}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* Type Filter */}
            <div>
              <p className="text-[11px] text-[#666] font-medium mb-1.5">Type</p>
              <div className="flex flex-wrap gap-1.5">
                {typeOptions.map((option) => (
                  <button
                    key={option}
                    className="px-3 py-1.5 rounded-full text-[11px] font-medium transition-all"
                    style={{
                      backgroundColor: filters.type === option ? '#FFB6C1' : '#f5f5f5',
                      color: filters.type === option ? 'white' : '#666',
                    }}
                    onClick={() => onChange({ ...filters, type: option })}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort */}
            <div>
              <p className="text-[11px] text-[#666] font-medium mb-1.5">Sort</p>
              <div className="flex flex-wrap gap-1.5">
                {sortOptions.map((option) => (
                  <button
                    key={option}
                    className="px-3 py-1.5 rounded-full text-[11px] font-medium transition-all"
                    style={{
                      backgroundColor: filters.sort === option ? '#FFB6C1' : '#f5f5f5',
                      color: filters.sort === option ? 'white' : '#666',
                    }}
                    onClick={() => onChange({ ...filters, sort: option })}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Bloom Card Component
function BloomCard({ bloom, onClick }) {
  const hoursAgo = (Date.now() - new Date(bloom.createdAt).getTime()) / (1000 * 60 * 60);
  const glowIntensity = Math.max(0, 1 - hoursAgo / 24); // Fade over 24 hours
  
  const totalReactions = bloom.reactions.reduce((sum, r) => sum + r.count, 0);

  return (
    <motion.button
      className="w-full text-left rounded-xl overflow-hidden bg-white"
      style={{
        boxShadow: `0 4px 16px rgba(0,0,0,0.06), 0 0 ${20 * glowIntensity}px rgba(255,182,193,${0.3 * glowIntensity})`,
      }}
      whileHover={{ scale: 1.01, y: -2 }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
    >
      {/* Header Row */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-50">
        <div className="flex items-center gap-2">
          {bloom.moods.length > 0 && (
            <span className="text-lg">{moodEmojis[bloom.moods[0]]}</span>
          )}
          {bloom.type === 'whisper' && (
            <span className="text-[10px] text-purple-500 font-medium bg-purple-50 px-2 py-0.5 rounded-full">
              Whisper
            </span>
          )}
        </div>
        <span className="text-[12px] text-[#999] font-medium">
          {bloom.type === 'whisper' && bloom.expiresAt 
            ? timeRemaining(bloom.expiresAt)
            : timeAgo(bloom.createdAt)
          }
        </span>
        <div className="flex items-center gap-1 text-[#999]">
          {privacyIcons[bloom.privacy].icon}
        </div>
      </div>

      {/* Content Preview */}
      <div className="px-4 py-3 relative">
        <p 
          className="text-[14px] text-[#444] leading-relaxed line-clamp-3"
          style={{ 
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {bloom.content}
        </p>
        {/* Gradient fade */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-6 pointer-events-none"
          style={{
            background: 'linear-gradient(transparent, white)',
          }}
        />
      </div>

      {/* Footer Row */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-gray-50">
        <div className="flex items-center gap-1.5 flex-1 overflow-hidden">
          {bloom.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-pink-50 text-pink-500 whitespace-nowrap"
            >
              #{tag}
            </span>
          ))}
          {bloom.tags.length > 2 && (
            <span className="text-[10px] text-[#999]">+{bloom.tags.length - 2}</span>
          )}
        </div>
        
        <div className="flex items-center gap-3">
          {bloom.linkedMix && (
            <div className="flex items-center gap-1.5">
              <MiniWaveform width={32} height={12} color="#FFB6C1" barCount={6} />
              <span className="text-[10px] text-pink-500 font-medium">🎵</span>
            </div>
          )}
          {totalReactions > 0 && (
            <div className="flex items-center gap-1 text-[11px] text-[#666]">
              <span>{totalReactions}</span>
              <span>🌸</span>
            </div>
          )}
        </div>
      </div>
    </motion.button>
  );
}

// Delete Confirmation Modal
function DeleteConfirmation({ isOpen, onConfirm, onCancel }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="absolute inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/40"
            onClick={onCancel}
          />
          
          {/* Modal */}
          <motion.div
            className="relative bg-white rounded-2xl p-6 mx-6 max-w-sm w-full text-center"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
          >
            <span className="text-5xl">🥀</span>
            <h3 className="text-[18px] font-semibold text-[#2D2D2D] mt-3">
              Let this bloom fade?
            </h3>
            <p className="text-[13px] text-[#666] mt-2">
              Are you sure you want to release this entry? This cannot be undone.
            </p>
            
            <div className="flex gap-3 mt-5">
              <button
                className="flex-1 py-2.5 px-4 rounded-xl text-[14px] font-medium bg-gray-100 text-[#666]"
                onClick={onCancel}
              >
                Keep Growing
              </button>
              <button
                className="flex-1 py-2.5 px-4 rounded-xl text-[14px] font-medium bg-red-100 text-red-600"
                onClick={onConfirm}
              >
                Release
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Bloom Detail View
function BloomDetailView({ bloom, onClose, onEdit, onDelete, onShowToast }) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  const isEditable = (Date.now() - new Date(bloom.createdAt).getTime()) < 24 * 60 * 60 * 1000;
  const formattedDate = new Date(bloom.createdAt).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const formattedTime = new Date(bloom.createdAt).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  const handleDelete = () => {
    setShowDeleteConfirm(false);
    onShowToast?.('Bloom released to the wind 🌬️');
    onDelete?.(bloom.id);
    onClose?.();
  };

  return (
    <motion.div
      className="absolute inset-0 z-40 flex flex-col bg-white overflow-hidden"
      style={{ borderRadius: '16px' }}
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
    >
      {/* Header */}
      <div 
        className="flex items-center justify-between px-4 flex-shrink-0"
        style={{ 
          height: '60px',
          borderBottom: '1px solid #f0f0f0',
        }}
      >
        <motion.button
          className="flex items-center gap-1 text-[14px] text-[#666] font-medium"
          whileTap={{ scale: 0.95 }}
          onClick={onClose}
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Close</span>
        </motion.button>
        
        <div className="text-center">
          <p className="text-[13px] font-medium text-[#2D2D2D]">{formattedDate}</p>
        </div>

        {isEditable ? (
          <motion.button
            className="flex items-center gap-1 text-[14px] text-pink-500 font-medium"
            whileTap={{ scale: 0.95 }}
            onClick={() => onEdit?.(bloom)}
          >
            <Edit2 className="w-4 h-4" />
            <span>Edit</span>
          </motion.button>
        ) : (
          <div className="w-16" /> // Spacer
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 py-5 scrollbar-hide">
        {/* Whisper badge */}
        {bloom.type === 'whisper' && (
          <div className="flex items-center justify-center gap-2 mb-4 py-2 px-4 bg-purple-50 rounded-full">
            <span className="text-[12px] text-purple-600 font-medium">
              🌬️ Whispers are ephemeral
            </span>
            {bloom.expiresAt && (
              <span className="text-[11px] text-purple-400">
                • {timeRemaining(bloom.expiresAt)}
              </span>
            )}
          </div>
        )}

        {/* Mood display */}
        {bloom.moods.length > 0 && (
          <div className="flex justify-center gap-3 mb-4">
            {bloom.moods.map((mood) => (
              <div key={mood} className="flex flex-col items-center">
                <span className="text-5xl">{moodEmojis[mood]}</span>
                <span className="text-[11px] text-[#666] mt-1 capitalize">{mood}</span>
              </div>
            ))}
          </div>
        )}

        {/* Entry content */}
        <div className="mb-5">
          <p 
            className="text-[17px] text-[#2D2D2D] leading-relaxed"
            style={{ lineHeight: '1.7' }}
          >
            {bloom.content}
          </p>
        </div>

        {/* Meta info */}
        <div className="flex items-center gap-3 text-[12px] text-[#999] mb-4">
          <span>{formattedTime}</span>
          <span>•</span>
          <div className="flex items-center gap-1">
            {privacyIcons[bloom.privacy].icon}
            <span>{privacyIcons[bloom.privacy].label}</span>
          </div>
        </div>

        {/* Tags */}
        {bloom.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {bloom.tags.map((tag) => (
              <span
                key={tag}
                className="text-[12px] font-medium px-3 py-1 rounded-full bg-pink-50 text-pink-500"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Linked Mix */}
        {bloom.linkedMix && (
          <div className="mb-5 p-4 rounded-xl" style={{ 
            background: 'linear-gradient(135deg, rgba(255,182,193,0.1) 0%, rgba(221,160,221,0.08) 100%)',
            border: '1px solid rgba(255,182,193,0.2)',
          }}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm">🌸🎵</span>
              <p className="text-[12px] text-pink-600 font-medium">Linked DJ Mix</p>
            </div>
            <div className="flex items-center gap-3">
              <MiniWaveform width={72} height={32} color="#FFB6C1" barCount={14} />
              <div className="flex-1">
                <p className="text-[14px] font-medium text-[#2D2D2D]">{bloom.linkedMix.name}</p>
                <p className="text-[12px] text-[#999]">{bloom.linkedMix.duration}</p>
              </div>
              <motion.button
                className="flex items-center gap-1.5 px-3 py-2 bg-pink-100 rounded-lg text-[12px] font-medium text-pink-600"
                whileTap={{ scale: 0.95 }}
              >
                <Play className="w-3.5 h-3.5" />
                <span>Play</span>
              </motion.button>
            </div>
          </div>
        )}

        {/* Reactions */}
        {bloom.reactions.length > 0 && bloom.privacy !== 'private' && (
          <div className="mb-5">
            <p className="text-[12px] text-[#666] font-medium mb-2">Reactions from the Garden</p>
            <div className="flex gap-2">
              {reactionTypes.map((reaction) => {
                const count = bloom.reactions.find((r) => r.type === reaction.type)?.count || 0;
                if (count === 0) return null;
                return (
                  <div
                    key={reaction.type}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 rounded-full"
                  >
                    <span className="text-lg">{reaction.emoji}</span>
                    <span className="text-[13px] font-medium text-[#666]">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Action Bar */}
      <div 
        className="flex items-center justify-around px-4 flex-shrink-0 border-t border-gray-100"
        style={{ height: '70px' }}
      >
        <motion.button
          className="flex flex-col items-center gap-1 text-[#666]"
          whileTap={{ scale: 0.95 }}
          onClick={() => onShowToast?.('Added to Memory Garden')}
        >
          <Bookmark className="w-5 h-5" />
          <span className="text-[10px]">Archive</span>
        </motion.button>
        
        <motion.button
          className="flex flex-col items-center gap-1 text-[#666]"
          whileTap={{ scale: 0.95 }}
          onClick={() => onShowToast?.('Share options coming soon')}
        >
          <Share2 className="w-5 h-5" />
          <span className="text-[10px]">Share</span>
        </motion.button>

        {!bloom.linkedMix && (
          <motion.button
            className="flex flex-col items-center gap-1 text-[#666]"
            whileTap={{ scale: 0.95 }}
            onClick={() => onShowToast?.('Link to mix coming soon')}
          >
            <Music className="w-5 h-5" />
            <span className="text-[10px]">Link Mix</span>
          </motion.button>
        )}
        
        <motion.button
          className="flex flex-col items-center gap-1 text-red-400"
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowDeleteConfirm(true)}
        >
          <Trash2 className="w-5 h-5" />
          <span className="text-[10px]">Delete</span>
        </motion.button>
      </div>

      {/* Delete Confirmation */}
      <DeleteConfirmation
        isOpen={showDeleteConfirm}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteConfirm(false)}
      />
    </motion.div>
  );
}

// Empty State
function EmptyState({ onCreateBloom }) {
  return (
    <motion.div
      className="flex-1 flex flex-col items-center justify-center px-8 text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Empty garden illustration */}
      <div className="relative w-32 h-32 mb-4">
        <div className="absolute inset-0 bg-pink-50 rounded-full" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-6xl opacity-40">🌱</span>
        </div>
      </div>
      
      <h3 className="text-[18px] font-semibold text-[#2D2D2D] mb-2">
        No blooms in this view yet
      </h3>
      <p className="text-[14px] text-[#666] mb-5">
        Your garden is waiting to flourish with your thoughts and reflections.
      </p>
      
      <motion.button
        className="px-6 py-3 rounded-xl text-[14px] font-semibold text-white"
        style={{
          background: 'linear-gradient(135deg, #FFB6C1 0%, #F4C2D3 100%)',
          boxShadow: '0 4px 12px rgba(255,182,193,0.4)',
        }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onCreateBloom}
      >
        Create your first bloom 🌸
      </motion.button>
    </motion.div>
  );
}

// Main Bloom List View Component
export function BloomListView({ onBack, onShowToast, onCreateBloom }) {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    time: 'All Time',
    type: 'All',
    sort: 'Newest First',
  });
  const [selectedBloom, setSelectedBloom] = useState(null);
  const [blooms, setBlooms] = useState(sampleBlooms);

  // Filter and sort blooms
  const filteredBlooms = useMemo(() => {
    let result = [...blooms];

    // Filter by type
    if (filters.type === 'Blooms') {
      result = result.filter((b) => b.type === 'bloom');
    } else if (filters.type === 'Whispers') {
      result = result.filter((b) => b.type === 'whisper');
    }

    // Filter by time
    const now = new Date();
    if (filters.time === 'This Week') {
      const weekAgo = new Date(now - 7 * 24 * 60 * 60 * 1000);
      result = result.filter((b) => new Date(b.createdAt) >= weekAgo);
    } else if (filters.time === 'This Month') {
      const monthAgo = new Date(now - 30 * 24 * 60 * 60 * 1000);
      result = result.filter((b) => new Date(b.createdAt) >= monthAgo);
    } else if (filters.time === 'This Year') {
      const yearAgo = new Date(now - 365 * 24 * 60 * 60 * 1000);
      result = result.filter((b) => new Date(b.createdAt) >= yearAgo);
    }

    // Sort
    if (filters.sort === 'Newest First') {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else {
      result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    }

    return result;
  }, [blooms, filters]);

  const handleDeleteBloom = (bloomId) => {
    setBlooms((prev) => prev.filter((b) => b.id !== bloomId));
  };

  return (
    <div 
      className="absolute inset-0 w-full h-full flex flex-col overflow-hidden"
      style={{ 
        borderRadius: '16px', 
        background: 'linear-gradient(180deg, #FFF0F5 0%, #FFF5EE 100%)',
      }}
    >
      {/* Header */}
      <div 
        className="flex items-center justify-between px-4 flex-shrink-0 bg-white relative z-20"
        style={{ 
          height: '60px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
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
        
        <h1 className="text-[16px] font-semibold text-[#2D2D2D]">Your Blooms</h1>

        <motion.button
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{
            backgroundColor: showFilters ? 'rgba(255,182,193,0.2)' : 'transparent',
          }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter 
            className="w-5 h-5" 
            style={{ color: showFilters ? '#e91e8c' : '#666' }}
          />
        </motion.button>
      </div>

      {/* Filter Panel */}
      <FilterPanel
        isOpen={showFilters}
        filters={filters}
        onChange={setFilters}
        onClose={() => setShowFilters(false)}
      />

      {/* Bloom List */}
      {filteredBlooms.length === 0 ? (
        <EmptyState onCreateBloom={onCreateBloom} />
      ) : (
        <div className="flex-1 overflow-y-auto px-4 py-4 scrollbar-hide">
          <div className="flex flex-col gap-4">
            {filteredBlooms.map((bloom) => (
              <BloomCard
                key={bloom.id}
                bloom={bloom}
                onClick={() => setSelectedBloom(bloom)}
              />
            ))}
          </div>
          
          {/* Bottom padding for scroll */}
          <div className="h-4" />
        </div>
      )}

      {/* Bloom Detail View */}
      <AnimatePresence>
        {selectedBloom && (
          <BloomDetailView
            bloom={selectedBloom}
            onClose={() => setSelectedBloom(null)}
            onDelete={handleDeleteBloom}
            onShowToast={onShowToast}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

