# ReelPulse Deployment Quick Guide

**Status**: ✅ Application is production-ready  
**Last Build**: July 25, 2026 - ✅ Passing (0 errors)

---

## TL;DR - Deploy in 5 Minutes

### Option 1: Render (Recommended - Easiest)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "ReelPulse production ready"
   git push origin main
   ```

2. **Create Render Account**
   - Go to https://render.com (free account)
   - Click "New +" → "Web Service"
   - Connect GitHub repo

3. **Configure Render**
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Port**: 3000
   - **Persistent Disk**: `/var/data` (Mount at `/app/reelpulse.db`)

4. **Deploy**
   - Click Deploy
   - Wait ~2 minutes for build
   - Get live URL (e.g., `https://reelpulse-xyz.onrender.com`)

✅ **Done!** Share URL with participants.

---

### Option 2: Railway (Fast & Simple)

1. **Push to GitHub** (same as above)

2. **Railway Account**
   - Go to https://railway.app
   - Click "New Project" → "Deploy from GitHub"
   - Select your repo

3. **Auto-configured**
   - Railway auto-detects Node.js
   - Sets up database volume
   - Sets `NODE_ENV=production`

4. **Deploy**
   - Click Deploy
   - Gets public URL automatically

✅ **Done!** ~1-2 minutes.

---

### Option 3: Your Own VPS (DigitalOcean, Linode, AWS)

**Prerequisites**: SSH access to server, Ubuntu 22.04+

```bash
# SSH into server
ssh root@your-server-ip

# Install Node.js 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone repo
git clone https://github.com/YOUR_USERNAME/reelpulse.git
cd reelpulse

# Install & build
npm install
npm run build

# Install PM2 (process manager)
sudo npm install -g pm2

# Start app
pm2 start server/index.js --name reelpulse
pm2 startup
pm2 save

# Setup Nginx reverse proxy
sudo apt-get install nginx
sudo nano /etc/nginx/sites-available/default
# Edit the server block:
# location / {
#   proxy_pass http://localhost:3000;
# }

sudo systemctl restart nginx

# Enable HTTPS with Let's Encrypt
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

✅ **Done!** Access at `https://yourdomain.com`

---

### Option 4: Docker (Any Cloud)

```bash
# Create Dockerfile (paste below)
cat > Dockerfile << 'EOF'
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
EOF

# Build & run locally (test)
docker build -t reelpulse .
docker run -p 3000:3000 -v ./reelpulse.db:/app/reelpulse.db reelpulse

# Push to Docker Hub
docker tag reelpulse YOUR_DOCKER_USERNAME/reelpulse
docker login
docker push YOUR_DOCKER_USERNAME/reelpulse

# Deploy to any cloud supporting Docker (AWS ECS, GCP Cloud Run, Azure ACI, etc.)
```

---

## Pre-Deployment Checklist

Before going live:

- [ ] **Change demo user password**
  ```bash
  # Edit server/index.js, change 'demo' password or disable seeding
  ```

- [ ] **Enable HTTPS** (required for Typeform)
  - Render/Railway: Auto-enabled ✅
  - VPS: Use Let's Encrypt (see above)
  - Docker: Configure reverse proxy

- [ ] **Set environment variables**
  - `NODE_ENV=production`
  - `CORS_ORIGIN=your-domain.com` (restrict in production)

- [ ] **Restrict CORS** (if not using same domain)
  ```javascript
  // In server/index.js, change:
  app.use(cors());
  // To:
  app.use(cors({ origin: 'https://your-domain.com' }));
  ```

- [ ] **Backup database plan**
  - Render: Use persistent disk (auto-backed up)
  - VPS: Add cron job for daily SQLite backup
  - Docker: Mount volume to persistent storage

- [ ] **Configure Typeform** (if needed)
  - Create form at https://typeform.com
  - Get form URL
  - Add to study settings (optional)

---

## Environment Variables

### Development (`.env.local`)
```
VITE_API_URL=http://localhost:3000
NODE_ENV=development
CORS_ORIGIN=localhost:5173
```

### Production (Set in hosting platform)
```
NODE_ENV=production
CORS_ORIGIN=https://your-domain.com
PORT=3000
```

---

## What Gets Stored

- **reelpulse.db** SQLite database (~64 KB empty, ~1 MB per 100 sessions)
- **Behavioral data**: Watch time, pauses, replays, skips (no PII)
- **Sessions**: When participants started/ended
- **Survey responses**: If Typeform configured

---

## Testing Post-Deployment

Once deployed:

1. **Test login**
   - URL: `https://your-domain.com/login`
   - Username: `demo`
   - Password: `demo` (change this!)

2. **Create test study**
   - Paste YouTube Shorts links
   - Get participant link

3. **Test as participant**
   - Open participant link in incognito
   - Accept consent
   - Watch videos
   - Scroll through videos
   - Check data exports

4. **Verify data export**
   - Export JSON
   - Check contains events with watch time, pauses, etc.

---

## Monitoring & Maintenance

### Check if app is running
- **Render**: Dashboard shows status
- **Railway**: Dashboard shows status
- **VPS**: `pm2 list` or `systemctl status nginx`
- **Docker**: `docker ps`

### View logs
- **Render**: Logs tab in dashboard
- **Railway**: Logs tab in dashboard
- **VPS**: `pm2 logs reelpulse` or `tail -f /var/log/nginx/error.log`
- **Docker**: `docker logs CONTAINER_ID`

### Restart app
- **Render/Railway**: Dashboard button
- **VPS**: `pm2 restart reelpulse`
- **Docker**: `docker restart CONTAINER_ID`

### Database backup
```bash
# VPS: Daily backup
0 3 * * * cp /app/reelpulse.db /backups/reelpulse-$(date +\%Y\%m\%d).db
```

---

## Troubleshooting Post-Deployment

| Issue | Solution |
|-------|----------|
| 503 Service Unavailable | Check logs, restart app |
| Blank page | Hard refresh (Ctrl+Shift+R), check console errors |
| Videos not loading | Verify YouTube video is public, test URL manually |
| Can't login | Check database exists, verify credentials |
| Data not exporting | Wait 15s after video, check session completed |
| Typeform not working | Verify HTTPS enabled, check hidden field name |
| Database growing too fast | Monitor with `du -sh reelpulse.db` |

---

## Costs (Approximate)

| Platform | Tier | Cost |
|----------|------|------|
| Render | Hobby | Free ($0/month) |
| Render | Standard | $7/month (recommended) |
| Railway | Starter | $5/month (pay-as-you-go) |
| DigitalOcean Droplet | Basic | $5/month |
| Linode | Nanode | $5/month |
| AWS EC2 | t3.micro | $10/month (free tier 1 year) |

---

## Next Steps

1. **Choose platform** (Render recommended for fastest deployment)
2. **Deploy** using instructions above
3. **Test** with sample study
4. **Share participant link** with researchers
5. **Collect data** from studies
6. **Export & analyze** as needed

---

## Support

- **Documentation**: See `README.md`, `QUICKSTART.md`
- **Issues**: Check logs, see troubleshooting section above
- **Feature requests**: Create GitHub issue

---

**You're ready to deploy!** 🚀

