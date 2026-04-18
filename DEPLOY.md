# 🚀 Deployment & Hackathon Submission Guide

## Local Testing

### 1. Docker Deployment (Easiest)

```bash
# Make sure you have .env.local configured
cat .env.local | grep SEEDANCE  # Verify Seedance key is set

# Start full stack
docker-compose up

# Watch for:
# ✓ Database initialized
# ✓ API health check passing
# ✓ Frontend builds
```

Wait ~30 seconds for all services to be healthy:
- Frontend: http://localhost:3000
- Backend: http://localhost:3001/health
- Database: postgresql://knockr:knockr_password@postgres:5432/knockr_db

### 2. Test API Endpoints

```bash
# Health check
curl http://localhost:3001/health

# Analyze property
curl -X POST http://localhost:3001/api/analyze-property \
  -H "Content-Type: application/json" \
  -d '{
    "streetViewImage": "https://via.placeholder.com/400x300",
    "trade": "pool"
  }'

# Generate video
curl -X POST http://localhost:3001/api/generate-video \
  -H "Content-Type: application/json" \
  -d '{
    "propertyAddress": "123 Main St",
    "trade": "pool",
    "beforeImage": "https://via.placeholder.com/400x300"
  }'
```

### 3. Frontend Testing

1. http://localhost:3000 → Should show Knockr home page
2. Click "Get Started Free" → Redirected to Clerk sign-in
3. Sign in with test account or magic link
4. Redirected to dashboard
5. Draw on map → Mock leads appear
6. Click lead → Lead detail modal opens
7. Click "Generate Video Pitch" → Video player shows

## Docker Troubleshooting

### Database not initializing
```bash
# Check postgres logs
docker logs knockr-postgres

# Manually run schema
docker-compose exec postgres psql -U knockr -d knockr_db -f /app/apps/api/src/db/schema.sql
```

### API not starting
```bash
# Check logs
docker logs knockr-api

# Rebuild
docker-compose down
docker-compose build --no-cache
docker-compose up
```

### Port already in use
```bash
# Free ports
lsof -i :3000  # Kill process on 3000
lsof -i :3001  # Kill process on 3001
lsof -i :5432  # Kill PostgreSQL
lsof -i :6379  # Kill Redis
```

## Hackathon Submission

### Recording the 2-Minute Demo

**Equipment**: Screen recording tool (OBS, ScreenFlow, Loom)

**Script (2 minutes total)**

```
[0:00-0:15] Hook
"This is Knockr. In 60 seconds, it finds a property and generates a 
personalized AI video pitch. No humans involved. Entirely autonomous."

[0:15-1:00] Live Demo (45 seconds)
1. (5s) Show home page "Sign in" 
2. (5s) Sign in → Dashboard
3. (10s) Draw service area on map
4. (15s) Leads appear with Seed 2.0 analysis
5. (10s) Click lead → Detail view
6. (5s) Click "Generate Video" → Spinner
7. (5s) Video plays (show 10-15 seconds)

[1:00-1:30] Architecture (30 seconds)
- Show diagram or wireframe:
  Property Address
    → [Seed 2.0 Analysis]
    → [Claude Pitch Script]
    → [Seedream 5.0 Keyframes]
    → [Seed Speech + OmniHuman Voice]
    → [Seedance 2.0 Composition]
    → Video Output

Key point: "Every stage is a BytePlus Seed model or Claude. 
Entirely AI-generated. No manual work."

[1:30-2:00] Vision (30 seconds)
- "This scales to 8 trades instantly (roofer, landscaper, solar, etc.)"
- "Video response rate 3-5x higher than email"
- "Real business: $5K-$50K job value. Single conversion pays for years."
- "10,000+ tradespeople in the US need this tool today"
- "Built for Seed Agents Challenge. Fully open-sourced."
```

### Recording Tips

1. **Prepare demo environment**
   - Have `.env.local` with Seedance key
   - Docker should be running
   - Create a test Clerk account
   - Pre-load a few mock leads

2. **Use high quality recording**
   - 1920x1080 minimum
   - 30fps or 60fps
   - Clear audio (narrate or add subtitles)

3. **Emphasize the autonomous pipeline**
   - Highlight each Seed model being used
   - Show that no human intervenes between input and video output
   - This is what judges want to see

4. **Show real-world relevance**
   - Mention actual tradespeople (pool installers charge $15K-$50K)
   - Talk about the untapped market (cold outreach still works but is manual)
   - This AI solution automates lead discovery + personalization

### File Naming

```
knockr-seedagents-demo-2024.mp4
knockr-team-names-seedagents-2024.mp4
```

### Submission Requirements (from betahacks.org)

- Video: MP4 format, 2 minutes, max 500MB
- Must show:
  - Live demo of working prototype
  - Technical architecture using Seed models
  - Vision for future

- Optional: 1-page PDF about your team

## Performance Checklist

- [ ] API responds in <200ms to `/health`
- [ ] Video generation job starts within 2 seconds
- [ ] Frontend loads in <3 seconds
- [ ] Database queries complete in <500ms
- [ ] No unhandled errors in browser console
- [ ] No TypeScript compile errors
- [ ] All environment variables set in `.env.local`

## Before Public Launch

1. **Remove demo keys from `.env.example`**
   - Replace with placeholders
   - Add setup instructions

2. **Add production secrets**
   - Real Clerk keys
   - Real Seedance API key
   - Real Claude API key
   - Real Stripe keys

3. **Harden security**
   - Rate limiting
   - Auth middleware on all POST endpoints
   - SQL injection prevention
   - CORS whitelist
   - API key rotation

4. **Add observability**
   - Error tracking (Sentry)
   - Performance monitoring (New Relic)
   - Log aggregation (LogRocket)

5. **Scale the database**
   - Connection pooling (pgBouncer)
   - Read replicas
   - Backup strategy

## Quick Commands

```bash
# View running services
docker ps

# View logs
docker logs knockr-api -f
docker logs knockr-postgres -f
docker logs knockr-redis -f

# Clean everything
docker-compose down -v

# Rebuild everything
docker-compose up --build

# Access database CLI
docker-compose exec postgres psql -U knockr -d knockr_db

# Access Redis CLI
docker-compose exec redis redis-cli

# View environment
docker-compose config | grep SEEDANCE
```

## Support

- **API Documentation**: http://localhost:3001/health
- **Frontend**: http://localhost:3000
- **Database**: `postgresql://knockr:knockr_password@postgres:5432/knockr_db`
- **Redis**: `redis://localhost:6379`

---

**Good luck with Seed Agents Challenge! 🚀**
