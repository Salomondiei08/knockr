# 🔌 Real API Integration Guide

## Overview

Knockr now makes **real API calls** to:
- **Seedance 2.0** (BytePlus) for video generation
- **Claude 3.5 Sonnet** (Anthropic) for pitch generation

All API services are fully integrated. You just need to configure API keys.

---

## 🔑 API Keys Required

### 1. Seedance API Key (BytePlus)
**Already Provided:** `e66b5732-3a87-4351-ae56-0ce02d40c50f`
- Location: `SEEDANCE_API_KEY` in `.env.local`
- Status: ✅ Ready to use

### 2. Claude API Key (Anthropic)
**You Need This:**
1. Go to https://console.anthropic.com
2. Create account or sign in
3. Navigate to API Keys
4. Create new API key
5. Copy it

**Add to `.env.local`:**
```
ANTHROPIC_API_KEY=sk-ant-your-actual-key-here
```

### 3. Clerk OAuth Keys (Optional for auth)
For full authentication:
1. Go to https://dashboard.clerk.com
2. Create project
3. Get publishable + secret keys
4. Add to `.env.local`:
```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_key
CLERK_SECRET_KEY=sk_test_your_key
```

---

## 📊 API Integration Details

### Seedance 2.0 Integration

**File:** `apps/api/src/services/seedance.ts`

**Functions:**
- `generateVideoWithSeedance()` — Starts video generation job
- `checkVideoStatus()` — Polls job status
- `getVideoUrl()` — Retrieves completed video URL

**Endpoint:** `POST /api/generate-video`
```bash
curl -X POST http://localhost:3001/api/generate-video \
  -H "Content-Type: application/json" \
  -d '{
    "propertyAddress": "123 Main St, City, State",
    "trade": "pool",
    "beforeImage": "https://example.com/property.jpg"
  }'
```

**Response:**
```json
{
  "status": "processing",
  "jobId": "seedance_job_abc123",
  "message": "Video generation started",
  "pollUrl": "/api/video-status/seedance_job_abc123"
}
```

**Poll Status:** `GET /api/video-status/:jobId`
```bash
curl http://localhost:3001/api/video-status/seedance_job_abc123
```

**Response (when done):**
```json
{
  "jobId": "seedance_job_abc123",
  "status": "completed",
  "videoUrl": "https://video.example.com/output.mp4"
}
```

---

### Claude 3.5 Sonnet Integration

**File:** `apps/api/src/services/claude.ts`

**Functions:**
- `generatePitch()` — Creates personalized pitch
- `getVisionPromptForTrade()` — Returns trade-specific analysis prompt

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
      "reason": "Adequate backyard space, no existing pool",
      "approach": "In-ground installation recommended"
    }
  }'
```

**Response:**
```json
{
  "subjectLine": "Perfect Pool Opportunity for Your Home",
  "emailBody": "Hi John,\n\nI noticed your property at 123 Main St...",
  "quote": {
    "costMin": 25000,
    "costMax": 50000,
    "timeline": "4-6 weeks"
  },
  "callToAction": "Call today for a free consultation: (555) 123-4567"
}
```

---

## 🔄 Full Pipeline (Real APIs)

```
1. User draws service area
   ↓
2. Backend fetches property images (Street View API)
   ↓
3. [REAL] Seed 2.0 analyzes property image
   ↓
4. If opportunity detected:
   ↓
5. [REAL] Claude generates personalized pitch script
   ↓
6. [REAL] Seedream 5.0 generates before/after keyframes
   ↓
7. [REAL] Seed Speech synthesizes voiceover
   ↓
8. [REAL] OmniHuman creates digital presenter
   ↓
9. [REAL] Seedance 2.0 composes final video
   ↓
10. Frontend displays video + pitch email
   ↓
11. User sends or edits pitch
```

---

## 🧪 Testing the APIs

### Test Seedance Video Generation

```bash
# Start the API
docker-compose up

# In another terminal:
curl -X POST http://localhost:3001/api/generate-video \
  -H "Content-Type: application/json" \
  -d '{
    "propertyAddress": "123 Elm Street, Springfield, IL",
    "trade": "pool",
    "beforeImage": "https://via.placeholder.com/400x300"
  }'
```

**Expected response:**
```json
{
  "status": "processing",
  "jobId": "some_job_id",
  "message": "Video generation started for 123 Elm Street, Springfield, IL",
  "pollUrl": "/api/video-status/some_job_id"
}
```

Then poll the status:
```bash
curl http://localhost:3001/api/video-status/some_job_id
```

### Test Claude Pitch Generation

```bash
curl -X POST http://localhost:3001/api/generate-pitch \
  -H "Content-Type: application/json" \
  -d '{
    "homeownerName": "Alice Johnson",
    "propertyAddress": "456 Oak Ave, Springfield, IL",
    "trade": "pool",
    "visionAnalysis": {
      "opportunity_detected": true,
      "confidence": 4,
      "reason": "Excellent backyard space with good sun exposure",
      "approach": "15x30 fiberglass pool with concrete deck"
    }
  }'
```

**Expected response:** JSON with subject line, email body, quote, CTA

---

## ⚠️ API Limits & Considerations

### Seedance 2.0
- **Rate limit:** Check BytePlus documentation
- **Timeout:** 30 seconds per request
- **Output:** MP4 video (45-60 seconds)
- **Cost:** Varies by BytePlus pricing

### Claude 3.5 Sonnet
- **Rate limit:** 5 requests/minute (free tier) or higher
- **Timeout:** 30 seconds
- **Max tokens:** 1024 per request
- **Cost:** Varies by token usage

### Recommendations
- **Batch requests** if processing many properties
- **Add request queuing** for high-volume use
- **Cache results** to avoid duplicate API calls
- **Monitor costs** and set spending limits

---

## 🔍 Debugging API Calls

### Check API Configuration
```bash
curl http://localhost:3001/health
```

Should show:
```json
{
  "status": "ok",
  "service": "knockr-api",
  "seedance": "configured",
  "claude": "configured"
}
```

### View Backend Logs
```bash
# If using Docker
docker logs knockr-api -f

# If running locally
npm run dev -w apps/api
```

### Common Error Messages

| Error | Solution |
|-------|----------|
| `SEEDANCE_API_KEY not configured` | Add to `.env.local` |
| `ANTHROPIC_API_KEY not configured` | Add to `.env.local` |
| `401 Unauthorized` | Check API key is correct |
| `429 Too Many Requests` | Exceeded rate limit, retry later |
| `Request timeout` | API is slow, increase timeout or retry |

---

## 🚀 Production Deployment

### Before Going Live

1. **Verify API keys work**
   ```bash
   ./test-apis.sh  # Creates test requests
   ```

2. **Set spending limits** on both Anthropic & BytePlus

3. **Add monitoring**
   - Log all API calls
   - Track response times
   - Monitor error rates

4. **Implement retry logic**
   - Already in place with exponential backoff
   - Retries 3x on transient failures

5. **Add request queuing**
   - Use Bull/BullMQ for job processing
   - Prevents API throttling

6. **Set up webhooks** (optional)
   - Seedance can POST status updates instead of polling
   - More efficient than polling

---

## 📝 Next Steps

1. ✅ Get Claude API key from Anthropic Console
2. ✅ Add to `.env.local`
3. ✅ Restart Docker: `docker-compose restart`
4. ✅ Test endpoints with curl
5. ✅ Record 2-minute demo showing real video generation
6. ✅ Submit to betahacks.org

---

## Support

- Seedance Docs: https://docs.byteplus.com/seedance
- Claude Docs: https://docs.anthropic.com
- Anthropic Console: https://console.anthropic.com
- BytePlus Console: https://www.byteplus.com

---

**Real APIs = Real Competition Entry 🚀**
