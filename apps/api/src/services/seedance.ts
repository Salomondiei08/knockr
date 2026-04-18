import axios from "axios";

const SEEDANCE_API_BASE = "https://api.byteplus.com/v1";
const SEEDANCE_API_KEY = process.env.SEEDANCE_API_KEY;

if (!SEEDANCE_API_KEY) {
  console.warn("⚠️ SEEDANCE_API_KEY not set. Video generation will fail.");
}

export interface SeedanceGenerateVideoRequest {
  images: string[];
  script: string;
  trade: string;
}

export interface SeedanceGenerateVideoResponse {
  jobId: string;
  status: string;
  videoUrl?: string;
  error?: string;
}

/**
 * Generate video using Seedance 2.0
 * Calls BytePlus Seedance API with before/after images and script
 */
export async function generateVideoWithSeedance(
  request: SeedanceGenerateVideoRequest
): Promise<SeedanceGenerateVideoResponse> {
  try {
    if (!SEEDANCE_API_KEY) {
      throw new Error("SEEDANCE_API_KEY not configured");
    }

    console.log(`🎬 Seedance: Generating ${request.trade} video...`);

    const response = await axios.post(
      `${SEEDANCE_API_BASE}/video/generate`,
      {
        images: request.images,
        script: request.script,
        template: `knockr_${request.trade}`,
        quality: "high",
        format: "mp4",
        duration: 60,
      },
      {
        headers: {
          Authorization: `Bearer ${SEEDANCE_API_KEY}`,
          "Content-Type": "application/json",
          "X-Request-ID": `knockr_${Date.now()}`,
        },
        timeout: 30000,
      }
    );

    console.log(`✓ Seedance: Job started - ${response.data.jobId}`);

    return {
      jobId: response.data.jobId,
      status: response.data.status || "processing",
      videoUrl: response.data.videoUrl,
    };
  } catch (error) {
    console.error("❌ Seedance API error:", error);

    if (axios.isAxiosError(error)) {
      return {
        jobId: `error_${Date.now()}`,
        status: "error",
        error: error.response?.data?.message || error.message,
      };
    }

    return {
      jobId: `error_${Date.now()}`,
      status: "error",
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Check video generation status
 * Poll Seedance API for job completion
 */
export async function checkVideoStatus(
  jobId: string
): Promise<SeedanceGenerateVideoResponse> {
  try {
    if (!SEEDANCE_API_KEY) {
      throw new Error("SEEDANCE_API_KEY not configured");
    }

    const response = await axios.get(
      `${SEEDANCE_API_BASE}/video/status/${jobId}`,
      {
        headers: {
          Authorization: `Bearer ${SEEDANCE_API_KEY}`,
        },
        timeout: 10000,
      }
    );

    console.log(`📊 Seedance: Job ${jobId} - ${response.data.status}`);

    return {
      jobId: response.data.jobId,
      status: response.data.status,
      videoUrl: response.data.videoUrl,
    };
  } catch (error) {
    console.error("❌ Seedance status check error:", error);

    return {
      jobId,
      status: "error",
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Get video download URL (once complete)
 */
export async function getVideoUrl(jobId: string): Promise<string | null> {
  try {
    const status = await checkVideoStatus(jobId);

    if (status.status === "completed" && status.videoUrl) {
      return status.videoUrl;
    }

    return null;
  } catch (error) {
    console.error("Error getting video URL:", error);
    return null;
  }
}
