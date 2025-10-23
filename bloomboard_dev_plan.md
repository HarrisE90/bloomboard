# 🌸 Bloomboard Development Plan
**A Feminine DJ Interface + Sacred Digital Garden**

---

## 📋 Project Overview

### Vision
Dual-system creative sanctuary combining:
- **Physical Device**: Portable tactile DJ interface for intuitive audio blending
- **Digital Garden**: Soul-rooted journaling ecosystem for rituals and self-tracking

### Core Philosophy
- Soft-tech approach with gentle, emotion-centered interaction
- Unified DJ mixing + journaling experience
- Sacred, intentional, beautiful design

---

## 🎛️ Physical Device Specs

### Audio System
- **Input**: High-quality microphone (XLR/3.5mm combo)
- **Output**: Built-in 2W stereo speakers + 3.5mm jack + Bluetooth
- **Quality**: 48kHz/24-bit professional audio
- **Features**: Real-time effects, looping, crossfading

### Touch Interface
- **4 Pressure-Sensitive Petal Pads**
  - Multi-touch with circular gesture detection
  - Haptic feedback (gentle vibration)
  - LED ring lighting around each pad
  - Functions: Loops, samples, effects, volume

### Display
- **5-7" Touchscreen** (720p minimum, 1080p ideal)
- Displays waveforms, journal interface, mood indicators

### Physical Controls
- **3 Rotary Encoders**: Crossfade, effects, volume
- **5 Soft Buttons**: Play/pause, record, loop, effects, mode switch

### Power & Storage
- **Battery**: 5000mAh Li-Po (5-6 hours)
- **Storage**: MicroSD card (up to 512GB)
- **USB-C**: Charging + data transfer

### Form Factor
- **Size**: ~8" × 6" × 1.5" (portable clutch-bag size)
- **Weight**: 400-600g
- **Materials**: Matte plastic, soft-touch coating
- **Colors**: Muted pink, cream, soft gold

---

## 💻 Software Architecture

### Tech Stack (Unified)
**Primary: React Native + Expo**
- Single codebase for web simulator AND physical device
- Native performance on touch interfaces
- Strong audio library support

**Alternative: Flutter** (excellent animations)

### Core Libraries
- **Audio**: Tone.js, Howler.js, Web Audio API
- **State**: Zustand/Jotai
- **UI**: Framer Motion, Tailwind CSS
- **Storage**: IndexedDB (web), SQLite (device)

### System Architecture
```
┌─────────────────────────────────┐
│  UI Layer (DJ Mode | Journal)   │
├─────────────────────────────────┤
│  Logic (Audio Engine | Journal) │
├─────────────────────────────────┤
│  Hardware (Touch | Audio | LEDs)│
├─────────────────────────────────┤
│  Storage (SQLite | Audio Files) │
└─────────────────────────────────┘
```

---

## 🌐 Web Simulator (POC)

### Purpose
Test all functionality before building physical device:
- UI/UX flow testing
- Audio mixing algorithms
- Journal features
- Visual effects
- User testing

### Features
- Virtual petal pads (click/drag)
- Waveform displays
- Effect controls
- Full journal experience
- Hardware emulation (keyboard shortcuts)
- Mobile-responsive

---

## 🛠️ Parts List & Costs

### Core Components

| Component | Option | Price | Source |
|-----------|--------|-------|--------|
| **Brain** | Raspberry Pi 4 (4GB) | $55-75 | Adafruit, SparkFun |
| **Audio** | HiFiBerry DAC+ ADC | $50-60 | HiFiBerry.com |
| **Display** | 5" HDMI Touch (800×480) | $35-45 | Waveshare |
|           | 7" Touch (1024×600) | $55-70 | Raspberry Pi Official |
| **Touch Pads** | Force Sensitive Resistors (×4) | $32-48 | Adafruit, SparkFun |
| **LED Rings** | NeoPixel Ring 16 LED (×4) | $40 | Adafruit |
| **Haptic** | Vibration Motors (×4) | $12 | Adafruit |
| **Encoders** | Rotary with Push (×3) | $12 | Adafruit, SparkFun |
| **Buttons** | Soft-Touch Momentary (×5) | $8 | Adafruit |
| **Battery** | 5000mAh Li-Po + Charger | $35-50 | Adafruit |
| **Storage** | MicroSD 64-128GB | $10-20 | Amazon |
| **Speakers** | 3W Stereo (×2) + Amp | $18-27 | Adafruit |
| **Enclosure** | 3D Printed or Acrylic | $30-60 | DIY/Ponoko |
| **Misc** | Cables, wire, solder, etc. | $50 | Various |

### Total Cost
- **Budget**: $400-500
- **Mid-Range**: $550-700
- **Premium**: $750-900

### Where to Buy
- **Adafruit** / **SparkFun**: Best for DIY electronics
- **Digi-Key** / **Mouser**: Professional components
- **Amazon**: Quick shipping
- **HiFiBerry**: Audio interfaces
- **Waveshare**: Displays
- **AliExpress**: Budget option (slow shipping)

---

## 📅 Development Roadmap (3-6 Months)

### Phase 1: Web Simulator (Weeks 1-6)

**Weeks 1-2: Setup & UI**
- Initialize React Native Web project
- Design system & color palette
- Basic navigation
- Onboarding flow

**Weeks 3-4: DJ Core**
- Audio engine (Tone.js)
- Virtual petal pads
- Waveform visualizations
- Crossfade controls

**Weeks 5-6: DJ Advanced**
- Loop creation
- Audio effects
- Voice recording
- Sample library
- Export mixed audio

### Phase 2: Journal (Weeks 7-10)

**Weeks 7-8: Core**
- Database schema
- Daily Bloom Journal
- Whisper creation
- Bloom reactions
- Privacy settings

**Weeks 9-10: Advanced**
- Visual timeline
- Custom templates
- Archive/Memory Garden
- Moon Room
- Mood tracking

### Phase 3: Integration (Weeks 11-12)

- DJ ↔ Journal mode switching
- Cross-linking features
- Unified settings
- Data export
- Animation polish
- User testing
- Bug fixes

### Phase 4: Hardware (Weeks 13-18)

**Weeks 13-14: Components**
- Order parts
- Test each component
- Breadboard prototype
- Test touch pads & audio

**Weeks 15-16: Integration**
- Wire all components
- GPIO communication
- Calibrate inputs
- Haptic feedback
- LED patterns

**Week 17: Software Port**
- Port to Raspberry Pi
- Configure Linux audio
- Optimize performance
- Hardware input mapping

**Week 18: Enclosure**
- Design 3D case
- Fabricate enclosure
- Final assembly
- Physical testing

### Phase 5: Launch (Weeks 19-24)

**Weeks 19-20: Testing**
- Battery optimization
- Audio quality tuning
- UI refinement
- Bug fixing

**Weeks 21-22: Documentation**
- User manual
- Setup guide
- Troubleshooting
- Video tutorials

**Weeks 23-24: Final Polish**
- Last adjustments
- Backup/restore
- Firmware updates
- Launch prep

---

## 💾 Technical Pseudocode

### Audio Engine Core
```javascript
CLASS AudioEngine:
  PROPERTIES:
    - tracks[4]: audio buffers
    - effects: {reverb, delay, filter}
    - crossfader: 0-1
    
  METHODS:
    LOAD_TRACK(file, petalIndex)
    PLAY_PETAL(index, pressure)
    SET_LOOP(index, start, end)
    APPLY_EFFECT(name, value)
    CROSSFADE(value)
    START_RECORDING()
    STOP_RECORDING()
```

### Petal Pad Controller
```javascript
CLASS PetalPad:
  ON_TOUCH_START:
    - Trigger haptic
    - Play audio at pressure level
    - Animate LED ring
    
  ON_TOUCH_MOVE:
    - Detect circular gestures
    - Apply effects
    - Update volume
    
  ON_TOUCH_END:
    - Smooth fade
    - Reset LED
```

### Journal Engine
```javascript
CLASS JournalEngine:
  METHODS:
    CREATE_BLOOM(type, content, privacy)
    GET_BLOOMS(filter)
    ADD_BLOOM_REACTION(id, type)
    CREATE_TEMPLATE(name, structure)
    ARCHIVE_BLOOM(id)
```

### Hardware Controller
```javascript
CLASS HardwareController:
  METHODS:
    READ_FSR(sensorIndex) → pressure
    TRIGGER_HAPTIC(index, intensity, duration)
    UPDATE_LED_RING(index, color, brightness)
    ON_ENCODER_TURN(index, direction)
    ON_BUTTON_PRESS(index)
```

### Database Schema
```sql
-- Core Tables
users (id, soul_name, student_id, role, aura_color)
blooms (id, user_id, type, content, privacy, moon_phase, created_at)
bloom_tags (bloom_id, tag)
audio_tracks (id, filename, duration, waveform_data)
templates (id, name, structure, icon)
reactions (id, bloom_id, reaction_type)
```

---

## 🎯 Quick Start

### Web Simulator Setup
```bash
# Initialize
npx create-react-app bloomboard-simulator
cd bloomboard-simulator

# Install dependencies
npm install tone howler framer-motion zustand react-router-dom

# Start development
npm start
```

### Physical Device Setup
```bash
# On Raspberry Pi
sudo apt update
sudo apt install nodejs npm python3-pip libasound2-dev jackd2

# Install GPIO libraries
pip3 install RPi.GPIO pigpio adafruit-circuitpython-neopixel

# Clone and build
git clone [your-repo]
cd bloomboard
npm install
npm run build
```

---

## 📚 Key Resources

### Documentation
- **Tone.js**: https://tonejs.github.io/
- **React Native**: https://reactnative.dev/
- **Raspberry Pi**: https://www.raspberrypi.org/documentation/
- **Adafruit Learn**: https://learn.adafruit.com/

### Communities
- Reddit: r/raspberry_pi, r/diyaudio
- Discord: Adafruit, Raspberry Pi

---

## 🌸 Development Strategy

### Key Principles
1. **Web simulator first** - Test risk-free
2. **Unified tech stack** - One codebase
3. **Gradual hardware prototyping** - Component by component
4. **Iterate constantly** - Refine before finalizing

### Success Metrics
- Smooth 60fps animations
- <20ms audio latency
- 5+ hours battery life
- Intuitive first-time use
- Emotional resonance with users

---

## ✨ Next Steps

1. **Week 1**: Set up development environment
2. **Week 1**: Start web simulator Phase 1
3. **Week 2**: Order initial hardware components
4. **Ongoing**: Daily development sprints (2-4 hours)

---

**Created with sacred intention for Sunny & Harris**
*May this device bloom into existence* 🌺