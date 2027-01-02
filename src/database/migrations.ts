// "db:generate": "drizzle-kit generate",
// "db:migrate": "drizzle-kit migrate",
// "db:studio": "drizzle-kit studio"

import { migrate } from "drizzle-orm/node-postgres/migrator";

import { db, pool } from "./client";

export const runMigrations = async () => {
  try {
    await migrate(db, {
      migrationsFolder: "./src/database/migrations",
    });

    console.log("Database migrations completed successfully.");
  } catch (error) {
    console.error("Database migration failed:", error);
    throw error;
  } finally {
    await pool.end();
  }
};
