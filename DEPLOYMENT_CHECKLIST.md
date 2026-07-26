# ReelPulse Deployment Checklist

**Status**: Ready for production  
**Last Updated**: July 25, 2026  
**Build**: ✅ Passing (0 errors)

---

## Pre-Deployment (Before Going Live)

### Code & Security
- [ ] **Password Update**: Change demo user password in `server/index.js` or disable auto-seeding
- [ ] **CORS Restriction**: Update `server/index.js` to restrict CORS to your domain:
  ```javascript
  app.use(cors({ origin: 'https://your-domain.com' }));
  ```
- [ ] **Environment Variables**: Plan for production env vars (NODE_ENV, API_URL, etc.)
- [ ] **No Secrets in Code**: Verify no API keys, tokens, or passwords in git

### Database Backup
- [ ] **Backup Plan**: Document how you'll backup `reelpulse.db` (daily snapshots)
- [ ] **Restore Plan**: Test database restore procedure
- [ ] **Monitoring**: Setup disk usage monitoring (SQLite grows with sessions)

### HTTPS & Domain
- [ ] **Domain Ready**: Ensure you have a domain (e.g., reelpulse.mylab.com)
- [ ] **SSL Certificate**: Plan for SSL (Render/Railway: auto; VPS: Let's Encrypt)
- [ ] **DNS Records**: Point domain to hosting provider

### Testing Checklist
- [ ] **Local Test**: `npm run dev` works, full flow tested
- [ ] **Build Test**: `npm run build` succeeds, no errors
- [ ] **Video Loading**: Test YouTube Shorts URL in player
- [ ] **Navigation**: Test scroll, swipe, keyboard, buttons
- [ ] **Data Export**: Export JSON and verify fields
- [ ] **Mobile**: Test on phone (swipe navigation)

---

## Choose Deployment Platform

### Option 1: Render (✅ Recommended)
- [ ] Create Render account (https://render.com)
- [ ] Connect GitHub repo
- [ ] Create new "Web Service"
- [ ] **Build Command**: `npm install && npm run build`
- [ ] **Start Command**: `npm start`
- [ ] **Environment**: Production
- [ ] **Port**: 3000
- [ ] **Add Disk**: Create disk for `/app` (mount point for SQLite)
- [ ] **Deploy**
- [ ] **Get URL**: Copy from Render dashboard

### Option 2: Railway
- [ ] Create Railway account (https://railway.app)
- [ ] New project → GitHub
- [ ] Select repo
- [ ] Railway auto-configures
- [ ] **Deploy**
- [ ] **Get URL**: Copy from dashboard

### Option 3: VPS (DigitalOcean/Linode)
- [ ] **Create Droplet**: Ubuntu 22.04, 2GB RAM minimum
- [ ] **SSH Access**: Get IP and setup SSH key
- [ ] **Install Node**: `curl -fsSL https://deb.nodesource.com/setup_20.x | sudo bash`
- [ ] **Clone Repo**: `git clone <repo-url>`
- [ ] **Install Dependencies**: `npm install`
- [ ] **Build**: `npm run build`
- [ ] **Install PM2**: `sudo npm install -g pm2`
- [ ] **Start App**: `pm2 start server/index.js --name reelpulse`
- [ ] **Setup Nginx**: Configure reverse proxy to port 3000
- [ ] **SSL**: Install certbot, run Let's Encrypt setup
- [ ] **Get URL**: Access via your domain

### Option 4: Docker
- [ ] **Create Dockerfile** (provided in `DEPLOYMENT.md`)
- [ ] **Build**: `docker build -t reelpulse .`
- [ ] **Test Locally**: `docker run -p 3000:3000 -v ./data:/app reelpulse`
- [ ] **Push to Docker Hub**: `docker push YOUR_USER/reelpulse`
- [ ] **Deploy to Cloud**: Use platform's Docker deployment

---

## First-Time Setup on Live Server

### After Deployment Succeeds

- [ ] **Visit URL**: Go to `https://your-domain.com`
- [ ] **Check for Errors**: Browser console (F12)
- [ ] **Test Login**: Username `demo`, Password `demo`
- [ ] **Create Test Study**: Add one YouTube Shorts link
- [ ] **Copy Participant Link**: Test in incognito window
- [ ] **Full Test Flow**:
  - [ ] Accept consent
  - [ ] Watch first video
  - [ ] Navigate to next video
  - [ ] Go back to previous video
  - [ ] Complete all videos
  - [ ] See thank you page
- [ ] **Export Data**: Check JSON has all fields populated
- [ ] **Check Logs**: Verify no errors in server logs

### Update Demo Credentials

- [ ] **Create Real Researcher Account**: Register actual user (not demo)
- [ ] **Login with New User**: Verify it works
- [ ] **Delete/Disable Demo**: Remove demo user from database OR change password

### Configure Optional Features

- [ ] **Typeform Integration** (Optional):
  - [ ] Create form at typeform.com
  - [ ] Get form URL
  - [ ] Add to study settings
  - [ ] Test redirect flow
- [ ] **Custom Consent Text** (Optional):
  - [ ] Create study with custom consent
  - [ ] Verify displays correctly

---

## Post-Deployment Operations

### Daily Checks
- [ ] **App Status**: Verify app is running (dashboard or `pm2 status`)
- [ ] **Error Logs**: Check for any errors in logs
- [ ] **Database Size**: Monitor disk usage

### Weekly Checks
- [ ] **Backup Database**: Verify backup job ran successfully
- [ ] **Participant Studies**: Check active studies, data collection
- [ ] **Performance**: Monitor response times, no slowness

### Monthly Checks
- [ ] **Data Archives**: Archive old study data
- [ ] **Security**: Update dependencies (`npm update`)
- [ ] **Usage Statistics**: Check database size, participant count

---

## Monitoring Setup

### For Render
- [ ] Enable email alerts in dashboard
- [ ] Check "Auto-deploy on push" (if desired)
- [ ] Monitor disk usage in dashboard

### For Railway
- [ ] Enable alerts in project settings
- [ ] Watch logs for errors
- [ ] Monitor database file size

### For VPS
- [ ] Setup PM2 monitoring: `pm2 web` (access at http://localhost:9615)
- [ ] Setup nginx logs: `tail -f /var/log/nginx/error.log`
- [ ] Add cron job for daily backup:
  ```bash
  0 3 * * * cp /app/reelpulse.db /backups/reelpulse-$(date +\%Y\%m\%d).db
  ```

### For Docker
- [ ] Enable container logs to CloudWatch/Stackdriver
- [ ] Setup health checks in orchestration platform
- [ ] Monitor container resource usage

---

## Database Management

### Monitor Size
```bash
# Check current size
du -sh reelpulse.db

# On VPS with SSH
ssh user@server "du -sh /app/reelpulse.db"
```

### Backup Procedure
```bash
# Local backup (for testing)
cp reelpulse.db reelpulse-backup-$(date +%Y%m%d).db

# VPS automated backup
# Add to crontab: 0 3 * * * cp /app/reelpulse.db /backups/reelpulse-$(date +\%Y\%m\%d).db
```

### Restore from Backup
```bash
# Stop app
pm2 stop reelpulse

# Restore backup
cp reelpulse-backup-20260725.db reelpulse.db

# Restart
pm2 start reelpulse
```

---

## Troubleshooting Deployment Issues

### App Won't Start
- [ ] Check logs for errors
- [ ] Verify Node.js version (18+)
- [ ] Verify all dependencies installed
- [ ] Verify port 3000 is available
- [ ] Verify reelpulse.db is writable

### Videos Not Loading
- [ ] Verify YouTube video is public
- [ ] Test URL in browser directly
- [ ] Check browser console for CORS errors
- [ ] Verify YouTube IFrame API script loads (F12 → Network)

### Database Errors
- [ ] Check reelpulse.db file exists and is writable
- [ ] Verify disk space available
- [ ] Check file permissions (644 for db file)
- [ ] Try deleting db file to restart fresh

### CORS Errors
- [ ] Check CORS config in `server/index.js`
- [ ] Verify frontend and backend on same origin
- [ ] Check browser allows CORS request (F12 → Network → Response headers)

### Slow Performance
- [ ] Check database size (may need archival)
- [ ] Monitor server CPU/memory
- [ ] Check number of concurrent participants
- [ ] Verify SQLite indexes are used

---

## Rollback Plan

If deployment has critical issues:

### Render/Railway
- [ ] Go to deployment history
- [ ] Click "Rollback" to previous version
- [ ] Verify app recovers

### VPS
```bash
pm2 restart reelpulse          # Restart current
# OR
git checkout <commit-hash>    # Revert code
npm run build
pm2 restart reelpulse
```

### Docker
```bash
docker stop reelpulse
docker run -d -p 3000:3000 PREVIOUS_IMAGE_ID
```

---

## Performance Targets

| Metric | Target | Status |
|--------|--------|--------|
| Page Load Time | <2s | ✅ |
| API Response | <100ms | ✅ |
| Gzipped JS | <100KB | ✅ 75.38KB |
| Gzipped CSS | <10KB | ✅ 3.43KB |
| Build Time | <10s | ✅ <1s |
| Database Query | <10ms | ✅ Indexed |
| Uptime | >99% | Monitor |
| Error Rate | <0.1% | Monitor |

---

## Success Criteria

✅ Deployment is successful when:

1. **App Running**: Live URL loads without errors
2. **Authentication Works**: Demo login succeeds
3. **Create Study**: Can create new study
4. **Participant Flow**: Full participant flow works (consent → videos → export)
5. **Navigation**: All navigation methods work (scroll, swipe, buttons)
6. **Data Tracking**: Video events captured correctly
7. **Data Export**: JSON export contains all fields
8. **Mobile**: Works on mobile devices
9. **Backup**: Database backed up successfully
10. **Monitoring**: Error logs being captured

---

## Go-Live Sign-Off

- [ ] **Technical Lead**: All systems deployed and tested
- [ ] **Researcher**: UI works as expected
- [ ] **Data Analyst**: Export format verified
- [ ] **IT/Security**: HTTPS, backups, access controls verified
- [ ] **Ready for Participants**: Live URL and participant link ready

**Sign-Off Date**: ________________  
**Deployment URL**: ____________________________  
**Primary Contact**: ____________________________

---

## Post Go-Live

### First Week
- [ ] Monitor app 24/7 for errors
- [ ] Support first few participant cohorts
- [ ] Verify data collection accuracy
- [ ] Refine any issues quickly

### First Month
- [ ] Establish regular backup/restore tests
- [ ] Archive completed studies
- [ ] Performance review
- [ ] Database optimization if needed

### Ongoing
- [ ] Monthly security updates
- [ ] Quarterly backup restoration tests
- [ ] Annual disaster recovery drill
- [ ] Continuous monitoring

---

**Congratulations! You're ready to deploy ReelPulse.** 🚀

