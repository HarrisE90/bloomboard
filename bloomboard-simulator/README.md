# 🌸 Bloomboard Web Simulator

A web-based simulator for the Bloomboard device - combining a DJ interface with a sacred digital garden for journaling.

## 🎯 Project Status

**Phase 0: Foundation & Setup** ✅ COMPLETE

### Completed
- ✅ Vite + React project initialized
- ✅ All core dependencies installed (Tone.js, Zustand, Framer Motion, React Router, etc.)
- ✅ Complete file structure created
- ✅ Design system established (theme.js + global.css)
- ✅ Routing setup with React Router
- ✅ Landing page with mode navigation
- ✅ AppShell layout with mode toggle
- ✅ Placeholder components for DJ Mode, Journal Mode, and Settings

### Tech Stack
- **Framework**: React 18 + Vite
- **Audio**: Tone.js, Howler.js, WaveSurfer.js
- **State**: Zustand + Immer
- **UI/Animation**: Framer Motion
- **Routing**: React Router DOM
- **Storage**: LocalForage (IndexedDB)
- **Utilities**: date-fns, uuid

## 🚀 Getting Started

### Installation
```bash
cd bloomboard-simulator
npm install
```

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

## 📂 File Structure

```
src/
├── components/
│   ├── dj/              # DJ interface components
│   ├── journal/         # Journal components
│   ├── shared/          # Shared UI components (ModeToggle)
│   ├── layout/          # Layout components (AppShell, Landing)
│   └── settings/        # Settings components
├── engine/
│   ├── audio/           # Audio engine (coming in Phase 1)
│   └── storage/         # Storage layer (coming in Phase 2)
├── stores/
│   ├── djStore.js       # DJ state (coming in Phase 1)
│   ├── journalStore.js  # Journal state (coming in Phase 2)
│   └── appStore.js      # App-wide state
├── hooks/               # Custom React hooks
├── utils/               # Utility functions
├── styles/              # Global styles and theme
│   ├── theme.js         # Design system tokens
│   └── global.css       # Global CSS with CSS variables
└── config/              # Configuration files
```

## 🎨 Design System

The design system is based on soft, feminine colors with an emphasis on gentle interactions:

### Colors
- **Primary**: Pink (#F4C2D3), Cream (#FFF5EE), Gold (#E8D5B7)
- **Accent**: Bloom (#FFB6C1), Whisper (#E6E6FA), Sacred (#DDA0DD)
- **Neutral**: White, Light Gray, Mid Gray, Dark Gray
- **Semantic**: Success, Warning, Error, Info

### Typography
- **Primary Font**: Inter (UI elements)
- **Display Font**: Playfair Display (headings)
- **Sizes**: xs (12px) to xxl (32px)

### Spacing
Consistent spacing scale from xs (4px) to xxl (48px)

### Border Radius
From sm (8px) to full (circular)

## 📅 Development Roadmap

### ✅ Phase 0: Foundation (Week 1) - COMPLETE
- Project setup, dependencies, design system

### 🎯 Phase 1: DJ Interface (Weeks 2-6) - NEXT
- Audio Engine with Tone.js
- Petal Pads with pressure simulation
- Waveform visualization
- Effect controls (reverb, delay, filter, distortion)
- Loop creation
- Voice recording
- Sample library

### Phase 2: Journal Features (Weeks 7-10)
- Database layer with IndexedDB
- Daily Bloom journaling
- Whispers (quick notes)
- Privacy settings
- Visual timeline
- Custom templates
- Memory Garden archive
- Moon Room (phase tracking)
- Mood tracking

### Phase 3: Integration & Polish (Weeks 11-12)
- Mode switching refinement
- Cross-linking DJ mixes with journal entries
- Unified settings
- Data export/import
- Animation polish
- Testing

## 🌟 Key Features (Coming Soon)

### DJ Mode
- 4 Pressure-Sensitive Virtual Petal Pads
- Real-time audio effects
- Loop creation and management
- Voice recording
- Sample library with drag-and-drop
- Audio mix export

### Journal Mode
- Daily bloom journaling
- Quick whispers (ephemeral notes)
- Moon phase tracking
- Mood insights and charts
- Custom journal templates
- Memory Garden archive
- Privacy levels (private, shared, community)

## 📝 Notes

This is a web-based proof of concept that will later be ported to a physical Raspberry Pi-based device with actual hardware controls.

The design philosophy emphasizes:
- Soft-tech approach
- Gentle, emotion-centered interactions
- Sacred, intentional, beautiful design
- Smooth 60fps animations
- <20ms audio latency goal

## 🤝 Contributing

This is currently a personal project. Development is following the detailed plan in `../bloomboard_websim_detailed_plan.md`.

---

**Created with sacred intention** 🌺
*Building the digital garden, one bloom at a time*
