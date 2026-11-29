import { Pool } from "pg";

export const db = new Pool({
    // NEXT_PUBLIC_ (denyed)
  connectionString: process.env.DATABASE_URL,
});