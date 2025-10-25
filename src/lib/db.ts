// src/lib/db.ts
import { Pool } from "pg";

declare global {
  // Prevent creating multiple pools in Next.js dev mode (hot reload)
  // eslint-disable-next-line no-var
  var _neonPool: Pool | undefined;
}

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("❌ DATABASE_URL is missing from .env.local");
}

// Use global pool for hot reload safety
export const pool: Pool =
  global._neonPool ||
  new Pool({
    connectionString,
    ssl: {
      rejectUnauthorized: false, // ✅ Required for Neon’s SSL connection
    },
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
  });

// Assign to global in dev mode
if (process.env.NODE_ENV !== "production") {
  global._neonPool = pool;
}

// Helper function for executing queries
export async function query(text: string, params?: any[]) {
  const client = await pool.connect();
  try {
    const result = await client.query(text, params);
    return result;
  } finally {
    client.release();
  }
}
