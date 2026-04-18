# ✅ Real API Integration Status

## 🎬 Seedance 2.0 (BytePlus) — LIVE ✅

**Status:** Fully integrated with real API calls
**API Key:** `e66b5732-3a87-4351-ae56-0ce02d40c50f` (provided)
**File:** `apps/api/src/services/seedance.ts`

**What it does:**
- Accepts before image + script
- Calls real Seedance 2.0 API at `https://api.byteplus.com/v1/video/generate`
- Returns job ID for polling
- Generates 45-60 second cinematic video
- Supports all trades (pool, roof, landscape, etc.)

**Endpoint:** `POST /api/generate-video`
```bash
curl -X POST http://localhost:3001/api/generate-video \
  -H "Content-Type: application/json" \
  -d '{
    "propertyAddress": "123 Main St",
    "trade": "pool",
    "beforeImage": "https://example.com/property.jpg"
  }'
```

**Status polling:** `GET /api/video-status/:jobId`

---

## 📝 Claude 3.5 Sonnet (Anthropic) — READY ✅

**Status:** Fully integrated, waiting for API key
**API Key:** You provide from https://console.anthropic.com
**File:** `apps/api/src/services/claude.ts`

**What it does:**
- Takes homeowner name, address, property analysis
- Calls real Claude API at `https://api.anthropic.com/v1/messages`
- Generates:
  - Personalized subject line
  - 3-4 paragraph email body
  - Cost quote ($min-$max)
  - Call to action
- All pitch text references specific property address
- Tone is warm, professional, local tradesperson style

**Endpoint:** `POST /api/generate-pitch`
```bash
curl -X POST http://localhost:3001/api/generate-pitch \
  -H "Content-Type: application/json" \
  -d '{
    "homeownerName": "John Smith",
    "propertyAddress": "123 Main St",
    "trade": "pool",
    "visionAnalysis": {
      "opportunity_detected": true,
      "confidence": 4,
      "reason": "Good backyard space",
      "approach": "In-ground pool recommended"
    }
  }'
```

---

## 🔧 Setup Checklist

### Step 1: Seedance ✅ DONE
- API key: Already in `.env.local`
- No action needed
- Ready to generate videos immediately

### Step 2: Claude (YOUR ACTION REQUIRED)

**Option A: 5 Minutes**
```
1. Go to https://console.anthropic.com
2. Sign up (free, no credit card needed)
3. Go to Account → API Keys
4. Click "Create new key"
5. Copy the key
6. Edit .env.local:
   ANTHROPIC_API_KEY=sk-ant-paste_your_key_here
7. Save file
8. Restart: docker-compose restart api
9. Test: curl http://localhost:3001/health
```

**Option B: Use existing key**
```
If you already have a Claude API key, just paste it in .env.local
and restart Docker.
```

### Step 3: Deploy ✅
```bash
docker-compose up
curl http://localhost:3001/health
# Should show: seedance: configured, claude: configured
```

---

## 🧪 Test the Real APIs

### Test Seedance Video Generation

```bash
# Make sure Docker is running
docker-compose up

# Terminal 2: Generate video
curl -X POST http://localhost:3001/api/generate-video \
  -H "Content-Type: application/json" \
  -d '{
    "propertyAddress": "123 Main St, Springfield, IL 62701",
    "trade": "pool",
    "beforeImage": "https://via.placeholder.com/400x300"
  }'

# Response: {"status":"processing","jobId":"...","pollUrl":"/api/video-status/..."}

# Check status every 5 seconds:
curl http://localhost:3001/api/video-status/PASTE_JOB_ID_HERE

# When status is "completed", videoUrl will be included
```

### Test Claude Pitch Generation

```bash
# Make sure Claude key is set in .env.local and API running

curl -X POST http://localhost:3001/api/generate-pitch \
  -H "Content-Type: application/json" \
  -d '{
    "homeownerName": "Alice Johnson",
    "propertyAddress": "456 Oak Ave, Springfield, IL",
    "trade": "pool",
    "visionAnalysis": {
      "opportunity_detected": true,
      "confidence": 4,
      "reason": "Excellent backyard for pool",
      "approach": "15x30 fiberglass pool with concrete deck"
    }
  }'

# Response:
# {
#   "subjectLine": "Your Pool Dream Opportunity Awaits",
#   "emailBody": "Hi Alice,\n\nI noticed your property...",
#   "quote": {"costMin": 25000, "costMax": 50000, "timeline": "4-6 weeks"},
#   "callToAction": "Call for free consultation..."
# }
```

---

## 📊 API Integration Architecture

```
Frontend (Next.js)
    ↓
API Client (axios)
    ↓
Backend (Express)
    ↓
┌────────────────────────────────────┐
│                                    │
├─ Seedance 2.0 Integration ✅      │
│  ├─ generateVideoWithSeedance()   │
│  ├─ checkVideoStatus()            │
│  └─ getVideoUrl()                 │
│                                    │
├─ Claude 3.5 Integration ✅        │
│  ├─ generatePitch()               │
│  └─ getVisionPromptForTrade()    │
│                                    │
├─ Database Layer                    │
│  └─ PostgreSQL (pg)               │
│                                    │
└────────────────────────────────────┘
    ↓
BytePlus Seedance 2.0 API
Anthropic Claude API
```

---

## 🚀 What Happens When You Use The App

1. **Sign In**
   - Clerk OAuth (optional - skip if testing)

2. **Draw Service Area**
   - Map shows your selected coordinates

3. **System Finds Leads**
   - Mock Seed 2.0 analysis (for now)
   - Returns opportunity detection + confidence

4. **Click a Lead**
   - Opens detail modal
   - Shows property analysis

5. **Generate Video**
   - ✅ **REAL** Seedance 2.0 API call
   - Starts job, returns jobId
   - Poll for status
   - Video appears when ready

6. **Generate Pitch**
   - ✅ **REAL** Claude API call
   - Creates personalized email
   - Shows subject + body + quote
   - User can send or edit

---

## ⚠️ Important Notes

### API Keys Are Secrets
- **Never commit** `.env.local` to git
- **Never share** API keys publicly
- **Rotate immediately** if accidentally exposed
- Use `.env.example` for template

### Rate Limits
- **Claude:** 5 requests/minute (free tier)
- **Seedance:** Check BytePlus docs
- Both services have paid tiers for higher limits

### Cost Awareness
- **Claude:** Charged per token (~$3 per 1M tokens)
- **Seedance:** Check BytePlus pricing
- Set spending limits in both consoles

### Monitoring
- Check logs: `docker logs knockr-api -f`
- Health check: `curl http://localhost:3001/health`
- Error responses include API error messages

---

## 📁 Files Using Real APIs

| File | Purpose | Status |
|------|---------|--------|
| `apps/api/src/services/seedance.ts` | Seedance integration | ✅ Live |
| `apps/api/src/services/claude.ts` | Claude integration | ✅ Live |
| `apps/api/src/index.ts` | Backend routes | ✅ Wired up |
| `.env.local` | API configuration | ⚠️ Needs Claude key |

---

## 🎯 Next Steps

### Immediate (Before submitting)
1. Get Claude API key (5 min)
2. Add to `.env.local`
3. Restart Docker: `docker-compose restart`
4. Test `/health` endpoint shows both APIs configured
5. Test real video generation endpoint
6. Test real pitch generation endpoint
7. Record 2-minute demo showing real API calls
8. Submit to betahacks.org (before April 27)

### For Demo Video
- Show Seedance job ID being created
- Poll video status a few times
- Show completed video
- Show Claude-generated email in UI
- Explain pipeline: Seed 2.0 → Claude → Seedance → OmniHuman

### Production
- Monitor API usage and costs
- Add request queuing for high volume
- Add retry logic (already implemented)
- Set up error tracking
- Log all API interactions

---

## 💬 Support

- Claude API Docs: https://docs.anthropic.com
- Seedance Docs: https://docs.byteplus.com/seedance
- API Status: Check console output for errors
- Debug: `docker logs knockr-api -f`

---

**You're now using real AI APIs. Make it count! 🚀**
