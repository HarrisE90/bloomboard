# Fix #2: Mode Switch State Persistence & Visual Feedback

## Status: 📋 PLANNED (Ready to Implement After Fix #1 Testing)

## Problem Identified
When users switch between DJ and Journal modes:
1. **Lost State**: DJ mix state (active pads, track progress, effect settings) is not preserved
2. **Unclear Feedback**: Mode switch button needs clearer visual indication of current mode
3. **Jarring Transition**: No smooth handoff between modes causes disorientation

## Impact
- **User Frustration**: Losing creative work when exploring journal
- **Reduced Cross-Mode Usage**: Users avoid switching to prevent losing DJ state
- **Cognitive Load**: Unclear which mode they're in after switching

## Proposed Solution

### Part A: State Persistence (Priority: CRITICAL)

#### 1. **Create DJ State Store**
Store and restore DJ session state when switching modes:

```javascript
// New file: src/stores/djSessionStore.js
const djSessionState = {
  activePads: [false, false, false, false, false],
  playheadPosition: 0.0,
  effectSettings: {
    reverb: 0.65,
    delay: 0.20,
    filter: 0.50
  },
  trackVolumes: [85, 72, 0, 68, 0],
  currentTime: 83.5, // seconds
  isPlaying: false,
  lastSaved: Date.now()
};
```

#### 2. **Persist on Mode Switch**
When user clicks "JOURNAL" button:
- Save current DJ state to `djSessionStore`
- Pause all audio (if playing)
- Show subtle "DJ state saved ✓" toast
- Transition to Journal mode

#### 3. **Restore on Return**
When user clicks "DJ MODE" button:
- Check if `djSessionStore` has recent state (< 1 hour old)
- Restore petal pad states, playhead position, effects
- Show "Restored your last session ✓" toast
- Resume playback if it was active before

### Part B: Enhanced Visual Feedback (Priority: HIGH)

#### 1. **Mode Switch Button Enhancements**
**Current State:**
```
[📓 JOURNAL]  (simple button, same style in both modes)
```

**Proposed Enhancement:**
```
DJ Mode Screen:
[📓 Switch to JOURNAL] ← Pink accent glow, pulsing animation

Journal Mode Screen:
[🎛️ Back to DJ MODE] ← Different icon, blue/purple accent
```

**Visual Changes:**
- **Dynamic Icon**: 📓 in DJ mode, 🎛️ in Journal mode
- **Dynamic Label**: "Switch to JOURNAL" vs "Back to DJ MODE"
- **Accent Color**: Pink (#FFB6C1) in DJ, Purple (#E6E6FA) in Journal
- **Pulse Animation**: Gentle scale pulse (1.0 → 1.05 → 1.0) when idle
- **Transition Effect**: 0.3s crossfade between states

#### 2. **Status Bar Mode Indicator**
Add subtle mode indicator to status bar:

```
DJ Mode:
[🎛️ DJ] 3:41 PM [Waxing Gibbous] [Battery 78%]

Journal Mode:
[🌸 Journal] 3:41 PM [Waxing Gibbous] [Battery 78%]
```

- Small icon + label on left side of status bar
- Color-coded: Pink for DJ, Lavender for Journal
- Persistent across all screens in that mode

#### 3. **Transition Animation**
Replace instant mode switch with smooth transition:

**Phase 1 - Fade Out** (200ms):
- Screen content fades to black
- Show large mode icon (🎛️ or 🌸) in center
- Subtle bloom particle effect

**Phase 2 - Mode Change** (100ms):
- Update internal state
- Load new mode's components
- Prepare animations

**Phase 3 - Fade In** (300ms):
- New mode screen slides up from bottom
- Content fades in with stagger effect
- Show toast notification

**Total Duration:** 600ms (smooth but not too slow)

### Part C: State Management Architecture

#### Data Flow
```
┌─────────────────┐
│  BloomboardDevice│
│   (Parent)       │
│                  │
│ currentMode: "dj"│
│ djSession: {...} │
└────────┬─────────┘
         │
    ┌────┴────┐
    │         │
┌───▼──┐  ┌──▼────┐
│DJ Mode│  │Journal│
│       │  │ Mode  │
│Loads  │  │Reads  │
│session│  │session│
└───────┘  └───────┘
```

#### Storage Strategy
1. **In-Memory (Current Session)**: React state in `BloomboardDevice`
2. **LocalStorage (Backup)**: Auto-save every 30 seconds
3. **Session Storage (Temporary)**: Clear on browser close

## Implementation Checklist

### Phase 1: State Persistence (Implement First)
- [ ] Create `djSessionStore.js` with state schema
- [ ] Add state save function in `BloomboardDevice`
- [ ] Add state restore function in `BloomboardDevice`
- [ ] Pass session state to `WaveformVisualization` as prop
- [ ] Update `WaveformVisualization` to consume session state
- [ ] Add localStorage backup (optional but recommended)
- [ ] Test state persistence across mode switches

### Phase 2: Visual Feedback (Implement Second)
- [ ] Update `ModeButton` component with dynamic icon/label
- [ ] Add pulse animation to mode button
- [ ] Create mode indicator for status bar
- [ ] Design transition animation components
- [ ] Implement screen fade/slide transition
- [ ] Add toast notifications for state save/restore
- [ ] Test visual consistency and timing

### Phase 3: Polish & Edge Cases (Implement Third)
- [ ] Handle expired session state (> 1 hour old)
- [ ] Add "Resume session?" prompt if state exists
- [ ] Implement "Clear DJ session" option in settings
- [ ] Add loading state during session restore
- [ ] Handle missing/corrupted session data gracefully
- [ ] Test with various session lengths and content

## Testing Instructions (After Implementation)

### Basic Functionality
1. **Start a DJ session**
   - Activate 3-4 petal pads
   - Adjust effect controls (Reverb, Delay, Filter)
   - Let playhead reach ~30 seconds
2. **Switch to Journal mode**
   - Click "Switch to JOURNAL" button
   - Verify toast shows "DJ state saved ✓"
   - Verify all DJ audio stops
3. **Explore Journal mode**
   - Navigate to different journal screens
   - Create a bloom entry (optional)
   - Wait at least 10 seconds
4. **Return to DJ mode**
   - Click "Back to DJ MODE" button
   - Verify toast shows "Restored your last session ✓"
   - **CHECK**: All petal pads in same state as before
   - **CHECK**: Playhead at same position
   - **CHECK**: Effect controls at same values
   - **CHECK**: Track volumes unchanged

### Edge Case Testing
- [ ] Switch modes rapidly (5+ times in 10 seconds)
- [ ] Leave in Journal mode for 5 minutes, then return
- [ ] Refresh page while in Journal mode (state should clear)
- [ ] Close browser and reopen (test localStorage backup)
- [ ] Switch with no active pads (empty session)
- [ ] Switch while audio is playing vs paused

### Visual Testing
- [ ] Mode button icon changes correctly
- [ ] Mode button label changes correctly
- [ ] Pulse animation is subtle and not distracting
- [ ] Transition animation feels smooth (not too fast/slow)
- [ ] Toast notifications appear and dismiss properly
- [ ] Status bar mode indicator updates instantly
- [ ] No visual glitches during transition

### Performance Testing
- [ ] Mode switching < 1 second total
- [ ] No lag when restoring large session state
- [ ] No memory leaks after 20+ mode switches
- [ ] Smooth 60fps animation during transition

## Expected Behavior

### Scenario 1: First Time User
```
DJ Mode (Fresh) → Switch to Journal → Back to DJ
Result: Empty DJ screen (no state to restore)
Toast: "Welcome back to DJ Mode"
```

### Scenario 2: Active Session
```
DJ Mode (3 pads active, effects tweaked) → Journal → Back
Result: Exact same DJ state restored
Toast: "Restored your last session ✓"
Time elapsed: < 5 minutes
```

### Scenario 3: Stale Session
```
DJ Mode → Journal (wait 2 hours) → Back
Result: Cleared state (too old)
Toast: "Starting fresh DJ session"
Prompt: "Found old session. Restore?"
```

## Success Criteria

### Functional
- ✅ 100% state persistence accuracy
- ✅ State restoration within 500ms
- ✅ Zero audio glitches during mode switch
- ✅ Graceful handling of missing/invalid state

### UX
- ✅ Users understand which mode they're in (5/5 testers)
- ✅ Transition feels natural and smooth (rated 4+/5)
- ✅ No confusion about state persistence (0 questions)
- ✅ Mode button is easily discoverable (< 10 seconds to find)

### Technical
- ✅ No console errors during mode switch
- ✅ Memory usage stable after 50+ switches
- ✅ Works across all modern browsers
- ✅ LocalStorage backup survives page refresh

## Known Limitations
1. **Audio State**: Currently only visual state is persisted (no actual audio playback)
2. **Session Timeout**: State expires after 1 hour of inactivity
3. **No Undo**: Once switched, can't undo the switch (restore only)
4. **Single Session**: Only most recent DJ session is saved (no history)

## Future Enhancements (Phase 2+)
1. **Multiple Session Slots**: Save up to 5 DJ sessions
2. **Session History**: View and restore previous sessions
3. **Cross-Device Sync**: Save session to cloud (requires backend)
4. **Auto-Resume**: Automatically resume playback on return
5. **Session Preview**: Show thumbnail of saved session before restore

---

**Date Created:** December 24, 2025
**Priority:** HIGH (Critical for user retention)
**Estimated Implementation Time:** 3-4 hours
**Estimated Testing Time:** 20-30 minutes
**Dependencies:** Fix #1 must be tested first

---

## User Testing Questions (For Sunny)

After testing Fix #2, please answer:

1. **Did you notice your DJ state was preserved when switching back?** (Yes/No)
2. **Was the mode button label clear about what it does?** (1-5 scale)
3. **Did the transition animation feel smooth or jarring?** (Smooth/Jarring/No opinion)
4. **How quickly did you understand which mode you were in?** (Immediately/Few seconds/Confused)
5. **Any unexpected behavior or bugs?** (Free text)
6. **Suggestions for improvement?** (Free text)


