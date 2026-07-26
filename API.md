# ReelPulse API Reference

Base URL: `http://localhost:3000` (or your deployed domain)

## Authentication

All endpoints except auth and participant feed require a valid `userId`. Pass as query param or request body.

### POST /api/auth/login
Login user.

**Request:**
```json
{
  "username": "demo",
  "password": "demo"
}
```

**Response:**
```json
{
  "userId": "uuid",
  "username": "demo"
}
```

### POST /api/auth/register
Register new researcher account.

**Request:**
```json
{
  "username": "newuser",
  "password": "securepass"
}
```

**Response:**
```json
{
  "userId": "uuid",
  "username": "newuser"
}
```

---

## Studies

### POST /api/studies
Create a new study.

**Request:**
```json
{
  "userId": "uuid",
  "name": "Ad Attention Test - July 2026",
  "consentText": "You will watch videos...",
  "typeformUrl": "https://form.typeform.com/to/..."
}
```

**Response:**
```json
{
  "id": "uuid",
  "name": "Ad Attention Test - July 2026"
}
```

### GET /api/studies
List all studies for a researcher.

**Query:**
- `userId` (required): The researcher's user ID

**Response:**
```json
[
  {
    "id": "uuid",
    "userId": "uuid",
    "name": "Study Name",
    "consentText": "...",
    "typeformUrl": "...",
    "createdAt": "2026-07-25T12:00:00.000Z"
  }
]
```

### GET /api/studies/:id
Fetch a study and all its videos.

**Response:**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "name": "Study Name",
  "consentText": "...",
  "typeformUrl": "...",
  "createdAt": "2026-07-25T12:00:00.000Z",
  "videos": [
    {
      "id": "uuid",
      "studyId": "uuid",
      "youtubeVideoId": "dQw4w9WgXcQ",
      "type": "ad",
      "label": null,
      "embeddable": true,
      "duration": null,
      "addedAt": "2026-07-25T12:00:00.000Z"
    }
  ]
}
```

---

## Videos

### POST /api/studies/:studyId/videos
Bulk add YouTube Shorts videos to a study.

**Request:**
```json
{
  "links": [
    "https://youtube.com/shorts/dQw4w9WgXcQ",
    "https://youtu.be/jNQXAC9IVRw",
    "dQw4w9WgXcQ"
  ],
  "type": "organic"
}
```

**Response:**
```json
{
  "added": [
    {
      "id": "uuid",
      "videoId": "dQw4w9WgXcQ",
      "type": "organic"
    }
  ],
  "count": 1
}
```

**Notes:**
- Accepts full URLs or video IDs directly
- Duplicates are silently skipped
- Supported formats:
  - `https://youtube.com/shorts/VIDEO_ID`
  - `https://youtu.be/VIDEO_ID`
  - `https://youtube.com/watch?v=VIDEO_ID`
  - `VIDEO_ID` (bare 11-char ID)

### DELETE /api/videos/:videoId
Remove a video from a study.

**Response:**
```json
{
  "ok": true
}
```

---

## Sessions (Participant View)

### POST /api/studies/:studyId/sessions
Start a new participant session (consent recorded).

**Response:**
```json
{
  "sessionId": "uuid"
}
```

**Notes:**
- Call this after participant accepts consent
- Returns unique session ID for tracking
- Session is persisted even if participant closes tab

### GET /api/sessions/:sessionId
Fetch a session and all its video events.

**Response:**
```json
{
  "id": "uuid",
  "studyId": "uuid",
  "consentGivenAt": "2026-07-25T12:00:00.000Z",
  "startedAt": "2026-07-25T12:00:00.000Z",
  "endedAt": "2026-07-25T12:02:00.000Z",
  "completed": false,
  "surveyCompleted": false,
  "events": [
    {
      "id": "uuid",
      "sessionId": "uuid",
      "videoId": "uuid",
      "videoOrder": 0,
      "enteredAt": "2026-07-25T12:00:00.000Z",
      "exitedAt": "2026-07-25T12:00:30.000Z",
      "dwellMs": 30000,
      "watchedMs": 28000,
      "maxPctWatched": 95,
      "playCount": 1,
      "pauseCount": 0,
      "replayCount": 0,
      "muteToggleCount": 1,
      "exitReason": "completed"
    }
  ]
}
```

---

## Video Events (Participant Tracking)

### POST /api/sessions/:sessionId/events
Log a video completion/skip event (called when participant exits video).

**Request:**
```json
{
  "videoId": "uuid",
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
```

**Response:**
```json
{
  "ok": true
}
```

**Field Definitions:**
- `dwellMs`: Total time on video (entry → exit), milliseconds
- `watchedMs`: Actual active play time, milliseconds
- `maxPctWatched`: Highest % of video duration reached (0–100)
- `playCount`: How many times user hit play
- `pauseCount`: How many times user hit pause
- `replayCount`: How many times user replayed (looped back to 0%)
- `muteToggleCount`: How many times user toggled mute
- `exitReason`: One of:
  - `"completed"`: Video finished naturally
  - `"skipped"`: User swiped up or clicked skip
  - `"abandoned-tab-close"`: Session ended without explicit action

### POST /api/sessions/:sessionId/heartbeat
Keep-alive ping (call every 15 seconds while participant is active).

**Response:**
```json
{
  "ok": true
}
```

**Notes:**
- Updates `endedAt` timestamp
- Helps track partial sessions if tab closes
- Frontend sends automatically every 15 seconds

---

## Survey Integration

### POST /api/surveys
Log survey responses (called by Typeform webhook or client after survey).

**Request:**
```json
{
  "sessionId": "uuid",
  "responses": {
    "question_1": "answer_1",
    "question_2": "answer_2"
  }
}
```

**Response:**
```json
{
  "ok": true
}
```

**Notes:**
- Marks session as `surveyCompleted = true`
- `responses` can be any JSON object
- Useful for manual Typeform webhook integration

---

## Data Export

### GET /api/studies/:studyId/export
Export all sessions, events, and survey responses for a study.

**Response:**
```json
[
  {
    "session": {
      "id": "uuid",
      "studyId": "uuid",
      "consentGivenAt": "2026-07-25T12:00:00.000Z",
      "startedAt": "2026-07-25T12:00:00.000Z",
      "endedAt": "2026-07-25T12:02:00.000Z",
      "completed": false,
      "surveyCompleted": false
    },
    "events": [
      {
        "id": "uuid",
        "sessionId": "uuid",
        "videoId": "uuid",
        "videoOrder": 0,
        "enteredAt": "2026-07-25T12:00:00.000Z",
        "exitedAt": "2026-07-25T12:00:30.000Z",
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
]
```

---

## Frontend Routes

### `/` 
Redirects to `/login` or `/admin` based on auth.

### `/login`
Login page.

### `/admin`
Researcher dashboard (studies list, create new).

### `/study/:studyId`
Participant consent + video feed view.

### `/survey-done/:sessionId`
Thank you page, redirects to Typeform if configured.

---

## Error Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 400 | Bad request (invalid data, duplicate username, etc.) |
| 401 | Unauthorized (invalid login) |
| 404 | Not found (study, session, etc.) |
| 500 | Server error |

**Error Response Format:**
```json
{
  "error": "Descriptive error message"
}
```

---

## Rate Limiting

None in v1 (SQLite doesn't scale to millions of requests anyway). For production at scale, add Redis-based rate limiting.

---

## CORS

Development: `cors()` allows all origins.
Production: Restrict to your domain if deploying across multiple hosts.

Edit `server/index.js`:
```javascript
app.use(cors({
  origin: 'https://yourdomain.com'
}));
```

---

## Data Retention & Privacy

- No PII collected by default (sessionId is random UUID)
- Researcher can optionally ask for PII in Typeform
- Participants can request deletion (researcher deletes study)
- Researchers export and manage data themselves

---

## Example: Full Workflow

### 1. Researcher creates study
```bash
curl -X POST http://localhost:3000/api/studies \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "abc123",
    "name": "My Study",
    "typeformUrl": "https://form.typeform.com/to/xyz"
  }'
# Returns: {"id": "study-uuid", "name": "My Study"}
```

### 2. Researcher adds videos
```bash
curl -X POST http://localhost:3000/api/studies/study-uuid/videos \
  -H "Content-Type: application/json" \
  -d '{
    "links": ["https://youtube.com/shorts/abc123", "https://youtube.com/shorts/def456 ad"],
    "type": "organic"
  }'
```

### 3. Participant starts session
```bash
curl -X POST http://localhost:3000/api/studies/study-uuid/sessions
# Returns: {"sessionId": "session-uuid"}
```

### 4. Participant watches video, exits
```bash
curl -X POST http://localhost:3000/api/sessions/session-uuid/events \
  -H "Content-Type: application/json" \
  -d '{
    "videoId": "video-uuid",
    "videoOrder": 0,
    "dwellMs": 30000,
    "watchedMs": 28000,
    "maxPctWatched": 95,
    "playCount": 1,
    "pauseCount": 0,
    "replayCount": 0,
    "muteToggleCount": 1,
    "exitReason": "completed"
  }'
```

### 5. Participant completes survey
```bash
curl -X POST http://localhost:3000/api/surveys \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": "session-uuid",
    "responses": {"q1": "Very Interested"}
  }'
```

### 6. Researcher exports data
```bash
curl http://localhost:3000/api/studies/study-uuid/export > data.json
```

Done! Now analyze in R, Python, Excel, etc.
