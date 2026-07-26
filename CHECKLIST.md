# ReelPulse Deployment & Feature Checklist

## Pre-Launch

- [ ] **Database**: `reelpulse.db` created and schema initialized on first run
- [ ] **Default user**: `demo` / `demo` credentials seeded automatically
- [ ] **CORS**: Enabled for local dev (restrict in production)
- [ ] **Port**: 3000 (backend), 5173 (frontend dev)

## Local Testing

- [ ] `npm install` completes without major errors
- [ ] `npm run dev` starts backend and frontend
- [ ] Login with demo/demo works
- [ ] Create study page loads
- [ ] Can paste YouTube Shorts links
- [ ] Participant link works
- [ ] Consent screen renders
- [ ] Video player loads YouTube video
- [ ] Swipe/skip gestures work
- [ ] Data exports as JSON

## Features Implemented

### Researcher Dashboard ✅
- [ ] View all studies
- [ ] Create new study
- [ ] Edit study name/consent/Typeform URL
- [ ] Bulk add YouTube Shorts URLs
- [ ] Auto-tag ads (URLs with "ad" text)
- [ ] View video list per study
- [ ] Delete videos
- [ ] Copy participant link
- [ ] Export session data as JSON

### Participant Flow ✅
- [ ] Consent screen with custom/default text
- [ ] Checkbox to accept consent
- [ ] Randomized video order (shuffled client-side)
- [ ] Full-screen YouTube player
- [ ] Swipe up or click button to skip
- [ ] Pause/play tracking
- [ ] Mute toggle tracking
- [ ] Exit reason capture (completed/skipped)
- [ ] Redirect to survey after videos
- [ ] Thank you page

### Behavioral Tracking ✅
- [ ] Dwell time (entry → exit)
- [ ] Watch time (play seconds)
- [ ] Max % watched
- [ ] Play count
- [ ] Pause count
- [ ] Replay count
- [ ] Mute toggle count
- [ ] Exit reason
- [ ] Per-video event logging
- [ ] Heartbeat every 15s
- [ ] Session persists if tab closes

### Survey Integration ✅
- [ ] Optional Typeform URL per study
- [ ] Redirect with sessionId as query param
- [ ] Hidden field name configurable
- [ ] Webhook endpoint ready (not auto-connected)
- [ ] Survey responses stored (if manual submit)

### Data Export ✅
- [ ] Export as JSON
- [ ] Includes sessions + events + survey
- [ ] Download button in UI
- [ ] Python analysis script included

### Authentication ✅
- [ ] Login page (username/password)
- [ ] Register page (new account)
- [ ] Session stored in localStorage
- [ ] Logout button
- [ ] Redirect to login if not authenticated

### Database ✅
- [ ] SQLite auto-init
- [ ] Users table
- [ ] Studies table
- [ ] Videos table
- [ ] Sessions table
- [ ] VideoEvents table
- [ ] SurveyResponses table
- [ ] Indexes on foreign keys
- [ ] No migrations needed

### Styling ✅
- [ ] Mobile-responsive (vertical feed fills viewport)
- [ ] Dark theme for participant view
- [ ] Light theme for researcher dashboard
- [ ] Login page branded gradient
- [ ] Progress bar at top during video feed
- [ ] Badge styles for ad/organic
- [ ] Form validation visual feedback

## Deployment Targets

### Render ✅
- [ ] Can push to GitHub
- [ ] `npm install && cd client && npm run build && cd ..`
- [ ] `npm start` as start command
- [ ] Port 3000
- [ ] Persistent disk for SQLite

### Railway ✅
- [ ] Auto-detects Node.js
- [ ] `npm start` command
- [ ] Persistent volume for reelpulse.db

### Fly.io ✅
- [ ] Dockerfile created (if needed)
- [ ] Persistent volume mounts
- [ ] Environment variables

### VPS ✅
- [ ] `npm install` on server
- [ ] `npm run build` for React
- [ ] PM2 or systemd for persistence
- [ ] Nginx reverse proxy
- [ ] SSL/Let's Encrypt setup

### Docker ✅
- [ ] Dockerfile template in DEPLOYMENT.md
- [ ] Docker Compose example (optional)

## Production Readiness

- [ ] Change demo password or disable it
- [ ] Use HTTPS (required for Typeform)
- [ ] Restrict CORS to your domain
- [ ] Set `NODE_ENV=production`
- [ ] Backup strategy for `reelpulse.db`
- [ ] Monitor disk space (SQLite file grows)
- [ ] Logs checked (if deployed)
- [ ] Error handling tested

## Optional Enhancements (Post-v1)

- [ ] Dashboard with charts (Recharts/Chart.js)
- [ ] Ad vs. organic retention comparison
- [ ] Drop-off analysis
- [ ] Per-video analytics
- [ ] User satisfaction correlations
- [ ] Bulk video management (import/export)
- [ ] Custom consent editor (WYSIWYG)
- [ ] Multi-researcher support
- [ ] PostgreSQL migration path
- [ ] Real-time session count
- [ ] Participant feedback modal
- [ ] Email results export
- [ ] Study archiving/deletion

## Known Limitations (By Design)

- SQLite for simplicity (scales to ~100k records)
- No biometric data (behavioral only)
- No video hosting (YouTube only)
- Single-tenant (one researcher per instance)
- Web-only (no native app)
- No real-time dashboard (export data instead)
- No advanced survey logic (use Typeform for that)

## Troubleshooting Checklist

| Issue | Solution |
|-------|----------|
| `npm install` fails | Check Node 18+, delete node_modules, try again |
| Port 3000 in use | `lsof -i :3000` then kill, or set PORT=8000 |
| Video not loading | Check URL is public Shorts (test embed manually) |
| Database locked | Restart server, delete reelpulse.db if stuck |
| CORS error | Check backend CORS config, frontend API proxy |
| Typeform not redirecting | Verify HTTPS, check hidden field name matches |
| Data not exporting | Wait 15s for heartbeat, check session completed |
| Styling looks off | Clear browser cache, hard refresh (Ctrl+Shift+R) |

## Sign-Off

- [ ] All features working locally
- [ ] Documentation complete
- [ ] Code reviewed
- [ ] Ready to deploy
- [ ] First participant link tested
- [ ] Data export verified
- [ ] Analysis script works
- [ ] Team trained on usage

---

**Next**: Deploy to Render / Railway / VPS and run your first study!
