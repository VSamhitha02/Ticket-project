// scripts/testDb.js
const { Pool } = require("pg");

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("No DATABASE_URL found in env");
  process.exit(1);
}

const pool = new Pool({ connectionString });

(async () => {
  try {
    const r = await pool.query("SELECT now() as now");
    console.log("DB connected ok:", r.rows[0]);
    await pool.end();
    process.exit(0);
  } catch (e) {
    console.error("DB connect error:", e.message);
    console.error(e); 
    await pool.end().catch(()=>{});
    process.exit(1);
  }
})();
