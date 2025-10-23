# 🌸 Bloomboard Web Simulator - Detailed Development Plan

**A Progressive Build Guide for DJ Interface + Digital Garden**

---

## Overview

Build a fully functional web-based simulator for the Bloomboard device, implementing both DJ interface and journaling features. Each section builds progressively on previous work, establishing a solid foundation before adding complexity.

**Timeline:** 12 weeks  
**Tech Stack:** React + Vite, Tone.js, Zustand, Framer Motion, IndexedDB

---

## Phase 0: Foundation & Setup (Week 1)

### Project Initialization

Set up React application with Vite for faster development:

```bash
npm create vite@latest bloomboard-simulator -- --template react
cd bloomboard-simulator
npm install
```

### Core Dependencies

```bash
# Audio
npm install tone howler wavesurfer.js

# State Management
npm install zustand immer

# UI/Animation
npm install framer-motion clsx tailwind-merge

# Routing
npm install react-router-dom

# Storage
npm install localforage

# Utilities
npm install date-fns uuid
```

### File Structure

```
src/
├── components/
│   ├── dj/              # DJ interface components
│   ├── journal/         # Journal components
│   ├── shared/          # Shared UI components
│   └── layout/          # Layout wrappers
├── engine/
│   ├── audio/           # Audio engine
│   └── storage/         # Storage layer
├── stores/
│   ├── djStore.js       # DJ state
│   ├── journalStore.js  # Journal state
│   └── appStore.js      # App-wide state
├── hooks/               # Custom React hooks
├── utils/               # Utility functions
├── styles/              # Global styles
└── config/              # Configuration
```

### Design System (`src/styles/theme.js`)

```javascript
export const theme = {
  colors: {
    primary: { pink: '#F4C2D3', cream: '#FFF5EE', gold: '#E8D5B7' },
    accent: { bloom: '#FFB6C1', whisper: '#E6E6FA', sacred: '#DDA0DD' },
    neutral: { white: '#FFFFFF', light: '#F5F5F5', mid: '#D3D3D3', dark: '#4A4A4A' },
    semantic: { success: '#C8E6C9', warning: '#FFE0B2', error: '#FFCDD2', info: '#B3E5FC' }
  },
  spacing: { xs: '4px', sm: '8px', md: '16px', lg: '24px', xl: '32px', xxl: '48px' },
  borderRadius: { sm: '8px', md: '12px', lg: '16px', xl: '24px', full: '9999px' },
  typography: {
    fontFamily: { primary: 'Inter, sans-serif', display: 'Playfair Display, serif' },
    fontSize: { xs: '12px', sm: '14px', base: '16px', lg: '18px', xl: '24px', xxl: '32px' }
  }
}
```

---

## Phase 1: Core DJ Interface (Weeks 2-6)

### Week 2: Navigation & Audio Engine

**Features:**
- App layout with routing
- Audio engine foundation
- State management setup

**Key Files:**
- `src/App.jsx` - Router setup
- `src/components/layout/AppShell.jsx` - Main layout
- `src/engine/audio/AudioEngine.js` - Core audio system
- `src/stores/djStore.js` - DJ state with Zustand

### Week 3: Petal Pads & Waveforms

**Features:**
- Interactive petal pad components
- LED ring animations
- Waveform visualization

**Key Files:**
- `src/components/dj/PetalPad.jsx`
- `src/components/dj/PetalLEDRing.jsx`
- `src/components/dj/PetalGrid.jsx`
- `src/components/dj/WaveformDisplay.jsx`

### Week 4: Effects & Crossfading

**Features:**
- Rotary knob controls for effects
- Effect panel (reverb, delay, filter, distortion)
- Crossfader control

**Key Files:**
- `src/components/dj/EffectPanel.jsx`
- `src/components/dj/RotaryKnob.jsx`
- `src/components/dj/Crossfader.jsx`

### Week 5: Loops & Recording

**Features:**
- Loop region selection on waveforms
- Voice recording capability
- Audio recorder utility

**Key Files:**
- `src/components/dj/LoopCreator.jsx`
- `src/engine/audio/Recorder.js`
- `src/components/dj/RecordButton.jsx`

### Week 6: Sample Library & Export

**Features:**
- Sample management and storage
- Drag-and-drop to petal pads
- Audio mix export to WAV

**Key Files:**
- `src/components/dj/SampleLibrary.jsx`
- `src/engine/audio/Exporter.js`

---

## Phase 2: Journal Features (Weeks 7-10)

### Week 7: Database & Daily Bloom

**Features:**
- IndexedDB wrapper with localforage
- Bloom CRUD operations
- Rich text journal editor
- Bloom card display

**Key Files:**
- `src/engine/storage/Database.js`
- `src/stores/journalStore.js`
- `src/components/journal/BloomEditor.jsx`
- `src/components/journal/BloomCard.jsx`

### Week 8: Whispers & Privacy

**Features:**
- Quick ephemeral notes (whispers)
- Privacy level selection
- Reaction system

**Key Files:**
- `src/components/journal/WhisperCreator.jsx`
- `src/components/journal/PrivacySelector.jsx`

### Week 9: Timeline & Templates

**Features:**
- Visual timeline with multiple views
- Custom template creator
- Template-based bloom editor

**Key Files:**
- `src/components/journal/Timeline.jsx`
- `src/components/journal/TimelineBloom.jsx`
- `src/components/journal/TemplateCreator.jsx`
- `src/components/journal/TemplateBloomEditor.jsx`

### Week 10: Moon Room & Mood Tracking

**Features:**
- Moon phase calculation and display
- Phase-based bloom filtering
- Mood selection and tracking
- Memory Garden archive visualization

**Key Files:**
- `src/components/journal/MoonRoom.jsx`
- `src/components/journal/MoonVisual.jsx`
- `src/components/journal/MoodTracker.jsx`
- `src/components/journal/MemoryGarden.jsx`

---

## Phase 3: Integration & Polish (Weeks 11-12)

### Week 11: Mode Switching & Cross-Linking

**Features:**
- Smooth DJ ↔ Journal mode transitions
- Link audio mixes to journal entries
- Unified settings panel

**Key Files:**
- `src/components/layout/ModeSwitch.jsx`
- `src/components/shared/AudioBloomLink.jsx`
- `src/components/settings/Settings.jsx`

### Week 12: Export & Final Polish

**Features:**
- Data backup and restore
- Animation polish with reusable variants
- Comprehensive testing
- Performance optimization

**Key Files:**
- `src/engine/storage/Exporter.js`
- `src/utils/animations.js`
- `src/tests/integration/DJMode.test.js`
- `vite.config.js` - Build optimization

---

## Key Technical Concepts

### Audio Engine Architecture

The AudioEngine class manages 4 simultaneous audio tracks (one per petal), applies effects, and handles crossfading:

```javascript
class AudioEngine {
  tracks[4]      // Audio players for each petal
  effects{}      // Reverb, delay, filter, distortion
  crossfader     // Balance between channels A (1-2) and B (3-4)
  
  loadTrack()    // Load audio file to petal
  playPetal()    // Play with pressure-based volume
  setEffect()    // Apply effect with value 0-1
  setCrossfade() // Set channel balance
}
```

### Database Schema

```javascript
Blooms {
  id, userId, type, content, privacy,
  moonPhase, tags[], reactions[],
  createdAt, updatedAt, linkedMix
}

Templates {
  id, name, fields[], icon, createdAt
}

Settings {
  audio, journal, appearance, notifications
}
```

### State Management Pattern

Using Zustand with Immer for immutable updates:

```javascript
useDJStore      // Track playback, effects, crossfade
useJournalStore // Blooms, filters, current bloom
useAppStore     // User, settings, current mode
```

---

## Success Metrics

- ✅ Audio latency < 20ms
- ✅ 60fps animations maintained
- ✅ First interaction < 3 seconds load time
- ✅ Works on desktop + mobile (responsive)
- ✅ All data persists locally
- ✅ Export/import successful

---

## Deployment Strategy

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
# Output: dist/ folder
```

### Hosting Options

1. **Vercel** (Recommended)
   - Auto-deploy from GitHub
   - Zero config
   - Free tier

2. **Netlify**
   - Similar to Vercel
   - Easy custom domains

3. **GitHub Pages**
   - Free static hosting
   - Configure `base` in vite.config.js

---

## Development Workflow

1. **Build feature-by-feature** - Each feature is self-contained
2. **Test incrementally** - Verify each component works before moving on
3. **Commit frequently** - Small, focused commits
4. **Iterate on UX** - Refine interactions and animations
5. **Document decisions** - Keep notes on technical choices

---

## Progressive Enhancement Plan

### MVP (Weeks 1-6)
- Basic DJ interface with petal pads
- Audio playback and effects
- Sample management

### Extended (Weeks 7-10)
- Full journal system
- Moon tracking
- Mood tracking

### Complete (Weeks 11-12)
- Mode integration
- Data portability
- Polish and testing

---

## Next Steps

1. ✅ Initialize Vite project
2. ✅ Install dependencies
3. ✅ Create file structure
4. ✅ Set up design system
5. 🎯 Build AudioEngine
6. 🎯 Create first petal pad
7. 🎯 Test audio playback

---

**Created with sacred intention for the Bloomboard project**  
*Building the web simulator foundation first ensures a smooth path to physical hardware* 🌺

