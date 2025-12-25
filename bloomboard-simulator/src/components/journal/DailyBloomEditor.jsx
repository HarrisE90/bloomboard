import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Lock, Users, Globe, X, Music, ChevronDown, Link2, Unlink } from 'lucide-react';
import { MiniWaveform } from '../shared/MiniWaveform';
import { crossLinkUtils } from '../../stores/crossLinkStore';

// Entry Type Pill Selector
function EntryTypeSelector({ value, onChange }) {
  const types = [
    { id: 'bloom', label: 'Bloom', description: 'Saved permanently' },
    { id: 'whisper', label: 'Whisper', description: 'Fades after 24h' },
  ];

  return (
    <div className="flex flex-col gap-2">
      <p className="text-[12px] text-[#666] font-medium">Entry Type</p>
      <div className="flex gap-2 p-1 bg-gray-100 rounded-full">
        {types.map((type) => (
          <motion.button
            key={type.id}
            className="flex-1 py-2.5 px-4 rounded-full text-[14px] font-medium transition-colors"
            style={{
              backgroundColor: value === type.id ? '#FFB6C1' : 'transparent',
              color: value === type.id ? 'white' : '#666',
            }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onChange(type.id)}
          >
            {type.label}
          </motion.button>
        ))}
      </div>
      <p className="text-[11px] text-[#999] text-center">
        {value === 'bloom' ? 'This entry will be saved to your garden forever' : 'This whisper will fade away after 24 hours'}
      </p>
    </div>
  );
}

// Privacy Level Selector
function PrivacySelector({ value, onChange }) {
  const options = [
    { id: 'private', label: 'Private', icon: <Lock className="w-3.5 h-3.5" /> },
    { id: 'shared', label: 'Garden', icon: <span className="text-sm">🌸</span> },
    { id: 'public', label: 'Public', icon: <Globe className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="flex flex-col gap-2">
      <p className="text-[12px] text-[#666] font-medium">Privacy</p>
      <div className="flex gap-2">
        {options.map((option) => (
          <motion.button
            key={option.id}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-[12px] font-medium transition-all"
            style={{
              backgroundColor: value === option.id ? 'rgba(255,182,193,0.15)' : '#f5f5f5',
              color: value === option.id ? '#e91e8c' : '#666',
              border: value === option.id ? '2px solid #FFB6C1' : '2px solid transparent',
            }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onChange(option.id)}
          >
            {option.icon}
            <span>{option.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

// Mood Selector
function MoodSelector({ selectedMoods, onChange }) {
  const moods = [
    { id: 'peaceful', emoji: '😌', label: 'Peaceful' },
    { id: 'joyful', emoji: '😊', label: 'Joyful' },
    { id: 'neutral', emoji: '😐', label: 'Neutral' },
    { id: 'melancholy', emoji: '😔', label: 'Melancholy' },
    { id: 'frustrated', emoji: '😤', label: 'Frustrated' },
  ];

  const toggleMood = (moodId) => {
    if (selectedMoods.includes(moodId)) {
      onChange(selectedMoods.filter((m) => m !== moodId));
    } else {
      onChange([...selectedMoods, moodId]);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <p className="text-[14px] text-[#2D2D2D] font-medium">How are you feeling?</p>
      <div className="flex justify-between gap-2">
        {moods.map((mood) => {
          const isSelected = selectedMoods.includes(mood.id);
          return (
            <motion.button
              key={mood.id}
              className="flex flex-col items-center gap-1"
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleMood(mood.id)}
            >
              <motion.div
                className="w-12 h-12 rounded-full flex items-center justify-center text-xl transition-all"
                style={{
                  backgroundColor: isSelected ? '#FFB6C1' : '#f5f5f5',
                  boxShadow: isSelected ? '0 4px 12px rgba(255,182,193,0.4)' : 'none',
                }}
                animate={{ scale: isSelected ? 1.05 : 1 }}
              >
                <span style={{ filter: isSelected ? 'brightness(0) invert(1)' : 'none' }}>
                  {mood.emoji}
                </span>
              </motion.div>
              <span 
                className="text-[10px] font-medium"
                style={{ color: isSelected ? '#e91e8c' : '#999' }}
              >
                {mood.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

// Tag Input
function TagInput({ tags, onChange, maxTags = 5 }) {
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef(null);

  const addTag = (tag) => {
    const cleanTag = tag.trim().replace(/^#/, '');
    if (cleanTag && !tags.includes(cleanTag) && tags.length < maxTags) {
      onChange([...tags, cleanTag]);
      setInputValue('');
    }
  };

  const removeTag = (tagToRemove) => {
    onChange(tags.filter((t) => t !== tagToRemove));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault();
      addTag(inputValue);
    } else if (e.key === 'Backspace' && !inputValue && tags.length > 0) {
      removeTag(tags[tags.length - 1]);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <p className="text-[12px] text-[#666] font-medium">Tags (optional)</p>
      <div 
        className="flex flex-wrap gap-1.5 p-2 bg-white rounded-xl border border-gray-200 min-h-[40px] cursor-text"
        onClick={() => inputRef.current?.focus()}
      >
        <AnimatePresence mode="popLayout">
          {tags.map((tag) => (
            <motion.span
              key={tag}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium"
              style={{ backgroundColor: 'rgba(255,182,193,0.2)', color: '#e91e8c' }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              layout
            >
              #{tag}
              <button
                onClick={(e) => { e.stopPropagation(); removeTag(tag); }}
                className="w-3.5 h-3.5 rounded-full bg-pink-300/50 flex items-center justify-center hover:bg-pink-400/50"
              >
                <X className="w-2.5 h-2.5 text-pink-600" />
              </button>
            </motion.span>
          ))}
        </AnimatePresence>
        {tags.length < maxTags && (
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={tags.length === 0 ? '#gratitude #creativity #reflection' : ''}
            className="flex-1 min-w-[80px] text-[12px] bg-transparent outline-none placeholder:text-gray-400"
          />
        )}
      </div>
      <p className="text-[10px] text-[#999]">{tags.length}/{maxTags} tags</p>
    </div>
  );
}

// Enhanced Link Audio Mix Component
function LinkAudioMix({ enabled, onToggle, selectedMix, onSelectMix, preLinkedMix }) {
  const recentMixes = crossLinkUtils.getRecentMixes(5);

  // If there's a pre-linked mix (from DJ mode), show it prominently
  if (preLinkedMix) {
    return (
      <div className="flex flex-col gap-2">
        <p className="text-[12px] text-[#666] font-medium flex items-center gap-1.5">
          <Link2 className="w-3.5 h-3.5 text-pink-500" />
          <span>Linked DJ Mix</span>
        </p>
        
        <motion.div
          className="p-3 rounded-xl"
          style={{
            background: 'linear-gradient(135deg, rgba(255,182,193,0.15) 0%, rgba(221,160,221,0.1) 100%)',
            border: '1px solid rgba(255,182,193,0.3)',
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3">
            <MiniWaveform 
              width={64} 
              height={28} 
              color="#FFB6C1"
              barCount={12}
            />
            <div className="flex-1">
              <p className="text-[13px] font-medium text-[#2D2D2D]">{preLinkedMix.name}</p>
              <p className="text-[10px] text-[#999]">{preLinkedMix.duration} • Just created</p>
            </div>
            <motion.button
              className="w-7 h-7 rounded-full bg-white/80 flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelectMix(null)}
            >
              <Unlink className="w-3.5 h-3.5 text-gray-400" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Music className="w-4 h-4 text-[#666]" />
          <span className="text-[12px] text-[#666] font-medium">Link to DJ mix</span>
        </div>
        <motion.button
          className="w-10 h-6 rounded-full p-0.5 transition-colors"
          style={{ backgroundColor: enabled ? '#FFB6C1' : '#e0e0e0' }}
          onClick={onToggle}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            className="w-5 h-5 rounded-full bg-white shadow-sm"
            animate={{ x: enabled ? 16 : 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
        </motion.button>
      </div>
      
      <AnimatePresence>
        {enabled && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-1.5 mt-1">
              {recentMixes.length === 0 ? (
                <p className="text-[11px] text-[#999] text-center py-3">
                  No mixes yet. Create one in DJ mode!
                </p>
              ) : (
                recentMixes.map((mix) => {
                  const isSelected = selectedMix === mix.id;
                  const dateStr = new Date(mix.createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  });
                  
                  return (
                    <motion.button
                      key={mix.id}
                      className="flex items-center gap-3 p-2.5 rounded-xl text-left transition-all"
                      style={{
                        backgroundColor: isSelected ? 'rgba(255,182,193,0.15)' : '#f9f9f9',
                        border: isSelected ? '2px solid #FFB6C1' : '2px solid transparent',
                      }}
                      whileHover={{ backgroundColor: isSelected ? 'rgba(255,182,193,0.2)' : '#f5f5f5' }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onSelectMix(isSelected ? null : mix.id)}
                    >
                      <MiniWaveform 
                        width={56} 
                        height={24} 
                        color={isSelected ? '#FFB6C1' : '#bbb'}
                        barCount={10}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-[12px] font-medium text-[#2D2D2D] truncate">{mix.name}</p>
                        <p className="text-[10px] text-[#999]">{mix.duration} • {dateStr}</p>
                      </div>
                      {isSelected && (
                        <motion.div
                          className="w-5 h-5 rounded-full bg-pink-500 flex items-center justify-center"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                        >
                          <span className="text-white text-[10px]">✓</span>
                        </motion.div>
                      )}
                      {mix.linkedBloomId && !isSelected && (
                        <span className="text-[9px] text-purple-500 bg-purple-50 px-1.5 py-0.5 rounded-full">
                          Linked
                        </span>
                      )}
                    </motion.button>
                  );
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Floating Bloom Animation
function FloatingBloom({ onComplete }) {
  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center pointer-events-none z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.span
        className="text-6xl"
        initial={{ scale: 0.5, y: 0, opacity: 1 }}
        animate={{ scale: 1.5, y: -200, opacity: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        onAnimationComplete={onComplete}
      >
        🌸
      </motion.span>
    </motion.div>
  );
}

// Main Daily Bloom Editor Component
export function DailyBloomEditor({ 
  onBack, 
  onSave, 
  onShowToast, 
  isFirstEntry = false,
  preLinkedMix = null, // Mix pre-linked from DJ mode
  initialPrompt = '', // Pre-filled prompt text
  initialMoods = [], // Pre-selected moods
}) {
  const [entryType, setEntryType] = useState('bloom');
  const [privacy, setPrivacy] = useState('private');
  const [selectedMoods, setSelectedMoods] = useState(initialMoods);
  const [content, setContent] = useState(initialPrompt);
  const [tags, setTags] = useState([]);
  const [linkAudio, setLinkAudio] = useState(!!preLinkedMix);
  const [selectedMix, setSelectedMix] = useState(preLinkedMix?.id || null);
  const [isSaving, setIsSaving] = useState(false);
  const [showFloatingBloom, setShowFloatingBloom] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const autoSaveRef = useRef(null);
  const textareaRef = useRef(null);

  const hasContent = content.trim().length > 0 || selectedMoods.length > 0 || tags.length > 0 || preLinkedMix;

  // Auto-save draft every 10 seconds
  useEffect(() => {
    if (hasContent) {
      autoSaveRef.current = setInterval(() => {
        // Save to local storage or state
        console.log('Auto-saving draft...');
      }, 10000);
    }
    return () => {
      if (autoSaveRef.current) clearInterval(autoSaveRef.current);
    };
  }, [hasContent]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 's') {
        e.preventDefault();
        if (hasContent) handleSave();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        if (hasContent) handleSave();
      }
      if (e.key === 'Escape') {
        handleDiscard();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasContent, content]);

  const handleSave = useCallback(() => {
    if (!hasContent) return;
    
    setIsSaving(true);
    setShowFloatingBloom(true);
  }, [hasContent]);

  const handleFloatingBloomComplete = () => {
    setShowFloatingBloom(false);
    onShowToast?.('Bloom saved to your garden ✨');
    onSave?.({
      type: entryType,
      privacy,
      moods: selectedMoods,
      content,
      tags,
      linkedMix: linkAudio ? selectedMix : null,
      createdAt: new Date().toISOString(),
    });
    onBack?.();
  };

  const handleDiscard = () => {
    if (hasContent) {
      // Could add confirmation dialog here
      onShowToast?.('Entry discarded');
    }
    onBack?.();
  };

  const formattedDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div 
      className="absolute inset-0 w-full h-full flex flex-col overflow-hidden"
      style={{ 
        borderRadius: '16px', 
        background: '#FFF5EE',
      }}
    >
      {/* Header Bar - 60px */}
      <div 
        className="flex items-center justify-between px-4 flex-shrink-0 relative z-20"
        style={{ 
          height: '60px',
          backgroundColor: 'white',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        }}
      >
        <motion.button
          className="flex items-center gap-1 text-[14px] text-[#666] font-medium"
          whileTap={{ scale: 0.95 }}
          onClick={handleDiscard}
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </motion.button>
        
        <div className="text-center">
          <h1 className="text-[16px] font-semibold text-[#2D2D2D]">Daily Bloom</h1>
          <p className="text-[11px] text-[#999]">{formattedDate}</p>
        </div>

        <motion.button
          className="text-[14px] font-semibold px-4 py-1.5 rounded-full transition-all"
          style={{
            backgroundColor: hasContent ? '#FFB6C1' : '#e0e0e0',
            color: hasContent ? 'white' : '#999',
          }}
          whileTap={{ scale: hasContent ? 0.95 : 1 }}
          onClick={handleSave}
          disabled={!hasContent || isSaving}
        >
          {isSaving ? 'Saving...' : 'Save'}
        </motion.button>
      </div>

      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 scrollbar-hide relative z-10">
        <div className="flex flex-col gap-5">
          
          {/* First Entry Welcome */}
          {isFirstEntry && !hasContent && (
            <motion.div
              className="text-center py-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="text-4xl">🌸</span>
              <h2 className="text-[18px] font-semibold text-[#2D2D2D] mt-2">Your first bloom awaits</h2>
              <p className="text-[13px] text-[#666] mt-1">
                This is your sacred space for reflection...
              </p>
            </motion.div>
          )}

          {/* Entry Type Selector */}
          <EntryTypeSelector value={entryType} onChange={setEntryType} />

          {/* Privacy Selector */}
          <PrivacySelector value={privacy} onChange={setPrivacy} />

          {/* Mood Selector */}
          <MoodSelector selectedMoods={selectedMoods} onChange={setSelectedMoods} />

          {/* Rich Text Editor */}
          <div className="flex flex-col gap-2">
            <div 
              className="relative rounded-xl transition-all"
              style={{
                backgroundColor: 'white',
                border: isFocused ? '2px solid #FFB6C1' : '2px solid #e8e8e8',
                boxShadow: isFocused ? '0 0 0 3px rgba(255,182,193,0.2)' : 'none',
              }}
            >
              <textarea
                ref={textareaRef}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="What's blooming in your heart today? ✨"
                className="w-full p-4 text-[16px] text-[#2D2D2D] bg-transparent resize-none outline-none placeholder:text-gray-400"
                style={{ 
                  minHeight: '160px',
                  lineHeight: '1.6',
                }}
              />
              {/* Character count */}
              <div className="absolute bottom-2 right-3 text-[10px] text-[#999]">
                {content.length} characters
              </div>
            </div>
          </div>

          {/* Tags Input */}
          <TagInput tags={tags} onChange={setTags} />

          {/* Link Audio Mix */}
          <LinkAudioMix
            enabled={linkAudio}
            onToggle={() => setLinkAudio(!linkAudio)}
            selectedMix={selectedMix}
            onSelectMix={setSelectedMix}
            preLinkedMix={preLinkedMix}
          />
        </div>
      </div>

      {/* Bottom Action Bar - 70px */}
      <div 
        className="flex items-center justify-between px-5 flex-shrink-0 relative z-20"
        style={{ 
          height: '70px',
          backgroundColor: 'white',
          boxShadow: '0 -2px 8px rgba(0,0,0,0.06)',
        }}
      >
        <motion.button
          className="text-[14px] font-medium text-[#999] px-5 py-2.5 rounded-xl bg-gray-100"
          whileTap={{ scale: 0.95 }}
          onClick={handleDiscard}
        >
          Discard
        </motion.button>

        <motion.button
          className="text-[14px] font-semibold px-6 py-2.5 rounded-xl flex items-center gap-2 transition-all"
          style={{
            backgroundColor: hasContent ? '#FFB6C1' : '#e0e0e0',
            color: hasContent ? 'white' : '#999',
            boxShadow: hasContent ? '0 4px 12px rgba(255,182,193,0.4)' : 'none',
          }}
          whileTap={{ scale: hasContent ? 0.95 : 1 }}
          whileHover={hasContent ? { scale: 1.02 } : {}}
          onClick={handleSave}
          disabled={!hasContent || isSaving}
        >
          <span>Save Bloom</span>
          <span>🌸</span>
        </motion.button>
      </div>

      {/* Floating Bloom Animation */}
      <AnimatePresence>
        {showFloatingBloom && (
          <FloatingBloom onComplete={handleFloatingBloomComplete} />
        )}
      </AnimatePresence>
    </div>
  );
}

