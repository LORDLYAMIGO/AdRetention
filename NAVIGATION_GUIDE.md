# Video Navigation Guide

## 🎮 Navigation Methods

```
┌─────────────────────────────────────────────────────────────┐
│                    SHORTS PLAYER INTERFACE                   │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  [AD] [1/10]                                    ⚫ ← Prev    │
│                                                 ⚫ ← Current  │
│                                                 ⚫            │
│         ┌───────────────────────┐               ⚫            │
│         │                       │               ⚫            │
│         │   VIDEO CONTENT       │               ⚫            │
│         │   YouTube Player      │               ⚫            │
│         │                       │               ⚫            │
│         └───────────────────────┘               ⚫ ← Next    │
│                                                 ⚫            │
│                                                               │
│  ↕ Scroll or swipe to navigate • 🔊                          │
│                                                               │
│                                    [▲ Prev]                  │
│                                    [Next ▼]                  │
│                                    [  🔊  ]                  │
└─────────────────────────────────────────────────────────────┘
```

## 🖱️ Desktop Navigation

### Method 1: Mouse Wheel
```
Scroll DOWN ⬇️  → Next Video
Scroll UP   ⬆️  → Previous Video
```

### Method 2: Keyboard
```
Arrow Down ↓  → Next Video
Space Bar     → Next Video
Arrow Up   ↑  → Previous Video
```

### Method 3: Buttons
```
Click [Next ▼]  → Next Video
Click [▲ Prev]  → Previous Video (when available)
Click [🔊/🔇]    → Toggle Mute
```

### Method 4: Progress Dots
```
Click any dot → Jump directly to that video
```

## 📱 Mobile/Touch Navigation

### Method 1: Swipe Gestures
```
Swipe UP   ⬆️  (finger moves up)    → Next Video
Swipe DOWN ⬇️  (finger moves down)  → Previous Video
```

### Method 2: Tap Buttons
```
Tap [Next ▼]  → Next Video
Tap [▲ Prev]  → Previous Video
Tap [🔊/🔇]    → Toggle Mute
```

### Method 3: Progress Dots
```
Tap any dot → Jump directly to that video
```

## 🎯 Visual Indicators

### Video Badge
```
[AD]      → Advertisement (Red background)
[ORGANIC] → Organic Content (Green background)
```

### Video Counter
```
[3/10] → Currently on video 3 of 10 total
```

### Progress Dots (Right Side)
```
⚪ Gray   → Not yet viewed
🟣 Purple → Watched/Completed  
⚫ White  → Currently viewing (larger size)
```

### Mute Status
```
🔊 → Audio ON (unmuted)
🔇 → Audio OFF (muted)
```

## 📊 Navigation Flow

```
┌─────────┐
│ Start   │
│ Video 1 │
└────┬────┘
     │
     ├──────► Scroll/Swipe DOWN ──┐
     │                             │
     ├──────► Press Arrow Down ────┤
     │                             │
     ├──────► Press Space ─────────┤
     │                             │
     └──────► Click "Next ▼" ──────┤
                                   ▼
                             ┌─────────┐
                             │ Video 2 │
                             └────┬────┘
                                  │
     ┌────────────────────────────┼────────────────────────┐
     │                            │                        │
     │                            │                        │
     │ Scroll/Swipe UP            │  Continue Forward      │ Click Progress Dot
     │ Arrow Up                   │  (repeat methods)      │
     │ Click "▲ Prev"             │                        │
     │                            │                        │
     ▼                            ▼                        ▼
┌─────────┐                 ┌─────────┐            ┌──────────┐
│ Back to │                 │ Video 3 │            │ Jump to  │
│ Video 1 │                 │   ...   │            │ Any Video│
└─────────┘                 │ Video N │            └──────────┘
                            └─────────┘
                                  │
                                  │
                            All videos
                            completed?
                                  │
                                  ▼
                            ┌──────────┐
                            │  Survey  │
                            │ Redirect │
                            └──────────┘
```

## ⚡ Quick Tips

### For Researchers
- Progress dots show real-time participant position
- Participants can replay videos by scrolling back
- All navigation actions are tracked in metrics

### For Participants
- **Can't go back?** Make sure you're not on the first video (Video 1/X)
- **Can't go forward?** You might be on the last video
- **Video won't play?** Try clicking the play button or refresh page
- **Scroll not working?** Try using on-screen buttons instead

## 🔄 Navigation Boundaries

```
First Video (1/10):
- ❌ Cannot scroll/swipe UP (no previous)
- ✅ Can scroll/swipe DOWN (to next)
- ❌ "▲ Prev" button hidden
- ✅ "Next ▼" button visible

Middle Video (5/10):
- ✅ Can scroll/swipe UP (to previous)
- ✅ Can scroll/swipe DOWN (to next)
- ✅ "▲ Prev" button visible
- ✅ "Next ▼" button visible

Last Video (10/10):
- ✅ Can scroll/swipe UP (to previous)
- ❌ Cannot scroll/swipe DOWN (no next)
- ✅ "▲ Prev" button visible
- ✅ "Next ▼" button → Redirects to survey
```

## 🎬 Auto-Advance Behavior

```
Video Completed (watched to end):
  ↓
Auto-save metrics
  ↓
Auto-advance to next video
  ↓
If last video: Redirect to survey
```

## 🛠️ Troubleshooting

| Problem | Solution |
|---------|----------|
| Scroll doesn't work | Try swipe gestures or on-screen buttons |
| Swipe doesn't work | Ensure 50px minimum swipe distance |
| Can't go back | Check if you're on first video |
| Progress dots don't work | Ensure consent was given |
| Navigation is slow | Check internet connection |

## 🎨 Customization (For Developers)

### Swipe Sensitivity
```javascript
// In ShortsPlayer.jsx
const diff = touchStartRef.current - touchEnd;
if (Math.abs(diff) > 50) { // Change this value (default: 50px)
```

### Scroll Debounce
```javascript
// In ParticipantFeed.jsx
setTimeout(() => { ... }, 100); // Change this value (default: 100ms)
```

### Transition Speed
```css
/* In ParticipantFeed.css */
transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); /* Change duration */
```

## 📱 Platform Compatibility

| Platform | Scroll | Swipe | Keyboard | Buttons | Dots |
|----------|--------|-------|----------|---------|------|
| Desktop Chrome | ✅ | ❌ | ✅ | ✅ | ✅ |
| Desktop Firefox | ✅ | ❌ | ✅ | ✅ | ✅ |
| Desktop Safari | ✅ | ❌ | ✅ | ✅ | ✅ |
| Mobile iOS | ❌ | ✅ | ❌ | ✅ | ✅ |
| Mobile Android | ❌ | ✅ | ❌ | ✅ | ✅ |
| Tablet | ⚠️ | ✅ | ⚠️ | ✅ | ✅ |

✅ Full support | ⚠️ Depends on device | ❌ Not supported
