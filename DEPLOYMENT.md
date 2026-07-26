# ReelPulse Deployment Guide

## Local Development

```bash
npm install
npm run dev
```

Opens:
- Frontend: http://localhost:5173
- Backend: http://localhost:3000

## Building for Production

### Step 1: Build React frontend
```bash
cd client
npm run build
# Outputs to: client/dist/
```

### Step 2: Prepare server to serve static files

Edit `server/index.js` to add static file serving (add before `listen()`):

```javascript
import path from 'path';
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Serve React build
app.use(express.static(path.join(__dirname, '../client/dist')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});
```

### Step 3: Start production server
```bash
npm start
```

App runs on http://localhost:3000 (single port).

## Hosting Options

### Option A: Render (Recommended for simplicity)

1. Push to GitHub
2. Go to [render.com](https://render.com)
3. New > Web Service
4. Connect GitHub repo
5. Configure:
   - **Build command**: `npm install && cd client && npm run build && cd ..`
   - **Start command**: `npm start`
   - **Environment**: Node.js
6. Deploy

Data (SQLite) persists in mounted disk storage automatically.

### Option B: Railway

1. Push to GitHub
2. Go to [railway.app](https://railway.app)
3. New Project > GitHub repo
4. Railway auto-detects Node.js
5. Set start command: `npm start`
6. Deploy

### Option C: Fly.io

1. Install `flyctl`
2. In project root:
   ```bash
   flyctl launch
   flyctl deploy
   ```
3. Add persistent volume for SQLite:
   ```bash
   flyctl volumes create data --size 10 --region lhr
   ```
4. Update `fly.toml`:
   ```toml
   [[mounts]]
   source = "data"
   destination = "/app"
   ```
5. Redeploy

### Option D: Docker (Any Host)

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY server ./server
COPY client/dist ./client/dist

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t reelpulse .
docker run -p 3000:3000 -v reelpulse-data:/app reelpulse
```

### Option E: Traditional VPS (Ubuntu)

1. SSH into server
2. Install Node.js:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```
3. Clone repo:
   ```bash
   cd /opt
   git clone https://github.com/YOUR/reelpulse.git
   cd reelpulse
   npm install
   cd client && npm run build && cd ..
   ```
4. Run with PM2 (keep alive):
   ```bash
   npm install -g pm2
   pm2 start npm --name reelpulse -- start
   pm2 save
   ```
5. Setup nginx reverse proxy:
   ```nginx
   server {
     listen 80;
     server_name yourdomain.com;
     
     location / {
       proxy_pass http://localhost:3000;
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection 'upgrade';
       proxy_set_header Host $host;
       proxy_cache_bypass $http_upgrade;
     }
   }
   ```
6. Enable SSL with Let's Encrypt (certbot)

## Database Backup

SQLite stores everything in `reelpulse.db`. To backup:

```bash
cp reelpulse.db reelpulse-backup-$(date +%Y%m%d).db
```

For production, setup a cron job:
```bash
0 2 * * * cd /opt/reelpulse && cp reelpulse.db /backups/reelpulse-$(date +\%Y\%m\%d).db
```

## Exporting Data

Participants can export JSON via dashboard. To export via CLI:

```bash
sqlite3 reelpulse.db ".mode json" "SELECT * FROM sessions;" > sessions.json
```

## Monitoring

### Check if running (Render/Railway)
- Service dashboard shows health

### Check locally
```bash
curl http://localhost:3000/api/studies?userId=<any-id>
# Returns: []
```

### View logs
- Render: Dashboard > Logs
- Railway: Dashboard > Logs
- VPS: `pm2 logs reelpulse`

## Scaling

For thousands of participants:
- Keep SQLite (fine up to ~100k records)
- Consider upgrading to PostgreSQL if needed
- Add Redis for session caching
- Use a CDN for static assets

For now, SQLite + single server handles most research use cases.

## Troubleshooting

### "reelpulse.db" locked
- Another process is accessing it
- Restart server: `pm2 restart reelpulse`

### Out of disk space
- Export and delete old studies
- Check `reelpulse.db` size: `du -h reelpulse.db`

### Port 3000 already in use
- Change `PORT` env var: `PORT=8080 npm start`

### Typeform webhook not working
- Ensure HTTPS (Typeform requires it)
- Whitelist IP if behind firewall
- Check Typeform webhook URL points to `/api/webhooks/typeform`

## Security Notes

- Change demo credentials in production (edit `server/index.js` seedUser)
- Use HTTPS always (Typeform requires it)
- Restrict participant link sharing (it's public by design)
- Export and delete sensitive data regularly
- SQLite is single-process; not ideal for high concurrency (but fine for research)

## Environment Variables

Optional (for customization):

```bash
PORT=3000                    # Server port
NODE_ENV=production          # "production" hides error details
```

Set in `.env` or via platform (Render, Railway, Fly.io all support env vars).
