# ReelPulse – Complete File Manifest

## 📋 Project Structure

### 📌 Documentation (Read These First)

| File | Purpose |
|------|---------|
| **START_HERE.md** | Quick 2-minute introduction and first steps |
| **README.md** | Full feature overview, architecture, and usage |
| **QUICKSTART.md** | Detailed setup instructions |
| **DEPLOYMENT.md** | Hosting options (Render, Railway, VPS, Docker) |
| **API.md** | Complete API reference for developers |
| **PROJECT_SUMMARY.md** | Architecture, tech stack, and design decisions |
| **CHECKLIST.md** | Pre-launch testing and deployment checklist |
| **QUICK_REFERENCE.txt** | One-page quick reference card |
| **MANIFEST.md** | This file (complete file listing) |

### 🔧 Backend (Node.js + Express + SQLite)

| File | Purpose |
|------|---------|
| **package.json** | Root workspace package.json (dependencies) |
| **server/index.js** | Main API server with all endpoints |
| **server/db.js** | SQLite database schema and initialization |

### 🎨 Frontend (React 18 + Vite)

| File | Purpose |
|------|---------|
| **client/package.json** | Client-side dependencies and build scripts |
| **client/vite.config.js** | Vite bundler configuration |
| **client/index.html** | HTML entry point |

#### Pages
| File | Purpose |
|------|---------|
| **client/src/pages/Login.jsx** | Login page with demo credentials |
| **client/src/pages/Login.css** | Login styling |
| **client/src/pages/ResearcherDashboard.jsx** | Main dashboard (study list, create) |
| **client/src/pages/ResearcherDashboard.css** | Dashboard styling |
| **client/src/pages/ParticipantFeed.jsx** | Participant feed view (videos + tracking) |
| **client/src/pages/ParticipantFeed.css** | Feed styling |
| **client/src/pages/SurveyRedirect.jsx** | Survey redirect page (thank you + Typeform) |
| **client/src/pages/SurveyRedirect.css** | Survey page styling |

#### Components
| File | Purpose |
|------|---------|
| **client/src/components/ConsentScreen.jsx** | Consent gate component |
| **client/src/components/ConsentScreen.css** | Consent styling |
| **client/src/components/VideoPlayer.jsx** | YouTube IFrame player with tracking |
| **client/src/components/VideoPlayer.css** | Player styling and gestures |
| **client/src/components/StudyList.jsx** | Study list for researchers |
| **client/src/components/StudyList.css** | Study list styling |
| **client/src/components/CreateStudy.jsx** | Study creation form |
| **client/src/components/CreateStudy.css** | Form styling |

#### Core Files
| File | Purpose |
|------|---------|
| **client/src/App.jsx** | React root component (routing) |
| **client/src/App.css** | Global design system (colors, variables, spacing) |
| **client/src/main.jsx** | React entry point (ReactDOM.render) |

### 📊 Analysis & Utilities

| File | Purpose |
|------|---------|
| **ANALYSIS_EXAMPLE.py** | Python script for data analysis (retention curves, stats) |

### ⚙️ Configuration

| File | Purpose |
|------|---------|
| **.gitignore** | Git ignore patterns (node_modules, *.db, dist, etc.) |

---

## 🗂️ Directory Tree

```
reelpulse/
├── documentation/
│   ├── START_HERE.md           ← Start here!
│   ├── README.md               ← Full overview
│   ├── QUICKSTART.md           ← Setup guide
│   ├── DEPLOYMENT.md           ← Hosting guide
│   ├── API.md                  ← API reference
│   ├── PROJECT_SUMMARY.md      ← Architecture
│   ├── CHECKLIST.md            ← Testing checklist
│   ├── QUICK_REFERENCE.txt     ← One-page ref
│   └── MANIFEST.md             ← This file
│
├── backend/
│   └── server/
│       ├── index.js            ← All API endpoints
│       └── db.js               ← SQLite schema
│
├── frontend/
│   └── client/
│       ├── src/
│       │   ├── pages/
│       │   │   ├── Login.jsx (.css)
│       │   │   ├── ResearcherDashboard.jsx (.css)
│       │   │   ├── ParticipantFeed.jsx (.css)
│       │   │   └── SurveyRedirect.jsx (.css)
│       │   │
│       │   ├── components/
│       │   │   ├── ConsentScreen.jsx (.css)
│       │   │   ├── VideoPlayer.jsx (.css)
│       │   │   ├── StudyList.jsx (.css)
│       │   │   └── CreateStudy.jsx (.css)
│       │   │
│       │   ├── App.jsx
│       │   ├── App.css
│       │   └── main.jsx
│       │
│       ├── index.html
│       ├── vite.config.js
│       └── package.json
│
├── root/
│   ├── package.json
│   ├── .gitignore
│   └── ANALYSIS_EXAMPLE.py
│
└── auto-generated/
    ├── node_modules/           (dependencies)
    ├── client/node_modules/    (client deps)
    ├── reelpulse.db            (SQLite, created on first run)
    └── client/dist/            (React build output)
```

---

## 📈 Statistics

| Metric | Count |
|--------|-------|
| Documentation files | 9 |
| Backend files | 2 |
| Frontend files | 20+ |
| CSS files (styled components) | 10+ |
| React components | 8 |
| API endpoints | 11 |
| Database tables | 6 |
| Total lines of code | ~3,500 |

---

## 🚀 Quick Links

### 📖 Getting Started
1. **START_HERE.md** ← You should read this first
2. **QUICKSTART.md** ← Then this for detailed setup

### 🎯 Running the App
```bash
npm install          # Install dependencies
npm run dev          # Start dev server
npm run build        # Build React
npm start            # Production server
```

### 🌐 Deployment
See **DEPLOYMENT.md** for:
- Render (easiest)
- Railway
- Fly.io
- VPS
- Docker

### 📊 API Development
See **API.md** for:
- All 11 endpoints
- Request/response format
- Example workflows

### 🔍 Data Analysis
See **ANALYSIS_EXAMPLE.py** for:
- Loading JSON data
- Calculating retention
- Generating plots
- Exporting to CSV

---

## 🔑 Key Features by File

### Authentication
- `Login.jsx` – Login page
- `server/index.js` – POST /api/auth/login, POST /api/auth/register

### Study Management
- `ResearcherDashboard.jsx` – List & manage studies
- `CreateStudy.jsx` – Create new study
- `StudyList.jsx` – Display studies
- `server/index.js` – Study CRUD endpoints

### Video Management
- `CreateStudy.jsx` – Bulk paste URLs
- `StudyList.jsx` – List videos per study
- `server/index.js` – POST /api/studies/:id/videos

### Participant Flow
- `ConsentScreen.jsx` – Consent gate
- `ParticipantFeed.jsx` – Main feed coordinator
- `VideoPlayer.jsx` – YouTube player + tracking
- `SurveyRedirect.jsx` – Post-study survey redirect

### Behavioral Tracking
- `VideoPlayer.jsx` – Captures events
- `ParticipantFeed.jsx` – Sends events to backend
- `server/index.js` – POST /api/sessions/:id/events

### Survey Integration
- `SurveyRedirect.jsx` – Redirect to Typeform
- `server/index.js` – POST /api/surveys (webhook handler)

### Data Export
- `StudyList.jsx` – Export button
- `server/index.js` – GET /api/studies/:id/export

### Database
- `server/db.js` – Schema for all tables
- SQLite file: `reelpulse.db`

---

## 📦 Dependencies

### Backend (`package.json`)
- `express` – API framework
- `cors` – Cross-origin requests
- `better-sqlite3` – SQLite bindings
- `uuid` – Session/event IDs

### Frontend (`client/package.json`)
- `react` – UI library
- `react-dom` – React rendering
- `react-router-dom` – Routing
- `axios` – HTTP client

### Dev Dependencies
- `vite` – Frontend bundler
- `@vitejs/plugin-react` – Vite React plugin
- `concurrently` – Run multiple servers

---

## 🏗️ Architecture at a Glance

```
User Browser (React)
       ↓ (HTTP/REST)
Express API (Node.js)
       ↓
SQLite Database
       ↓ (file-based)
reelpulse.db
```

---

## 🎯 What Each File Does

### Researcher Dashboard (`ResearcherDashboard.jsx`)
- Loads studies for logged-in researcher
- Shows study list
- Routes to create study
- Fetches studies from `/api/studies?userId=...`

### Create Study Form (`CreateStudy.jsx`)
- Form to name study
- Text area for bulk pasting YouTube URLs
- Auto-tags "ad" if URL contains "ad"
- Calls `POST /api/studies` + `POST /api/studies/:id/videos`

### Study List (`StudyList.jsx`)
- Shows all studies with metadata
- Expandable details (videos, participant link)
- Export button (downloads JSON)
- Share link copy

### Consent Screen (`ConsentScreen.jsx`)
- Displays study-specific or default consent text
- Accept button records consent
- Calls `POST /api/studies/:studyId/sessions`

### Video Player (`VideoPlayer.jsx`)
- Embeds YouTube IFrame Player API
- Tracks play/pause/replay/mute events
- Captures watch time, % watched
- Swipe gesture to skip
- On exit, posts event to `/api/sessions/:id/events`

### Participant Feed (`ParticipantFeed.jsx`)
- Orchestrates consent → feed → survey redirect
- Shuffles videos
- Renders one video at a time
- Handles swipe/skip to advance
- Heartbeat every 15s to keep session alive

### Survey Redirect (`SurveyRedirect.jsx`)
- Receives Typeform URL via query param
- Appends `?session_id={sessionId}`
- Auto-redirects to Typeform
- After Typeform, user returns to thank you page

### Database (`server/db.js`)
- Initializes 6 tables on first run
- Indexes on foreign keys
- No migrations needed

### API Server (`server/index.js`)
- 11 REST endpoints
- CORS enabled (restrict in production)
- Seed demo user on startup
- SQLite queries for all data operations

---

## 🔄 Data Flow Example

**Researcher creates study:**
```
1. ResearcherDashboard → CreateStudy form
2. Form submit → POST /api/studies
3. Parse URLs → POST /api/studies/:id/videos
4. DB: insert into studies + videos
5. Redirect to study list
```

**Participant watches video:**
```
1. Participant opens study link
2. ConsentScreen → POST /api/studies/:id/sessions
3. DB: insert into sessions (records consent)
4. Load study, randomize videos
5. VideoPlayer → user watches → exits
6. Capture metrics → POST /api/sessions/:id/events
7. DB: insert into video_events
8. Next video or redirect to survey
```

**Researcher exports data:**
```
1. StudyList → click "Export Data"
2. GET /api/studies/:id/export
3. Query: select sessions + events + surveys
4. Return JSON
5. Browser downloads file
```

---

## ✅ Pre-Deployment Checklist

- [ ] Read START_HERE.md
- [ ] Run locally: `npm install && npm run dev`
- [ ] Test login (demo/demo)
- [ ] Create test study
- [ ] Test participant flow
- [ ] Export data
- [ ] Build React: `npm run build`
- [ ] Review DEPLOYMENT.md
- [ ] Choose hosting (Render recommended)
- [ ] Deploy
- [ ] Test live link
- [ ] Share with team

---

## 📞 Support & Resources

- **Getting started**: START_HERE.md
- **Setup help**: QUICKSTART.md
- **Deployment**: DEPLOYMENT.md
- **API reference**: API.md
- **Architecture**: PROJECT_SUMMARY.md
- **Data analysis**: ANALYSIS_EXAMPLE.py
- **Troubleshooting**: CHECKLIST.md + README.md

---

## 🎉 You're All Set!

Everything you need is here. Start with **START_HERE.md** and follow along.

Next command:
```bash
npm install && npm run dev
```

Good luck! 🚀
