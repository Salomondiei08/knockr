# ⚡ Knockr

**AI-powered lead generation platform for blue-collar tradespeople**

Generate personalized AI video pitches for property leads. Knockr analyzes real property imagery, generates cinematic before/after videos, and produces complete pitch packages ready to send.

---

## 🎯 Features

- **🗺️ Service Area Mapping** — Draw your service area on interactive map. Automatically scan every property.
- **🎬 AI Video Generation** — ByteDance Seedance generates cinematic before/after videos showing your work on their property.
- **📊 Property Analysis** — ByteDance Seed 2.0 vision analysis identifies opportunities in property imagery.
- **📧 Personalized Pitches** — AI-generated email pitches with video, quote, timeline, and homeowner contact details.
- **🔐 Secure Authentication** — Supabase Auth with Google login and password reset.

---

## 🛠 Tech Stack

| Category | Tech |
|----------|------|
| **Frontend** | Next.js 15, React 18, TypeScript, Tailwind CSS, Zustand |
| **Backend** | Express.js, Node.js 22, TypeScript |
| **Database** | Supabase (PostgreSQL) |
| **Auth** | Supabase Auth (Google OAuth, Email/Password, Password Reset) |
| **AI/Video** | ByteDance Seedance 2.0, ByteDance Seed 2.0, Pitch Generation |
| **Deployment** | Vercel (frontend), Node.js (backend) |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 22+ (nvm recommended)
- Supabase account (free tier works)
- GitHub account (for Vercel deployment)

### Environment Setup

1. Clone the repository:
```bash
git clone https://github.com/Salomondiei08/knockr.git
cd knockr
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` at project root:
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# APIs (optional for hackathon)
SEEDANCE_API_KEY=your_seedance_key

# API URL
NEXT_PUBLIC_API_URL=http://localhost:4001
```

### Running Locally

```bash
npm run dev
```

- **Web App**: http://localhost:4000
- **API**: http://localhost:4001

---

## 🌐 Supabase Setup

### Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Create new project (free tier)
3. Get credentials from Settings → API

### Enable Google OAuth

1. Go to **Authentication → Providers**
2. Enable **Google**
3. Add Google OAuth credentials:
   - Get from [Google Cloud Console](https://console.cloud.google.com)
   - Create OAuth 2.0 credentials (Web application)
   - Authorized redirect URI: `https://your-project.supabase.co/auth/v1/callback`
4. Copy Client ID & Secret to Supabase

### Email/Password Auth

Already enabled! Users can:
- Sign up with email
- Sign in with password
- Click "Forgot password" to reset via email

---

## 🚀 Deploy on Vercel

### 1. Push to GitHub

```bash
gh repo create knockr --public --source=. --remote=origin --push
```

Or manually:
```bash
git remote add origin https://github.com/YOUR_USERNAME/knockr.git
git branch -M main
git push -u origin main
```

### 2. Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Select your GitHub repo
4. Click "Import"

### 3. Set Environment Variables in Vercel

In Vercel Project Settings → Environment Variables, add:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_API_URL=https://your-api-domain.com
```

### 4. Deploy

Click "Deploy" — Vercel automatically builds and deploys!

---

## 🔧 API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/health` | Health check |
| POST | `/api/analyze-property` | Analyze property imagery |
| POST | `/api/generate-video` | Start video generation |
| GET | `/api/video-status/:jobId` | Check video status |
| POST | `/api/generate-pitch` | Generate email pitch |
| GET | `/api/leads` | Fetch user's leads |
| POST | `/api/leads` | Create new lead |
| POST | `/api/properties` | Save property data |

---

## 📊 Database Schema

```sql
users          — User profiles
properties     — Property data with imagery
leads          — Identified opportunities
videos         — Video generation tracking
pitches        — Email pitches
email_sends    — Outreach tracking
```

---

## 📁 Project Structure

```
knockr/
├── apps/
│   ├── web/                 # Next.js frontend
│   │   ├── src/app/
│   │   │   ├── page.tsx       # Home
│   │   │   └── dashboard/     # Main dashboard
│   │   ├── src/components/
│   │   │   ├── MapComponent.tsx
│   │   │   ├── LeadDetailView.tsx
│   │   │   └── VideoPlayer.tsx
│   │   └── src/lib/
│   │       └── api.ts
│   │
│   └── api/                 # Express backend
│       ├── src/
│       │   ├── index.ts      # Server & routes
│       │   ├── db/client.ts  # Supabase client
│       │   └── services/
│       │       ├── seedance.ts
│       │       └── bytedance-pitch.ts
│
├── .env.local               # Your secrets (NOT committed)
├── package.json
└── README.md
```

---

## 🎯 For Hackathon (BetaHacks April 27)

✅ **Complete Feature Set**
- Service area mapping & lead discovery
- AI video generation (Seedance 2.0)
- Property analysis (Seed 2.0)
- Personalized pitch generation
- Secure authentication (Google + email)
- Lead tracking dashboard

✅ **Production Ready**
- Deployed on Vercel
- Connected to Supabase
- All ByteDance APIs integrated
- Google OAuth enabled
- Password reset via email

---

## 🔐 Security Notes

- **Never commit `.env.local`** — secrets only
- Supabase keys are production credentials — keep secure
- Google OAuth keys restricted to your domain
- Database backups enabled in Supabase

---

## 📝 License

MIT License — See LICENSE file

---

## 🤝 Contributing

Built for BetaHacks hackathon. Contributions welcome!

---

## 📧 Support

For issues or questions:
- Email: salomondiei08@gmail.com
- GitHub Issues: Create an issue in this repo

---

**Built with ❤️ for tradespeople scaling their businesses**

Powered by ByteDance AI (Seedance 2.0, Seed 2.0) + Supabase
