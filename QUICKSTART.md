# ⚡ Knockr Quick Start (5 Minutes)

## 1️⃣ Prerequisites

- Docker & Docker Compose installed
- Copy `.env.example` → `.env.local` (Seedance key already provided)

## 2️⃣ Start Everything

```bash
cd /Users/user/Documents/Projects/Knockr
./start.sh
```

or

```bash
docker-compose up
```

**Wait for:**
```
✓ knockr-postgres is healthy
✓ knockr-redis is healthy  
✓ knockr-api running on port 3001
✓ Frontend ready at localhost:3000
```

**Takes ~30-60 seconds on first run** (Docker pull + build)

## 3️⃣ Open App

- Frontend: **http://localhost:3000**
- API: **http://localhost:3001/health**

## 4️⃣ Sign In

1. Click "Get Started Free"
2. Use magic link or create account
3. Redirected to dashboard

## 5️⃣ Demo Flow

1. **Draw service area** on map (or click a few points)
2. **Click "Finish"** → System "scans" (mock demo loads 2 leads)
3. **Click a lead pin** → Detail view opens
4. **Click "Generate Video Pitch"** → Video player shows (placeholder for now)
5. **View "Pitch" tab** → Claude-generated email

## 🎯 What Works Right Now

✅ Full-stack scaffolding
✅ Clerk OAuth login
✅ Interactive map component
✅ Lead detection (mock Seed 2.0 analysis)
✅ Lead detail modal
✅ Video player UI
✅ Pitch email preview (mock Claude)
✅ PostgreSQL database
✅ Redis cache
✅ Docker full-stack deployment

## 🔌 What Needs API Integration

⚠️ **Seedance API calls** — Currently mocked, needs BytePlus integration
⚠️ **Claude API calls** — Currently mocked, needs Anthropic integration
⚠️ **Street View API** — Needs Google Maps API key
⚠️ **Property records** — Needs Smarty or County API

## 🚀 To Go Live

1. Add real Seedance API key → `apps/api/src/services/seedance.ts`
2. Add real Claude API key → `apps/api/src/services/claude.ts`
3. Add Google Maps API key
4. Deploy to production (Vercel for frontend, any Node host for backend)

## 📞 Troubleshooting

**"Can't connect to Docker"**
```bash
docker-compose down
docker-compose up --build
```

**"Port 3000 already in use"**
```bash
lsof -i :3000 | grep -v PID | awk '{print $2}' | xargs kill -9
```

**"Database not initializing"**
```bash
docker-compose exec postgres psql -U knockr -d knockr_db \
  -f /app/apps/api/src/db/schema.sql
```

## 📁 File Map

```
Key Files:
- apps/web/src/app/page.tsx                  # Home page
- apps/web/src/app/dashboard/page.tsx        # Main dashboard
- apps/web/src/components/MapComponent.tsx   # Interactive map
- apps/web/src/components/LeadDetailView.tsx # Lead modal
- apps/api/src/index.ts                      # Backend server
- apps/api/src/services/seedance.ts          # Seedance integration
- docker-compose.yml                         # Full stack config
```

## ✨ Next 30 Minutes

1. Test sign-in flow
2. Draw on map → See mock leads appear
3. Click lead → See analysis + video player
4. Record 2-minute demo for hackathon submission

---

**Ready to ship! 🚀**
