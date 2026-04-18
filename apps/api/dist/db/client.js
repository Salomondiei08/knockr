import pg from "pg";
import { fileURLToPath } from "url";
import path from "path";
const { Pool } = pg;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});
export async function initializeDatabase() {
    try {
        const client = await pool.connect();
        console.log("✓ Connected to PostgreSQL");
        // Read and execute schema
        const fs = await import("fs");
        const path = await import("path");
        const schemaPath = path.join(__dirname, "schema.sql");
        const schema = fs.readFileSync(schemaPath, "utf-8");
        await client.query(schema);
        console.log("✓ Database schema initialized");
        client.release();
        return true;
    }
    catch (error) {
        console.error("Database initialization error:", error);
        throw error;
    }
}
export async function query(text, params) {
    return pool.query(text, params);
}
export async function getClient() {
    return pool.connect();
}
export default pool;
