import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

// API call to analyze property with Seed 2.0
export async function analyzeProperty(streetViewImage: string, trade: string) {
  const response = await api.post("/api/analyze-property", {
    streetViewImage,
    trade,
  });
  return response.data;
}

// API call to generate video with Seedance
export async function generateVideo(
  propertyAddress: string,
  trade: string,
  beforeImage: string,
  afterDescription: string
) {
  const response = await api.post("/api/generate-video", {
    propertyAddress,
    trade,
    beforeImage,
    afterDescription,
  });
  return response.data;
}

// API call to generate pitch with Claude
export async function generatePitch(
  homeownerName: string,
  propertyAddress: string,
  trade: string,
  visionAnalysis: unknown
) {
  const response = await api.post("/api/generate-pitch", {
    homeownerName,
    propertyAddress,
    trade,
    visionAnalysis,
  });
  return response.data;
}

// Check video generation status
export async function checkVideoStatus(jobId: string) {
  const response = await api.get(`/api/video-status/${jobId}`);
  return response.data;
}

export default api;
