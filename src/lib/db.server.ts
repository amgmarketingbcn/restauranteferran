import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "../../drizzle/schema";

let database: ReturnType<typeof drizzle> | undefined;

export function getDatabase() {
  if (database) return database;

  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not configured");

  const client = postgres(url, {
    max: 5,
    idle_timeout: 20,
    connect_timeout: 10,
    ssl: process.env.DATABASE_SSL === "true" ? "require" : undefined,
    prepare: false,
  });
  database = drizzle(client, { schema });
  return database;
}
