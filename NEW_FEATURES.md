# New Features & Navigation Guide

## 🎮 Navigation Controls

### Desktop
- **Scroll Down** → Next video
- **Scroll Up** → Previous video
- **Arrow Down / Space** → Next video
- **Arrow Up** → Previous video
- **Click Progress Dots** → Jump to specific video

### Mobile / Touch
- **Swipe Up** → Next video
- **Swipe Down** → Previous video
- **Tap Progress Dots** → Jump to specific video
- **Tap Prev/Next Buttons** → Navigate sequentially

### On-Screen Controls
- **▲ Prev Button** → Go to previous video (when available)
- **Next ▼ Button** → Go to next video
- **🔊/🔇 Button** → Toggle mute/unmute
- **Progress Dots** (right side) → Visual progress + direct navigation

## 📊 Enhanced Metrics Captured

### Engagement Metrics
| Metric | Description |
|--------|-------------|
| `interactionCount` | Total number of user interactions |
| `engagementScore` | Interactions per second (engagement density) |
| `timeToFirstPlay` | Milliseconds until user first played video |

### Playback Behavior
| Metric | Description |
|--------|-------------|
| `playCount` | Number of times play was triggered |
| `pauseCount` | Number of times pause was triggered |
| `seekCount` | Number of times user jumped positions |
| `completionRate` | Percentage of video completed (0-100) |
| `maxPctWatched` | Highest point reached in video |
| `minPctWatched` | Lowest point reached in video |

### Video Quality & Performance
| Metric | Description |
|--------|-------------|
| `bufferingEvents` | Number of buffering occurrences |
| `avgPlaybackSpeed` | Average playback speed |
| `videoDuration` | Total duration of the video |
| `finalPosition` | Position in video when user left |

### User Actions
| Metric | Description |
|--------|-------------|
| `muteToggleCount` | Number of mute/unmute actions |
| `fullscreenCount` | Number of fullscreen toggles |
| `replayCount` | Number of replay actions |

### Session Context
| Metric | Description |
|--------|-------------|
| `dwellMs` | Total time spent on video (milliseconds) |
| `watchedMs` | Actual time video was playing |
| `exitReason` | How user left: 'completed', 'skipped', etc. |

## 🎯 What You Can Learn

### User Engagement
```sql
-- High engagement users (>1 interaction per 5 seconds)
SELECT * FROM video_events 
WHERE engagementScore > 0.2;
```

### Completion Rates
```sql
-- Videos with low completion
SELECT videoId, AVG(completionRate) as avg_completion
FROM video_events 
GROUP BY videoId 
HAVING avg_completion < 50;
```

### Playback Issues
```sql
-- Videos with frequent buffering
SELECT videoId, AVG(bufferingEvents) as avg_buffering
FROM video_events 
GROUP BY videoId 
HAVING avg_buffering > 3;
```

### Skip Patterns
```sql
-- Videos skipped without watching
SELECT * FROM video_events 
WHERE exitReason = 'skipped' 
AND maxPctWatched < 25;
```

## 🔄 Migration Notes

The database automatically migrates when you restart the server:

```bash
npm start
```

Look for console output:
```
✓ Database migration complete. Added 11 new columns.
```

If no migration needed:
```
(silent - no message means already up to date)
```

## 🛠️ Troubleshooting

### Videos Not Playing
1. Check browser console for YouTube API errors
2. Verify video IDs are valid and embeddable
3. Try refreshing the page
4. Clear browser cache

### Navigation Not Working
1. Ensure you've completed consent screen
2. Check that videos array is not empty
3. Verify no JavaScript errors in console
4. Try using different navigation method (button vs. scroll)

### Metrics Not Captured
1. Check that server is running latest code
2. Verify database has new columns (check migration log)
3. Ensure session is active (heartbeat running)
4. Check browser console for API errors

## 📱 Mobile-Specific Notes

- **Autoplay** may be blocked on mobile - user must tap play first
- **Fullscreen** behavior varies by browser
- **Swipe detection** requires 50px minimum movement
- **Background play** not supported (video pauses when tab hidden)

## 🎨 Visual Indicators

- **Green Badge** = Organic content
- **Red Badge** = Ad content
- **White Progress Dot** = Current video
- **Purple Progress Dot** = Completed video
- **Gray Progress Dot** = Not yet viewed
- **🔊 Icon** = Audio unmuted
- **🔇 Icon** = Audio muted

## 🔐 Data Privacy

All metrics are:
- Anonymous (no PII captured)
- Session-specific
- Stored locally in SQLite
- Exportable via researcher dashboard
- Can be deleted by removing session records
