import axios from "axios";

const CLAUDE_API_URL = "https://api.anthropic.com/v1/messages";
const CLAUDE_API_KEY = process.env.ANTHROPIC_API_KEY;
const CLAUDE_MODEL = "claude-3-5-sonnet-20241022";

if (!CLAUDE_API_KEY) {
  console.warn("⚠️ ANTHROPIC_API_KEY not set. Pitch generation will fail.");
}

export interface PitchGenerationRequest {
  homeownerName: string;
  propertyAddress: string;
  trade: string;
  visionAnalysis: {
    opportunity_detected: boolean;
    confidence: number;
    reason: string;
    approach: string;
  };
  workerProfile?: {
    trade: string;
    yearsExperience: number;
    serviceRadius: number;
    rateMin: number;
    rateMax: number;
  };
}

export interface PitchGenerationResponse {
  subjectLine: string;
  emailBody: string;
  quote: {
    costMin: number;
    costMax: number;
    timeline: string;
  };
  callToAction: string;
  error?: string;
}

/**
 * Generate personalized pitch using Claude
 * Creates subject line, email body, quote, and CTA
 */
export async function generatePitch(
  request: PitchGenerationRequest
): Promise<PitchGenerationResponse> {
  try {
    if (!CLAUDE_API_KEY) {
      throw new Error("ANTHROPIC_API_KEY not configured");
    }

    const worker = request.workerProfile || {
      trade: request.trade,
      yearsExperience: 10,
      serviceRadius: 25,
      rateMin: 25000,
      rateMax: 50000,
    };

    const systemPrompt = `You are an expert copywriter helping a ${request.trade} professional create personalized pitches to homeowners. 
Your goal is to create warm, professional emails that reference specific property details and explain why the homeowner needs this service.
Respond ONLY with valid JSON, no markdown, no code blocks.`;

    const userPrompt = `Generate a personalized pitch for this homeowner:

Homeowner: ${request.homeownerName}
Property: ${request.propertyAddress}
Trade: ${request.trade}
Years of Experience: ${worker.yearsExperience}

What we detected about their property:
- Opportunity: ${request.visionAnalysis.opportunity_detected ? "Yes" : "No"}
- Confidence: ${request.visionAnalysis.confidence}/5
- Details: ${request.visionAnalysis.reason}
- Recommended Approach: ${request.visionAnalysis.approach}

Service Rate Range: $${worker.rateMin.toLocaleString()} - $${worker.rateMax.toLocaleString()}

Create a JSON response with these exact fields (no markdown, just JSON):
{
  "subjectLine": "catchy subject line that references their property",
  "emailBody": "warm, professional email body (3-4 sentences) that explains why they need this service based on what you observed",
  "quote": {
    "costMin": number representing minimum cost,
    "costMax": number representing maximum cost,
    "timeline": "timeframe string like '4-6 weeks'"
  },
  "callToAction": "specific call to action with phone number or email"
}`;

    console.log(`📝 Claude: Generating pitch for ${request.homeownerName}...`);

    const response = await axios.post(
      CLAUDE_API_URL,
      {
        model: CLAUDE_MODEL,
        max_tokens: 1024,
        system: systemPrompt,
        messages: [
          {
            role: "user",
            content: userPrompt,
          },
        ],
      },
      {
        headers: {
          "x-api-key": CLAUDE_API_KEY,
          "anthropic-version": "2023-06-01",
          "content-type": "application/json",
        },
        timeout: 30000,
      }
    );

    const content = response.data.content[0];
    if (content.type !== "text") {
      throw new Error("Unexpected response type from Claude");
    }

    // Extract JSON from response (sometimes Claude wraps it in markdown)
    let jsonText = content.text.trim();
    if (jsonText.startsWith("```json")) {
      jsonText = jsonText.replace(/```json\n?/, "").replace(/\n?```/, "");
    } else if (jsonText.startsWith("```")) {
      jsonText = jsonText.replace(/```\n?/, "").replace(/\n?```/, "");
    }

    const parsed = JSON.parse(jsonText);

    console.log(`✓ Claude: Pitch generated for ${request.homeownerName}`);

    return {
      subjectLine: parsed.subjectLine,
      emailBody: parsed.emailBody,
      quote: {
        costMin: parsed.quote.costMin,
        costMax: parsed.quote.costMax,
        timeline: parsed.quote.timeline,
      },
      callToAction: parsed.callToAction,
    };
  } catch (error) {
    console.error("❌ Claude API error:", error);

    if (axios.isAxiosError(error)) {
      return {
        subjectLine: "",
        emailBody: "",
        quote: { costMin: 0, costMax: 0, timeline: "" },
        callToAction: "",
        error: error.response?.data?.message || error.message,
      };
    }

    return {
      subjectLine: "",
      emailBody: "",
      quote: { costMin: 0, costMax: 0, timeline: "" },
      callToAction: "",
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Generate vision analysis prompt for Seed 2.0
 * Returns a trade-specific prompt for property analysis
 */
export function getVisionPromptForTrade(trade: string): string {
  const prompts: { [key: string]: string } = {
    pool: `Analyze this property image for pool installation potential. Check for:
1. Backyard visible and accessible
2. Adequate space (minimum 400 sq ft clear area)
3. No obvious obstacles (trees, slopes, utilities)
4. Ground condition suitable for pools
5. Setback from house (minimum 10 feet)

Respond with JSON: {opportunity_detected: bool, confidence: 1-5, reason: string}`,

    roofer: `Analyze this property for roofing work. Check for:
1. Roof visible and condition assessable
2. Age (older roofs likely need replacement)
3. Visible damage or missing shingles
4. Roof pitch suitable for work
5. No major obstructions

Respond with JSON: {opportunity_detected: bool, confidence: 1-5, reason: string}`,

    landscaper: `Analyze this property for landscaping opportunities. Check for:
1. Yard visible
2. Overgrown vegetation or poor maintenance
3. Hardscape opportunities (patios, walkways)
4. Tree work potential
5. Overall curb appeal potential

Respond with JSON: {opportunity_detected: bool, confidence: 1-5, reason: string}`,

    driveway: `Analyze this property for driveway work. Check for:
1. Driveway visible
2. Cracks, potholes, or deterioration
3. Pavement condition (asphalt vs concrete)
4. Age assessment
5. Surrounding area suitable

Respond with JSON: {opportunity_detected: bool, confidence: 1-5, reason: string}`,
  };

  return prompts[trade.toLowerCase()] || prompts.pool;
}
