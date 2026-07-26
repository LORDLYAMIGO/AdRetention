import Database from 'better-sqlite3';
import path from 'path';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, '..', 'reelpulse.db');

export const db = new Database(dbPath);
db.pragma('journal_mode = WAL');

// Initialize schema
export function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      createdAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS studies (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      name TEXT NOT NULL,
      consentText TEXT,
      typeformUrl TEXT,
      createdAt TEXT NOT NULL,
      FOREIGN KEY (userId) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS videos (
      id TEXT PRIMARY KEY,
      studyId TEXT NOT NULL,
      youtubeVideoId TEXT NOT NULL,
      type TEXT NOT NULL,
      label TEXT,
      title TEXT,
      duration INTEGER,
      embeddable BOOLEAN DEFAULT 1,
      addedAt TEXT NOT NULL,
      FOREIGN KEY (studyId) REFERENCES studies(id)
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      studyId TEXT NOT NULL,
      consentGivenAt TEXT NOT NULL,
      startedAt TEXT NOT NULL,
      endedAt TEXT,
      completed BOOLEAN DEFAULT 0,
      surveyCompleted BOOLEAN DEFAULT 0,
      FOREIGN KEY (studyId) REFERENCES studies(id)
    );

    CREATE TABLE IF NOT EXISTS video_events (
      id TEXT PRIMARY KEY,
      sessionId TEXT NOT NULL,
      videoId TEXT NOT NULL,
      videoOrder INTEGER,
      enteredAt TEXT NOT NULL,
      exitedAt TEXT,
      dwellMs INTEGER DEFAULT 0,
      watchedMs INTEGER DEFAULT 0,
      maxPctWatched REAL DEFAULT 0,
      minPctWatched REAL DEFAULT 0,
      completionRate REAL DEFAULT 0,
      playCount INTEGER DEFAULT 0,
      pauseCount INTEGER DEFAULT 0,
      replayCount INTEGER DEFAULT 0,
      seekCount INTEGER DEFAULT 0,
      muteToggleCount INTEGER DEFAULT 0,
      fullscreenCount INTEGER DEFAULT 0,
      bufferingEvents INTEGER DEFAULT 0,
      interactionCount INTEGER DEFAULT 0,
      timeToFirstPlay INTEGER,
      engagementScore REAL DEFAULT 0,
      avgPlaybackSpeed REAL DEFAULT 1,
      videoDuration REAL,
      finalPosition REAL,
      exitReason TEXT,
      FOREIGN KEY (sessionId) REFERENCES sessions(id),
      FOREIGN KEY (videoId) REFERENCES videos(id)
    );

    CREATE TABLE IF NOT EXISTS survey_responses (
      id TEXT PRIMARY KEY,
      sessionId TEXT NOT NULL,
      responses TEXT,
      submittedAt TEXT NOT NULL,
      FOREIGN KEY (sessionId) REFERENCES sessions(id)
    );

    CREATE INDEX IF NOT EXISTS idx_studies_userId ON studies(userId);
    CREATE INDEX IF NOT EXISTS idx_videos_studyId ON videos(studyId);
    CREATE INDEX IF NOT EXISTS idx_sessions_studyId ON sessions(studyId);
    CREATE INDEX IF NOT EXISTS idx_video_events_sessionId ON video_events(sessionId);
    CREATE INDEX IF NOT EXISTS idx_survey_responses_sessionId ON survey_responses(sessionId);
  `);

  // Run migration for existing databases
  migrateDb();
}

// Migration function to add new columns to existing tables
function migrateDb() {
  try {
    const tableInfo = db.prepare('PRAGMA table_info(video_events)').all();
    const columnNames = tableInfo.map(col => col.name);

    const newColumns = [
      {name: 'minPctWatched', type: 'REAL DEFAULT 0'},
      {name: 'completionRate', type: 'REAL DEFAULT 0'},
      {name: 'seekCount', type: 'INTEGER DEFAULT 0'},
      {name: 'fullscreenCount', type: 'INTEGER DEFAULT 0'},
      {name: 'bufferingEvents', type: 'INTEGER DEFAULT 0'},
      {name: 'interactionCount', type: 'INTEGER DEFAULT 0'},
      {name: 'timeToFirstPlay', type: 'INTEGER'},
      {name: 'engagementScore', type: 'REAL DEFAULT 0'},
      {name: 'avgPlaybackSpeed', type: 'REAL DEFAULT 1'},
      {name: 'videoDuration', type: 'REAL'},
      {name: 'finalPosition', type: 'REAL'}
    ];

    let columnsAdded = 0;

    for (const column of newColumns) {
      if (!columnNames.includes(column.name)) {
        console.log(`  Adding column: ${column.name}`);
        db.exec(`ALTER TABLE video_events ADD COLUMN ${column.name} ${
            column.type}`);
        columnsAdded++;
      }
    }

    if (columnsAdded > 0) {
      console.log(
          `✓ Database migration complete. Added ${columnsAdded} new columns.`);
    }
  } catch (error) {
    console.error('Migration warning:', error.message);
  }
}

export default db;
