# ⚡ Knockr — AI Video Lead Generation for Tradespeople

An autonomous AI agent system that transforms property addresses into personalized video pitches using Seedance 2.0. Built for the Seed Agents Challenge.

## 🎯 What It Does

1. **Analyzes** properties with Seed 2.0 vision to detect service opportunities
2. **Generates** before/after keyframes with Seedream 5.0
3. **Creates** personalized pitches with Claude
4. **Synthesizes** voice & digital humans with Seed Speech & OmniHuman
5. **Composes** final videos with Seedance 2.0
6. **Delivers** complete pitch packages ready to send

**Result**: A 45-60 second video pitch showing a digital human explaining why the homeowner needs your service, with before/after visuals of their actual property.

## 🛠 Tech Stack

**Frontend**
- Next.js 15 (App Router)
- React 18
- Tailwind CSS
- Clerk OAuth
- TypeScript

**Backend**
- Node.js 20 + Express
- PostgreSQL (via Docker)
- Redis (via Docker)
- TypeScript

**AI/Video**
- Seedance 2.0 (video generation)
- Seed 2.0 (vision analysis)
- Seedream 5.0 (keyframe generation)
- Seed Speech (voice synthesis)
- OmniHuman (digital presenter)
- Claude 3.5 Sonnet (pitch generation)

**Infrastructure**
- Docker & Docker Compose
- Monorepo structure (pnpm workspaces)

## ⚡ Quick Start

### Option 1: Docker (Recommended)

```bash
# Clone and navigate
cd Knockr

# Start everything (frontend + backend + database + cache)
./start.sh
# or
docker-compose up
```

- Frontend: http://localhost:3000
- API: http://localhost:3001
- Database: localhost:5432
- Redis: localhost:6379

### Option 2: Local Development

Requires: Node.js 18+, PostgreSQL, Redis

```bash
# Install dependencies
npm install

# Set up .env.local (copy from .env.example)
cp .env.example .env.local
# Edit .env.local with your keys

# Terminal 1: Frontend
cd apps/web
npm run dev

# Terminal 2: Backend
cd apps/api
npm run dev
```

## 📋 Configuration

### Required API Keys

1. **Clerk** (OAuth)
   - Sign up at https://clerk.com (free)
   - Get `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`

2. **Seedance API** (PROVIDED)
   - Key: `e66b5732-3a87-4351-ae56-0ce02d40c50f`
   - Already in `.env.local`

3. **Claude API** (optional for now)
   - Get key from https://console.anthropic.com
   - Add to `ANTHROPIC_API_KEY` in `.env.local`

4. **Mapbox** (optional, for map UI)
   - Sign up at https://mapbox.com
   - Get token and add to `NEXT_PUBLIC_MAPBOX_TOKEN`

### Edit `.env.local`

```bash
# Update these
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_key
CLERK_SECRET_KEY=sk_test_your_clerk_secret
ANTHROPIC_API_KEY=sk-ant-your_claude_key
```

## 📁 Project Structure

```
Knockr/
├── apps/
│   ├── web/                 # Next.js frontend
│   │   ├── src/app/
│   │   │   ├── page.tsx       # Home
│   │   │   ├── dashboard/     # Dashboard with map + leads
│   │   │   └── sign-in/       # Clerk auth pages
│   │   ├── src/components/
│   │   │   ├── MapComponent.tsx        # Map + lead pins
│   │   │   ├── VideoPlayer.tsx         # Video preview
│   │   │   ├── LeadDetailView.tsx      # Lead modal
│   │   └── src/lib/
│   │       └── api.ts         # API client
│   │
│   └── api/                 # Node.js backend
│       ├── src/
│       │   ├── index.ts      # Express server + routes
│       │   ├── db/           # PostgreSQL client + schema
│       │   └── services/
│       │       ├── seedance.ts  # Seedance API integration
│       │       └── claude.ts    # Claude pitch generation
│       └── dist/            # Compiled JS
│
├── Dockerfile               # Backend container
├── docker-compose.yml       # Full stack orchestration
├── .env.example            # Environment template
├── .env.local              # Your secrets (NOT committed)
├── start.sh                # Startup script
└── README.md

```

## 🚀 Usage Flow

### 1. Sign In
- Click "Sign In" → Clerk OAuth → Redirect back

### 2. Dashboard
- Interactive map showing your service area
- Draw a polygon to define service area
- System scans all properties in area

### 3. Lead Analysis
- Seed 2.0 analyzes each property image
- Scores opportunity (1-5 confidence)
- Pins appear on map color-coded by confidence

### 4. Video Generation
- Click a lead pin
- Review property + Seed 2.0 analysis
- Click "Generate Video Pitch"
- Seedance creates 45-60 second cinematic video

### 5. Pitch Review
- Preview video
- Review Claude-generated email pitch
- Edit as needed
- Send to homeowner

### 6. Analytics
- Dashboard tracks opens, clicks, replies
- View which properties converted

## 🔌 API Endpoints

**POST /api/analyze-property**
- Input: Street View image, trade
- Output: Seed 2.0 analysis (opportunity, confidence, reasoning)

**POST /api/generate-video**
- Input: Before image, after description, trade
- Output: Seedance job ID (processing)

**GET /api/video-status/:jobId**
- Input: Seedance job ID
- Output: Video status, URL when complete

**POST /api/generate-pitch**
- Input: Homeowner name, address, analysis, trade
- Output: Claude-generated email subject + body + quote

**GET /api/leads**
- Input: User ID header
- Output: All leads for user

**POST /api/leads**
- Input: Property data, trade, analysis
- Output: Saved lead ID

## 🎬 Hackathon Submission

### 2-Minute Demo Video

**0:00-1:00 Live Demo**
1. Open app → Sign in
2. Draw service area on map
3. System scans and finds leads
4. Click a lead → see analysis
5. Generate video → plays final pitch

**1:00-1:30 Technical Architecture**
- Diagram showing Seed models in pipeline
- Each stage: input → processing → output
- Emphasize autonomous orchestration

**1:30-2:00 Vision**
- "Scales to 8 trades instantly"
- "3-5x higher conversion than email"
- "Real business model: $5K-$50K job value"
- "Every conversion pays for years of subscription"

### Recording Tips
- Use OBS or ScreenFlow
- Real property data is more impressive than mock data
- Show actual video generation happening
- Mention Seedance, Seed 2.0, Claude, OmniHuman explicitly

## ✅ What's Done

- ✅ Full monorepo scaffolding (pnpm workspaces)
- ✅ Next.js frontend with Tailwind + Clerk auth
- ✅ Node.js backend with Express
- ✅ PostgreSQL schema + migrations
- ✅ Interactive map component
- ✅ Video player component
- ✅ Lead detail modal
- ✅ Dashboard with stats
- ✅ Seedance API service wrapper
- ✅ Claude pitch generation service
- ✅ All API endpoints
- ✅ Docker + docker-compose (full stack in containers)
- ✅ Environment configuration (.env.local)

## 🚧 TODO Before Public Launch

- [ ] Wire Seedance API key to actually call BytePlus (currently mocked)
- [ ] Connect Claude API for real pitch generation
- [ ] Add property records lookup (Smarty API)
- [ ] Email sending (SendGrid / Resend)
- [ ] Stripe billing integration
- [ ] Lead qualification + suppression list
- [ ] Team accounts + seat management
- [ ] Analytics dashboard
- [ ] Mobile optimization

## 📊 Database Schema

**users** — Clerk-synced user profiles
**properties** — Property records (address, location, images)
**leads** — Properties with detected opportunities
**videos** — Generated video files (Seedance job tracking)
**pitches** — Generated emails ready to send
**email_sends** — Delivery tracking (opens, clicks, replies)

## 🔐 Security Notes

- **Never commit `.env.local`** — secrets only
- Seedance key in `.env.example` is for hackathon demo — rotate before production
- Clerk keys must be your own account
- Database password in docker-compose is demo only — change in production

## 🎓 Learning Resources

- [Seedance Docs](https://docs.byteplus.com/seedance)
- [Next.js 15 Docs](https://nextjs.org/docs)
- [Clerk Docs](https://clerk.com/docs)
- [Claude API Docs](https://docs.anthropic.com)
- [Express.js Guide](https://expressjs.com)

## 📞 Support

For issues:
1. Check `.env.local` has all required keys
2. Verify Docker is running (`docker ps`)
3. Check database is healthy (`docker logs knockr-postgres`)
4. Check backend logs (`docker logs knockr-api`)
5. Browser console for frontend errors

## 📜 License

Built for Seed Agents Challenge. Open for hackathon use.

---

**Built with ❤️ using Seedance 2.0, Seed 2.0, and Claude**

Powered by BytePlus AI Video & Anthropic Claude
