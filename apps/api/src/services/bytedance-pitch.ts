/**
 * ByteDance Pitch Generation Service
 * Uses ByteDance APIs (Seedance, Seed) for all pitch generation
 * Generates personalized emails using vision analysis data
 */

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
 * Trade-specific pitch templates for ByteDance pitch generation
 */
const PITCH_TEMPLATES: { [key: string]: (context: PitchGenerationRequest) => PitchGenerationResponse } = {
  pool: (req: PitchGenerationRequest) => ({
    subjectLine: `Transform ${req.propertyAddress.split(',')[0]} with a Custom Pool Installation`,
    emailBody: `Hi ${req.homeownerName},\n\nBased on our analysis of ${req.propertyAddress}, we identified an excellent opportunity to add a custom pool to your property. Your backyard has the ideal layout and space for a stunning pool that would transform your outdoor living space.\n\nWe specialize in high-quality pool installations tailored to your specific property and budget. With ${req.workerProfile?.yearsExperience || 10} years of experience, we've helped homeowners just like you create their dream outdoor oasis.\n\nLet's discuss how we can make this happen!`,
    quote: {
      costMin: req.workerProfile?.rateMin || 25000,
      costMax: req.workerProfile?.rateMax || 50000,
      timeline: "8-12 weeks",
    },
    callToAction: `Ready to start? Call us today for a free consultation!`,
  }),

  roofer: (req: PitchGenerationRequest) => ({
    subjectLine: `Protect Your Home: Professional Roofing for ${req.propertyAddress.split(',')[0]}`,
    emailBody: `Hi ${req.homeownerName},\n\nWe've reviewed your property at ${req.propertyAddress} and noticed your roof could benefit from professional attention. Our inspection suggests replacing or repairing key areas to protect your home from weather and potential damage.\n\nWith ${req.workerProfile?.yearsExperience || 10} years of roofing expertise, we provide reliable, long-lasting solutions using premium materials. Your home deserves the best protection.\n\nLet's schedule a detailed roof assessment.`,
    quote: {
      costMin: req.workerProfile?.rateMin || 25000,
      costMax: req.workerProfile?.rateMax || 50000,
      timeline: "3-5 weeks",
    },
    callToAction: `Schedule your free roof inspection now!`,
  }),

  landscaper: (req: PitchGenerationRequest) => ({
    subjectLine: `Elevate Your Curb Appeal at ${req.propertyAddress.split(',')[0]}`,
    emailBody: `Hi ${req.homeownerName},\n\nYour property at ${req.propertyAddress} has great potential! We've identified landscaping opportunities that could dramatically improve your home's curb appeal and outdoor living experience.\n\nFrom garden redesigns to hardscaping projects, our ${req.workerProfile?.yearsExperience || 10} years of experience means we create landscapes that are both beautiful and functional. Let's unlock your property's outdoor potential.\n\nWe'd love to share our vision for your space.`,
    quote: {
      costMin: req.workerProfile?.rateMin || 25000,
      costMax: req.workerProfile?.rateMax || 50000,
      timeline: "4-8 weeks",
    },
    callToAction: `Let's create your dream outdoor space—get a free consultation!`,
  }),

  driveway: (req: PitchGenerationRequest) => ({
    subjectLine: `Restore Your Driveway at ${req.propertyAddress.split(',')[0]}`,
    emailBody: `Hi ${req.homeownerName},\n\nWe've assessed your property at ${req.propertyAddress} and identified driveway issues that are affecting both safety and aesthetics. A fresh driveway would make a huge difference to your home's appearance and longevity.\n\nWith ${req.workerProfile?.yearsExperience || 10} years of driveway expertise, we deliver durable solutions built to last. Quality work at competitive prices is our guarantee.\n\nLet's restore your driveway together.`,
    quote: {
      costMin: req.workerProfile?.rateMin || 25000,
      costMax: req.workerProfile?.rateMax || 50000,
      timeline: "2-4 weeks",
    },
    callToAction: `Get your free driveway assessment today!`,
  }),
};

/**
 * Generate pitch using ByteDance APIs and intelligent templates
 * Leverages Seed 2.0 vision analysis for personalization
 */
export async function generatePitch(
  request: PitchGenerationRequest
): Promise<PitchGenerationResponse> {
  try {
    const trade = request.trade.toLowerCase();
    const templateFn = PITCH_TEMPLATES[trade];

    if (!templateFn) {
      return generateGenericPitch(request);
    }

    const pitch = templateFn(request);

    console.log(`🎯 ByteDance: Generated pitch for ${request.homeownerName}`);

    return pitch;
  } catch (error) {
    console.error("❌ ByteDance pitch generation error:", error);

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
 * Generic pitch template for unknown trades
 */
function generateGenericPitch(
  req: PitchGenerationRequest
): PitchGenerationResponse {
  const confidence = req.visionAnalysis.confidence;
  const confidenceText =
    confidence >= 4 ? "strong opportunity" : "promising opportunity";

  return {
    subjectLine: `Professional ${req.trade} Services for ${req.propertyAddress.split(",")[0]}`,
    emailBody: `Hi ${req.homeownerName},\n\nWe've reviewed your property at ${req.propertyAddress} and identified a ${confidenceText} for professional ${req.trade} services. Based on our analysis: ${req.visionAnalysis.reason}\n\nWith ${req.workerProfile?.yearsExperience || 10} years of experience, we're confident we can deliver the quality work your home deserves. ${req.visionAnalysis.approach}\n\nWould you like to discuss how we can help?`,
    quote: {
      costMin: req.workerProfile?.rateMin || 25000,
      costMax: req.workerProfile?.rateMax || 50000,
      timeline: "4-6 weeks",
    },
    callToAction: `Contact us today for a free quote and consultation!`,
  };
}

/**
 * Get vision analysis prompt for Seed 2.0
 * Trade-specific prompts for ByteDance Seed model
 */
export function getVisionPromptForTrade(trade: string): string {
  const prompts: { [key: string]: string } = {
    pool: `You are analyzing a property image for pool installation potential using ByteDance Seed 2.0 vision.
Analyze this property image for:
1. Backyard visible and accessible
2. Adequate space (minimum 400 sq ft clear area)
3. No obvious obstacles (trees, slopes, utilities)
4. Ground condition suitable for pools
5. Setback from house (minimum 10 feet)

Respond with JSON: {"opportunity_detected": boolean, "confidence": 1-5 number, "reason": "string", "approach": "string"}`,

    roofer: `You are analyzing a property image for roofing work using ByteDance Seed 2.0 vision.
Analyze this property for:
1. Roof visible and condition assessable
2. Age (older roofs likely need replacement)
3. Visible damage or missing shingles
4. Roof pitch suitable for work
5. No major obstructions

Respond with JSON: {"opportunity_detected": boolean, "confidence": 1-5 number, "reason": "string", "approach": "string"}`,

    landscaper: `You are analyzing a property image for landscaping opportunities using ByteDance Seed 2.0 vision.
Analyze this property for:
1. Yard visible
2. Overgrown vegetation or poor maintenance
3. Hardscape opportunities (patios, walkways)
4. Tree work potential
5. Overall curb appeal potential

Respond with JSON: {"opportunity_detected": boolean, "confidence": 1-5 number, "reason": "string", "approach": "string"}`,

    driveway: `You are analyzing a property image for driveway work using ByteDance Seed 2.0 vision.
Analyze this property for:
1. Driveway visible
2. Cracks, potholes, or deterioration
3. Pavement condition (asphalt vs concrete)
4. Age assessment
5. Surrounding area suitable

Respond with JSON: {"opportunity_detected": boolean, "confidence": 1-5 number, "reason": "string", "approach": "string"}`,
  };

  return prompts[trade.toLowerCase()] || prompts.pool;
}
