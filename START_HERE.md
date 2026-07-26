# ReelPulse – Start Here ⚡

**Welcome!** You now have a complete, production-ready attention retention study platform. Here's how to get going.

---

## 🚀 Quick Start (2 minutes)

```bash
# 1. Install everything
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# Frontend: http://localhost:5173
# Backend: http://localhost:3000 (API)
```

**Login**: `demo` / `demo`

That's it. You're running locally.

---

## 📚 What You Have

A full web app for running attention studies with YouTube Shorts:

- **Researcher dashboard**: Create studies, upload video links, share links with participants
- **Participant feed**: Full-screen YouTube player, swipe to navigate, automatic tracking
- **Behavioral data**: Watch time, % watched, pauses, replays, mutes, skip events
- **Survey redirect**: Typeform integration (optional)
- **Data export**: All data as JSON, ready for analysis

---

## 🎯 First Study in 5 Steps

### 1. Log in
Username: `demo`
Password: `demo`

### 2. Click **+ New Study**

### 3. Fill in:
- **Study name**: "My First Study"
- **Videos** (paste YouTube Shorts links, one per line):
  ```
  https://youtube.com/shorts/dQw4w9WgXcQ
  https://youtube.com/shorts/jNQXAC9IVRw ad
  ```
  (Lines with "ad" are tagged as ads; others as organic)

### 4. Click **Create Study**

### 5. Copy the **Participant Link** and test it
- Open link in new tab/incognito
- Accept consent
- Watch videos (swipe up to skip)
- See "Thank you" page

---

## 📊 Data Your Study Captures

Per video watched:
- **Time metrics**: How long they watched, actual play time, max % reached
- **Actions**: Play, pause, replay, and mute counts
- **Exit reason**: Did they finish, skip, or abandon?
- **Timestamps**: Exact entry/exit times

Everything gets exported as JSON for analysis in Excel, R, Python, or your favorite tool.

---

## 📁 Project Structure

```
reelpulse/
├── server/              ← Node.js/Express API + SQLite
│   ├── index.js         ← All API endpoints
│   └── db.js            ← Database schema
├── client/              ← React frontend
│   ├── src/pages/       ← Login, Dashboard, Feed, etc.
│   ├── src/components/  ← VideoPlayer, ConsentScreen, etc.
│   └── vite.config.js   ← Vite bundler config
├── README.md            ← Full overview
├── QUICKSTART.md        ← Detailed setup
├── DEPLOYMENT.md        ← How to deploy (Render, Railway, VPS)
├── API.md               ← API reference for developers
├── ANALYSIS_EXAMPLE.py  ← Python data analysis
└── PROJECT_SUMMARY.md   ← Architecture & tech stack
```

---

## 🔧 Common Tasks

### Export Study Data
```
Dashboard → Click Study → ⬇️ Export Data
```
Downloads JSON file with all sessions, events, and survey responses.

### Add Typeform Survey
1. Go to typeform.com, create a form
2. Get the form URL
3. Paste into study settings
4. Participants auto-redirect after videos

### Analyze Data
```bash
# Option 1: Use Python script
python ANALYSIS_EXAMPLE.py study-data.json

# Option 2: Use R/Excel/etc
# Import JSON manually and analyze
```

### Deploy to the Internet
See **DEPLOYMENT.md** for:
- **Render** (fastest, 2 clicks)
- **Railway** (easy, free tier)
- **Fly.io** (scalable)
- **VPS** (full control)
- **Docker** (portable)

### Change Demo Password (Production)
Edit `server/index.js`, find `seedUser()`, change credentials.

---

## 🎬 How It Works

### Researcher Perspective
1. Create study with name + YouTube Shorts links
2. Tag videos as ad/organic (happens automatically with "ad" in URL)
3. Share participant link
4. Participants accept → watch → get tracked
5. Export data anytime

### Participant Perspective
1. Open link → read consent → accept
2. Watch videos in randomized order
3. Swipe up or click skip to advance
4. After all videos → optional redirect to Typeform
5. Done

### Behind the Scenes
- Every video exit logs: dwell time, watch %, actions, exit reason
- Session persists even if browser closes (heartbeat every 15s)
- All data stored in SQLite (no external backend needed)
- Data is anonymous (random UUID per session)

---

## 🗂️ Database

**SQLite** file: `reelpulse.db` (auto-created)

Tables:
- `users` – Researcher accounts
- `studies` – Study metadata
- `videos` – Video links + tags
- `sessions` – Per-participant session
- `video_events` – Per-video tracking data
- `survey_responses` – Survey answers (if captured)

No migrations needed. Schema auto-initializes on first run.

---

## 🚢 Deployment Checklist

Ready to deploy?

- [ ] Test locally (`npm run dev`)
- [ ] Customize demo password or use auth endpoint
- [ ] Pick hosting (Render = easiest)
- [ ] Push to GitHub
- [ ] Deploy
- [ ] Test participant link
- [ ] Share with researchers

**Fastest**: 30 minutes from here to live URL using Render.

---

## ❓ Common Questions

**Q: Can I use my own survey tool instead of Typeform?**
A: Yes! Skip Typeform URL and manually capture survey data via `POST /api/surveys` endpoint. See API.md.

**Q: Can I track eye gaze or biometric data?**
A: Not in this version. We use behavioral proxies (watch time, pauses, etc.). Biometric data requires separate hardware/software.

**Q: How many participants can I run?**
A: SQLite handles thousands easily. For millions of events, migrate to PostgreSQL (code supports it).

**Q: What if I have sensitive content?**
A: Data stays in your SQLite file (local or hosted by you). No third-party data collection beyond YouTube's embed. You control all exports.

**Q: Can multiple researchers use one instance?**
A: Not in v1. Each researcher gets their own instance. Multi-tenant support is a future enhancement.

**Q: Can I export data for statistical analysis?**
A: Yes! Export as JSON, load into R, Python, SPSS, SAS, Qualtrics, Excel, etc. ANALYSIS_EXAMPLE.py shows Python approach.

---

## 📖 Documentation

- **QUICKSTART.md** – 2-minute setup (you are here)
- **README.md** – Full feature overview
- **DEPLOYMENT.md** – Hosting options (Render, Railway, VPS, Docker)
- **API.md** – Complete API reference (for developers)
- **ANALYSIS_EXAMPLE.py** – Python analysis template
- **PROJECT_SUMMARY.md** – Architecture & design decisions
- **CHECKLIST.md** – Pre-launch testing checklist
- **QUICK_REFERENCE.txt** – One-page reference card

---

## 🆘 Troubleshooting

| Problem | Solution |
|---------|----------|
| `npm install` fails | Check Node.js 18+; delete node_modules; try again |
| Port 3000 in use | `PORT=8000 npm start` or kill process |
| Videos won't play | Check URL is public YouTube Shorts; test embed manually |
| Data not exporting | Wait 15 seconds (heartbeat updates session); refresh |
| Typeform not redirecting | Verify HTTPS; check hidden field name = "session_id" |
| Database locked | Restart server or delete reelpulse.db |

---

## 🎓 Next Steps

1. **Play locally** (`npm run dev`)
2. **Create test study** with real YouTube links
3. **Share with 2–3 people** to test participant flow
4. **Export data** and inspect JSON format
5. **Read DEPLOYMENT.md** when ready to go live
6. **Deploy to Render/Railway** (5 minutes)
7. **Run your actual study**

---

## 📞 Support

- **Local issues**: Check TROUBLESHOOTING section above
- **Deployment questions**: See DEPLOYMENT.md
- **API questions**: See API.md
- **Data analysis**: See ANALYSIS_EXAMPLE.py
- **Architecture**: See PROJECT_SUMMARY.md

---

## 🎉 You're All Set!

This is a complete, production-ready tool. Deploy it, run studies, export data, share with your team.

**Next command**:
```bash
npm install && npm run dev
```

Then open http://localhost:5173 and start creating studies.

Good luck! 🚀
