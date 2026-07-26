# ReelPulse – Project Summary

**Status**: ✅ Complete and ready to run

## What You're Getting

A full-stack web application for running attention retention studies on YouTube Shorts content. Researchers upload videos, participants watch a randomized feed, and behavioral data is automatically captured and exportable.

### Core Features

✅ **Researcher Dashboard**
- Create studies, bulk-paste YouTube Shorts links
- Tag videos as ad/organic automatically
- Share participant links
- Export all data as JSON

✅ **Participant Feed**
- Full-screen vertical video player (YouTube IFrame API)
- Swipe/tap gestures for navigation
- Automatic behavioral tracking
- Consent + privacy by default

✅ **Behavioral Tracking**
- Watch time, % watched, play/pause/replay counts
- Mute toggles, skip events
- Exit reason (completed/skipped/abandoned)
- 15-second heartbeat to catch partial sessions

✅ **Survey Integration**
- Redirect to Typeform after videos
- SessionId passed as hidden field
- Joined data export (behavior + survey)

✅ **Database**
- SQLite (zero setup, file-based)
- Auto-initializing schema
- Production-ready (no migrations needed)

✅ **Authentication**
- Minimal login (username/password)
- Demo user included (`demo`/`demo`)
- Easy to add more researchers

## Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18 + Vite + React Router |
| Backend | Node.js + Express |
| Database | SQLite + better-sqlite3 |
| Video | YouTube IFrame Player API (embed-compliant) |
| Styling | Vanilla CSS with design system variables |

## File Structure

```
reelpulse/
├── server/
│   ├── index.js              # Main API server
│   └── db.js                 # SQLite schema & initialization
├── client/
│   ├── src/
│   │   ├── pages/            # Login, Dashboard, Feed, Survey redirect
│   │   ├── components/       # VideoPlayer, ConsentScreen, StudyList, etc.
│   │   ├── App.jsx
│   │   └── App.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── package.json              # Root (workspace) dependencies
├── README.md                 # Overview & deployment guide
├── QUICKSTART.md             # 2-minute getting started
├── DEPLOYMENT.md             # Hosting on Render, Railway, VPS
├── API.md                    # Full API reference
├── ANALYSIS_EXAMPLE.py       # Python script for data analysis
└── PROJECT_SUMMARY.md        # This file
```

## Quick Commands

```bash
# Install
npm install

# Dev
npm run dev
# Frontend: http://localhost:5173
# Backend: http://localhost:3000

# Build React
cd client && npm run build

# Prod start (serves React from backend)
npm start

# Default login
username: demo
password: demo
```

## How It Works

### Researcher Flow
1. Login with demo/demo
2. Create study → paste YouTube Shorts URLs → tag ad/organic
3. Get participant link → share it
4. Watch live session count
5. Export JSON data anytime

### Participant Flow
1. Open link → read consent → accept
2. Watch randomized feed of videos
3. Swipe up or skip to advance
4. After all videos → redirected to Typeform (optional)
5. Data automatically saved

### Data Model

**Studies** (researcher owns many)
├─ **Videos** (study has many, tagged ad/organic)
└─ **Sessions** (study has many, one per participant)
   ├─ **VideoEvents** (session has many, one per video watched)
   └─ **SurveyResponse** (0 or 1, joined on sessionId)

## Key APIs

**Researcher:**
- `POST /api/studies` – Create
- `GET /api/studies` – List
- `GET /api/studies/:id/export` – Export all data

**Participant:**
- `POST /api/studies/:id/sessions` – Start (record consent)
- `POST /api/sessions/:id/events` – Log video exit
- `POST /api/sessions/:id/heartbeat` – Keep-alive

## Data Exported

Per session:
```json
{
  "session": {
    "id": "uuid",
    "consentGivenAt": "ISO8601",
    "completed": false
  },
  "events": [
    {
      "videoOrder": 0,
      "dwellMs": 30000,
      "watchedMs": 28000,
      "maxPctWatched": 95,
      "playCount": 1,
      "pauseCount": 0,
      "replayCount": 0,
      "muteToggleCount": 1,
      "exitReason": "completed"
    }
  ],
  "survey": {
    "question_1": "answer_1"
  }
}
```

Perfect for:
- Retention analysis
- Ad vs. organic comparison
- Drop-off patterns
- Behavioral metrics by segment
- Survey response correlation

## Deployment

### Easiest: Render

1. Push to GitHub
2. Connect at render.com
3. Auto-deploys
4. SQLite persists on disk

See `DEPLOYMENT.md` for Railway, Fly.io, Docker, VPS options.

## What's *Not* Included

❌ Biometric tracking (no webcam/eye-tracking) – behavioral proxies only
❌ Video hosting – streams from YouTube only
❌ Advanced analytics dashboard – export to external tools instead
❌ Multi-tenant support – single researcher per instance
❌ Mobile app – web-only (responsive)

These are intentional: keeps it lean, compliant, and easy to deploy.

## Next Steps

1. **Try it locally**: `npm install && npm run dev`
2. **Create a test study** with real YouTube Shorts links
3. **Share participant link** with friends/colleagues
4. **Export data** and analyze in R/Python/Excel
5. **Deploy** when ready (Render takes 2 minutes)

## Customization

Easy to extend:
- Add custom surveys (instead of Typeform)
- Add dashboard analytics
- Add team/multi-researcher support
- Upgrade to PostgreSQL at scale
- Add biometric data (separate system)
- Add A/B testing framework

## Support / Troubleshooting

**Videos won't embed?**
- Check URL is public Shorts (not age-restricted)
- Test: `https://youtube.com/embed/VIDEO_ID`

**Port in use?**
- Change PORT env var or kill process

**Database locked?**
- Restart server (SQLite release lock)

**Data not appearing?**
- Heartbeat updates `endedAt`; give it 15 seconds

## License

MIT – use freely for research, education, personal projects.

## Questions?

- See `QUICKSTART.md` for 2-minute setup
- See `API.md` for all endpoints
- See `DEPLOYMENT.md` for hosting
- See `ANALYSIS_EXAMPLE.py` for data wrangling

---

**You're all set.** ReelPulse is production-ready. Deploy it, run your studies, export your data, and ship it off to your analytics team.

Questions welcome.
