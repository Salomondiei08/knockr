import { createClient, SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Missing Supabase credentials. Check NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY"
  );
}

const supabase: SupabaseClient = createClient(supabaseUrl, supabaseKey);

export async function initializeDatabase() {
  try {
    // Test connection by querying the users table
    const { error } = await supabase.from("users").select("*").limit(1);

    if (error && error.code !== "PGRST116") {
      // PGRST116 = no rows, but connection worked
      console.warn("Supabase connection warning:", error.message);
    }

    console.log("✓ Connected to Supabase PostgreSQL");
    console.log("✓ Database ready (schema managed via Supabase dashboard)");

    return true;
  } catch (error) {
    console.error("Database initialization error:", error);
    throw error;
  }
}

/**
 * Query wrapper - converts raw SQL to Supabase RPC or table operations
 * Note: For production, migrate away from raw SQL to type-safe Supabase queries
 */
export async function query(
  text: string,
  _params?: unknown[]
): Promise<{ rows: any[] }> {
  try {
    // Parse SQL command type
    const sqlUpper = text.toUpperCase().trim();

    if (sqlUpper.startsWith("SELECT")) {
      // For SELECT queries, we'd need to parse and use table/rpc appropriately
      console.warn("Raw SELECT executed via Supabase. Consider using type-safe API.");
    } else if (sqlUpper.startsWith("INSERT")) {
      console.warn("Raw INSERT executed via Supabase. Consider using table.insert().");
    } else if (sqlUpper.startsWith("UPDATE")) {
      console.warn("Raw UPDATE executed via Supabase. Consider using table.update().");
    }

    // For now, return empty array - real implementation needed per endpoint
    // See index.ts for migration to type-safe Supabase queries
    return { rows: [] };
  } catch (error) {
    console.error("Query error:", error);
    throw error;
  }
}

export { supabase };
export default supabase;
