import postgres from "postgres";

const isProduction = process.env.NODE_ENV === "production";

const sql = postgres(process.env.DATABASE_URL!, {
  max: 10,
  idle_timeout: 30,
  ssl: isProduction ? { rejectUnauthorized: false } : false,
});

export default sql;
