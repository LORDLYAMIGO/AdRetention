# ReelPulse Quick Start

Get up and running in 2 minutes.

## Installation

```bash
npm install
```

This installs both backend and frontend dependencies.

## Run Development Server

```bash
npm run dev
```

Opens:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000

## Login

- **Username**: `demo`
- **Password**: `demo`

## Create Your First Study

1. Click **+ New Study**
2. Give it a name: `Test Study`
3. Paste YouTube Shorts links (one per line):
   ```
   https://youtube.com/shorts/dQw4w9WgXcQ
   https://youtube.com/shorts/jNQXAC9IVRw ad
   ```
   (Lines with "ad" are tagged as ads, others as organic)
4. Leave Typeform URL blank for now
5. Click **Create Study**

## Share the Study

1. Click the study to expand it
2. Copy the **Participant Link**
3. Open it in a new tab/incognito window to test

## Test Participant Flow

1. Accept consent
2. Watch videos (swipe up or click "Skip" to advance)
3. After all videos, you'll see "Thank you" (Typeform would redirect here if configured)

## View Data

1. Go back to the study
2. Click **⬇️ Export Data**
3. Opens a JSON file with all session events, behavioral tracking, and more

## Next Steps

- **Add Typeform**: Go to [typeform.com](https://typeform.com), create a form, get its link, paste into study settings
- **Customize Consent**: Edit consent text per study
- **Deploy**: See `DEPLOYMENT.md` for hosting options (Render, Railway, VPS, etc.)
- **Analyze Data**: Export JSON, load into your analysis tool (R, Python, etc.)

## Data Exported

Each video event includes:
- **dwellMs**: How long on that video
- **watchedMs**: Seconds actually watching (play time)
- **maxPctWatched**: Highest % of video reached
- **playCount / pauseCount / replayCount**: User actions
- **muteToggleCount**: Mute toggles
- **exitReason**: How they left (completed, skipped, or abandoned)

Perfect for studying attention, ad vs. organic differences, drop-off patterns, etc.

## Troubleshooting

**Videos not loading in player?**
- Make sure URL is a public YouTube Shorts link
- Test the URL in browser first

**Error on create study?**
- Check URL format: `https://youtube.com/shorts/VIDEO_ID`
- Check no duplicate links

**Port 3000 / 5173 in use?**
- Kill the process: `npx kill-port 3000 5173`
- Or set `PORT=8000 npm start`

**Database error?**
- Delete `reelpulse.db` and restart (fresh database)

---

That's it! You're ready to run attention studies.
