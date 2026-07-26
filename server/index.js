import cors from 'cors';
import express from 'express';
import path from 'path';
import {fileURLToPath} from 'url';
import {v4 as uuidv4} from 'uuid';

import {db, initDb} from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database
initDb();

// Seed a default user (username: demo, password: demo)
const seedUser = () => {
  try {
    db.prepare(
          'INSERT INTO users (id, username, password, createdAt) VALUES (?, ?, ?, ?)')
        .run(uuidv4(), 'demo', 'demo', new Date().toISOString());
  } catch (e) {
    // User already exists
  }
};
seedUser();

// ============ AUTH ============
app.post('/api/auth/login', (req, res) => {
  const {username, password} = req.body;
  const user =
      db.prepare('SELECT * FROM users WHERE username = ? AND password = ?')
          .get(username, password);

  if (!user) {
    return res.status(401).json({error: 'Invalid credentials'});
  }

  res.json({userId: user.id, username: user.username});
});

app.post('/api/auth/register', (req, res) => {
  const {username, password} = req.body;
  const id = uuidv4();

  try {
    db.prepare(
          'INSERT INTO users (id, username, password, createdAt) VALUES (?, ?, ?, ?)')
        .run(id, username, password, new Date().toISOString());
    res.json({userId: id, username});
  } catch (e) {
    res.status(400).json({error: 'Username already exists'});
  }
});

// ============ STUDIES ============
app.post('/api/studies', (req, res) => {
  const {userId, name, consentText, typeformUrl} = req.body;
  const id = uuidv4();

  db.prepare(`
    INSERT INTO studies (id, userId, name, consentText, typeformUrl, createdAt)
    VALUES (?, ?, ?, ?, ?, ?)
  `)
      .run(
          id, userId, name, consentText || '', typeformUrl || '',
          new Date().toISOString());

  res.json({id, name});
});

app.get('/api/studies/:id', (req, res) => {
  const study =
      db.prepare('SELECT * FROM studies WHERE id = ?').get(req.params.id);
  if (!study) return res.status(404).json({error: 'Study not found'});

  const videos =
      db.prepare('SELECT * FROM videos WHERE studyId = ? ORDER BY addedAt')
          .all(req.params.id);
  res.json({...study, videos});
});

app.get('/api/studies', (req, res) => {
  const {userId} = req.query;
  const studies =
      db.prepare(
            'SELECT * FROM studies WHERE userId = ? ORDER BY createdAt DESC')
          .all(userId);
  res.json(studies);
});

// ============ VIDEOS ============
app.post('/api/studies/:studyId/videos', (req, res) => {
  const {studyId} = req.params;
  const {links, type} = req.body;  // links = array of YouTube URLs

  const added = [];
  for (const link of links) {
    const videoId = extractYouTubeId(link);
    if (!videoId) continue;

    const id = uuidv4();
    try {
      db.prepare(`
        INSERT INTO videos (id, studyId, youtubeVideoId, type, addedAt)
        VALUES (?, ?, ?, ?, ?)
      `).run(id, studyId, videoId, type, new Date().toISOString());
      added.push({id, videoId, type});
    } catch (e) {
      // Skip duplicates
    }
  }

  res.json({added, count: added.length});
});

app.delete('/api/videos/:videoId', (req, res) => {
  db.prepare('DELETE FROM videos WHERE id = ?').run(req.params.videoId);
  res.json({ok: true});
});

// ============ SESSIONS ============
app.post('/api/studies/:studyId/sessions', (req, res) => {
  const {studyId} = req.params;
  const id = uuidv4();
  const now = new Date().toISOString();

  db.prepare(`
    INSERT INTO sessions (id, studyId, consentGivenAt, startedAt)
    VALUES (?, ?, ?, ?)
  `).run(id, studyId, now, now);

  res.json({sessionId: id});
});

app.get('/api/sessions/:sessionId', (req, res) => {
  const session = db.prepare('SELECT * FROM sessions WHERE id = ?')
                      .get(req.params.sessionId);
  if (!session) return res.status(404).json({error: 'Session not found'});

  const events =
      db.prepare(
            'SELECT * FROM video_events WHERE sessionId = ? ORDER BY videoOrder')
          .all(req.params.sessionId);
  res.json({...session, events});
});

// ============ VIDEO EVENTS ============
app.post('/api/sessions/:sessionId/events', (req, res) => {
  const {sessionId} = req.params;
  const {
    videoId,
    videoOrder,
    dwellMs,
    watchedMs,
    maxPctWatched,
    minPctWatched,
    completionRate,
    playCount,
    pauseCount,
    replayCount,
    seekCount,
    muteToggleCount,
    fullscreenCount,
    bufferingEvents,
    interactionCount,
    timeToFirstPlay,
    engagementScore,
    avgPlaybackSpeed,
    videoDuration,
    finalPosition,
    exitReason
  } = req.body;

  const id = uuidv4();
  const now = new Date().toISOString();

  db.prepare(`
    INSERT INTO video_events (
      id, sessionId, videoId, videoOrder, enteredAt, exitedAt,
      dwellMs, watchedMs, maxPctWatched, minPctWatched, completionRate,
      playCount, pauseCount, replayCount, seekCount, muteToggleCount,
      fullscreenCount, bufferingEvents, interactionCount, timeToFirstPlay,
      engagementScore, avgPlaybackSpeed, videoDuration, finalPosition, exitReason
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)
      .run(
          id, sessionId, videoId, videoOrder, now, now, dwellMs, watchedMs,
          maxPctWatched, minPctWatched || 0, completionRate || 0, playCount,
          pauseCount, replayCount, seekCount || 0, muteToggleCount,
          fullscreenCount || 0, bufferingEvents || 0, interactionCount || 0,
          timeToFirstPlay || null, engagementScore || 0, avgPlaybackSpeed || 1,
          videoDuration || null, finalPosition || null, exitReason);

  res.json({ok: true});
});

app.post('/api/sessions/:sessionId/heartbeat', (req, res) => {
  const {sessionId} = req.params;
  db.prepare('UPDATE sessions SET endedAt = ? WHERE id = ?')
      .run(new Date().toISOString(), sessionId);
  res.json({ok: true});
});

// ============ SURVEY ============
app.post('/api/surveys', (req, res) => {
  const {sessionId, responses} = req.body;
  const id = uuidv4();

  db.prepare(`
    INSERT INTO survey_responses (id, sessionId, responses, submittedAt)
    VALUES (?, ?, ?, ?)
  `).run(id, sessionId, JSON.stringify(responses), new Date().toISOString());

  db.prepare('UPDATE sessions SET surveyCompleted = 1 WHERE id = ?')
      .run(sessionId);
  res.json({ok: true});
});

// ============ EXPORT ============
app.get('/api/studies/:studyId/export', (req, res) => {
  const {studyId} = req.params;

  const sessions =
      db.prepare('SELECT * FROM sessions WHERE studyId = ?').all(studyId);
  const result = [];

  for (const session of sessions) {
    const events = db.prepare('SELECT * FROM video_events WHERE sessionId = ?')
                       .all(session.id);
    const survey =
        db.prepare('SELECT * FROM survey_responses WHERE sessionId = ?')
            .get(session.id);

    result.push({
      session,
      events,
      survey: survey ? JSON.parse(survey.responses) : null
    });
  }

  res.json(result);
});

// ============ HELPER ============
function extractYouTubeId(url) {
  const patterns = [
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})/, /^([a-zA-Z0-9_-]{11})$/
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

// For production: serve React build as SPA
if (process.env.NODE_ENV === 'production') {
  const distPath = path.join(__dirname, '..', 'client', 'dist');
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✓ Server running on http://localhost:${PORT}`);
});
