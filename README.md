# ReelPulse – Attention Retention Study Platform

A lightweight web app for running attention retention studies using YouTube Shorts. Participants watch a randomized feed of organic + ad content, and their viewing behavior is tracked. No video hosting, no complex auth, just data.

## Features

- **Researcher dashboard**: Create studies, bulk-paste YouTube Shorts links, tag as ad/organic
- **Participant feed**: Vertical, swipeable video feed with full YouTube player
- **Behavioral tracking**: Dwell time, watch %, pauses, replays, mute toggles, skip events
- **Survey integration**: Redirect to Typeform at the end with sessionId attached
- **Data export**: Download full session + event data as JSON
- **SQLite backend**: No database setup needed, file-based storage

## Tech Stack

- **Frontend**: React 18 + Vite
- **Backend**: Node.js + Express
- **Database**: SQLite (better-sqlite3)
- **YouTube**: Official IFrame Player API (embed-compliant)

## Quick Start

### Prerequisites
- Node.js 18+

### Installation

```bash
npm install
```

This installs both server and client dependencies.

### Development

```bash
npm run dev
```

Runs:
- Backend on `http://localhost:3000`
- Frontend on `http://localhost:5173`

Default credentials: `demo` / `demo`

### Production Build

```bash
npm run build
cd client && npm run build
```

### Start Production Server

```bash
npm start
```

Serves on port 3000.

## Usage

### 1. Create a Study (Researcher)

1. Login: `demo` / `demo`
2. Click **+ New Study**
3. Fill in:
   - Study name
   - Optional custom consent text
   - Typeform URL (optional, for survey)
   - **Video links** (paste YouTube Shorts URLs, one per line)
     - Add "ad" in the line to tag as ad: `https://youtube.com/shorts/VIDEO_ID ad`
     - Otherwise tagged as organic
4. Click **Create Study**

### 2. Share Participant Link

1. Click the study to expand details
2. Copy the participant link
3. Send to participants

### 3. Participant Views Videos

1. Opens link → **Consent screen**
2. Accepts → **Video feed** (randomized)
3. Swipe up or click "Skip" to advance
4. After all videos → **Typeform redirect** (if configured)
5. After survey → **Done page**

### 4. Export Data

1. Click the study to expand
2. Click **⬇️ Export Data**
3. Gets JSON file with all sessions, events, and survey responses

## Data Structure

### Session
```json
{
  "id": "uuid",
  "studyId": "uuid",
  "consentGivenAt": "ISO8601",
  "startedAt": "ISO8601",
  "endedAt": "ISO8601",
  "completed": boolean,
  "surveyCompleted": boolean
}
```

### VideoEvent
```json
{
  "id": "uuid",
  "sessionId": "uuid",
  "videoId": "uuid",
  "videoOrder": number,
  "enteredAt": "ISO8601",
  "exitedAt": "ISO8601",
  "dwellMs": number,
  "watchedMs": number,
  "maxPctWatched": number,
  "playCount": number,
  "pauseCount": number,
  "replayCount": number,
  "muteToggleCount": number,
  "exitReason": "completed|skipped|abandoned-tab-close"
}
```

## API Endpoints

### Auth
- `POST /api/auth/login` — Login (username, password)
- `POST /api/auth/register` — Register new user

### Studies
- `POST /api/studies` — Create study
- `GET /api/studies` — List studies (requires `userId` query)
- `GET /api/studies/:id` — Get study + videos
- `POST /api/studies/:id/videos` — Bulk add videos

### Sessions
- `POST /api/studies/:studyId/sessions` — Create session (consent recorded)
- `GET /api/sessions/:sessionId` — Get session + events
- `POST /api/sessions/:sessionId/events` — Log video exit event
- `POST /api/sessions/:sessionId/heartbeat` — Keep-alive ping (15s interval)

### Export
- `GET /api/studies/:studyId/export` — Export all sessions + events + survey responses as JSON

## Configuration

### YouTube
- Uses official YouTube IFrame Player API
- No API key required for embedded playback
- Age-restricted or embed-disabled videos may fail to load

### Typeform Integration
- Append `?session_id={sessionId}` to Typeform URL on redirect
- Map it to a hidden field in Typeform form settings
- Typeform webhook (if configured) can POST responses to backend for join

### Database
- SQLite file: `reelpulse.db` in project root
- Automatically initialized on first run
- Backs up by copying the file

## Deployment

### On Render / Railway / Fly.io

1. Push to GitHub
2. Connect repo
3. Set start command: `npm start`
4. Environment: Node.js
5. SQLite file (`reelpulse.db`) persists in app storage

### On VPS

1. Install Node.js 18+
2. Clone repo, `npm install`
3. `npm run build` (React)
4. `npm start` (runs Express on 3000)
5. Use nginx/reverse-proxy to expose port 80/443

## Troubleshooting

### YouTube videos not loading
- Check URL is public and embeddable (test on `youtube.com/embed/VIDEO_ID`)
- Some age-restricted videos won't embed

### Survey not redirecting
- Verify Typeform URL is correct
- Check Typeform hidden field name matches `session_id`

### Export is empty
- Wait a few moments for heartbeat to finalize sessions
- Check participant browser didn't close before completion

## License

MIT

## Questions / Feedback

Use for research, education, or personal projects. No warranty. Export your data freely.
