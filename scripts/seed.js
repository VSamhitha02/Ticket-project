// scripts/seedTickets.js
const { Pool } = require("pg");
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function main() {
  try {
    await pool.query(`
      INSERT INTO tickets (id, name, description, price, available)
      VALUES
        (gen_random_uuid()::text, 'Lucky Draw A', 'Small run — 100 tickets', 100, 100),
        (gen_random_uuid()::text, 'Lucky Draw B', 'Medium run — 50 tickets', 200, 50)
      ;
    `);
    console.log("Seeded tickets");
  } catch (e) {
    console.error("Seed error:", e.message || e);
  } finally {
    await pool.end();
  }
}

main();
