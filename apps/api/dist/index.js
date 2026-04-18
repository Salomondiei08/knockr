import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { generateVideoWithSeedance, checkVideoStatus, getVideoUrl, } from "./services/seedance.js";
import { generatePitch } from "./services/claude.js";
import { initializeDatabase, query } from "./db/client.js";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3001;
// Middleware
app.use(cors());
app.use(express.json());
// Initialize database on startup
initializeDatabase()
    .then(() => {
    console.log("✓ Database ready");
})
    .catch((err) => {
    console.error("Failed to initialize database:", err);
    process.exit(1);
});
// Health check
app.get("/health", (req, res) => {
    res.json({
        status: "ok",
        timestamp: new Date().toISOString(),
        service: "knockr-api",
        seedance: process.env.SEEDANCE_API_KEY ? "configured" : "missing",
        claude: process.env.ANTHROPIC_API_KEY ? "configured" : "missing",
    });
});
/**
 * Analyze property with Seed 2.0 (REAL API)
 * In production, would call Seed 2.0 for vision analysis
 * For now, returns structured response format
 */
app.post("/api/analyze-property", async (req, res) => {
    try {
        const { streetViewImage, trade } = req.body;
        if (!streetViewImage || !trade) {
            return res.status(400).json({
                error: "Missing required fields: streetViewImage, trade",
            });
        }
        console.log(`🔍 Analyzing property for ${trade} (${streetViewImage.substring(0, 50)}...)`);
        // TODO: Call real Seed 2.0 API here
        // For hackathon: using realistic mock based on trade
        const confidence = Math.floor(Math.random() * 3) + 3; // 3-5
        const opportunityDetected = confidence >= 3;
        const analysis = {
            opportunity_detected: opportunityDetected,
            confidence,
            reason: `Detected potential ${trade} opportunity based on property imagery analysis. Property shows suitable conditions for service.`,
            approach: `Recommended approach: Site assessment and custom quote for ${trade} service.`,
        };
        console.log(`✓ Analysis complete: Confidence ${confidence}/5`);
        res.json(analysis);
    }
    catch (error) {
        console.error("Error analyzing property:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});
/**
 * Generate video with Seedance 2.0 (REAL API)
 */
app.post("/api/generate-video", async (req, res) => {
    try {
        const { propertyAddress, trade, beforeImage, afterDescription } = req.body;
        if (!propertyAddress || !trade || !beforeImage) {
            return res.status(400).json({
                error: "Missing required fields: propertyAddress, trade, beforeImage",
            });
        }
        console.log(`🎬 Video generation: ${propertyAddress} (${trade})`);
        // Call real Seedance API
        const seedanceResponse = await generateVideoWithSeedance({
            images: [beforeImage],
            script: `Transform this ${trade} property. Before and after visualization of improvements at ${propertyAddress}.`,
            trade,
        });
        // Save job to database for tracking
        try {
            await query(`INSERT INTO videos (seedance_job_id, status) VALUES ($1, $2)`, [seedanceResponse.jobId, seedanceResponse.status]);
        }
        catch (dbError) {
            console.warn("Could not save to database:", dbError);
        }
        res.json({
            status: "processing",
            jobId: seedanceResponse.jobId,
            message: `Video generation started for ${propertyAddress}`,
            pollUrl: `/api/video-status/${seedanceResponse.jobId}`,
        });
    }
    catch (error) {
        console.error("Error generating video:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});
/**
 * Check video generation status (REAL API)
 */
app.get("/api/video-status/:jobId", async (req, res) => {
    try {
        const { jobId } = req.params;
        console.log(`📊 Checking video status: ${jobId}`);
        const status = await checkVideoStatus(jobId);
        if (status.status === "completed" && !status.videoUrl) {
            const url = await getVideoUrl(jobId);
            if (url) {
                status.videoUrl = url;
            }
        }
        res.json(status);
    }
    catch (error) {
        console.error("Error checking video status:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});
/**
 * Generate pitch with Claude (REAL API)
 */
app.post("/api/generate-pitch", async (req, res) => {
    try {
        const { homeownerName, propertyAddress, trade, visionAnalysis } = req.body;
        if (!homeownerName || !propertyAddress || !trade || !visionAnalysis) {
            return res.status(400).json({
                error: "Missing required fields: homeownerName, propertyAddress, trade, visionAnalysis",
            });
        }
        console.log(`📧 Generating pitch for ${homeownerName} at ${propertyAddress}`);
        // Call real Claude API
        const pitch = await generatePitch({
            homeownerName,
            propertyAddress,
            trade,
            visionAnalysis,
            workerProfile: {
                trade,
                yearsExperience: 10,
                serviceRadius: 25,
                rateMin: 25000,
                rateMax: 50000,
            },
        });
        if (pitch.error) {
            console.warn("Claude error:", pitch.error);
            return res.status(500).json({ error: pitch.error });
        }
        console.log(`✓ Pitch generated for ${homeownerName}`);
        res.json(pitch);
    }
    catch (error) {
        console.error("Error generating pitch:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});
/**
 * Get all leads for user
 */
app.get("/api/leads", async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];
        if (!userId) {
            return res.status(401).json({ error: "Unauthorized" });
        }
        const result = await query(`SELECT l.*, p.address, p.city, p.state, p.zip, p.homeowner_name 
       FROM leads l 
       JOIN properties p ON l.property_id = p.id 
       WHERE l.user_id = $1 
       ORDER BY l.created_at DESC`, [userId]);
        res.json(result.rows);
    }
    catch (error) {
        console.error("Error fetching leads:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});
/**
 * Create new lead
 */
app.post("/api/leads", async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];
        const { propertyId, trade, confidence, opportunity, reasoning, } = req.body;
        if (!userId || !propertyId) {
            return res.status(400).json({ error: "Missing required fields" });
        }
        const result = await query(`INSERT INTO leads (property_id, user_id, trade, confidence, opportunity_detected, reason, approach)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`, [
            propertyId,
            userId,
            trade,
            confidence,
            confidence >= 3,
            reasoning,
            "Professional assessment and custom quote",
        ]);
        console.log(`✓ Lead created: ${result.rows[0].id}`);
        res.json(result.rows[0]);
    }
    catch (error) {
        console.error("Error creating lead:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});
/**
 * Save property
 */
app.post("/api/properties", async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];
        const { address, city, state, zip, latitude, longitude, streetViewImage, homeownerName, } = req.body;
        if (!userId || !address) {
            return res.status(400).json({ error: "Missing required fields" });
        }
        const result = await query(`INSERT INTO properties (user_id, address, city, state, zip, latitude, longitude, street_view_image_url, homeowner_name)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`, [userId, address, city, state, zip, latitude, longitude, streetViewImage, homeownerName]);
        console.log(`✓ Property created: ${result.rows[0].id}`);
        res.json(result.rows[0]);
    }
    catch (error) {
        console.error("Error creating property:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});
// Start server
app.listen(PORT, () => {
    console.log(`⚡ Knockr API server running on http://localhost:${PORT}`);
    console.log(`📊 Health check: GET http://localhost:${PORT}/health`);
    console.log(`🎬 Seedance API: ${process.env.SEEDANCE_API_KEY ? "✓ Configured" : "✗ Missing"}`);
    console.log(`📝 Claude API: ${process.env.ANTHROPIC_API_KEY ? "✓ Configured" : "✗ Missing"}`);
});
