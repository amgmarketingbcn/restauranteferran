import { spawnSync } from "node:child_process";

if (!process.env.DATABASE_URL) {
  console.info("[prebuild] DATABASE_URL is not set; skipping database migrations.");
  process.exit(0);
}

const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const result = spawnSync(npm, ["run", "db:migrate"], { stdio: "inherit" });

if (result.error) {
  console.error("[prebuild] Could not start database migrations.");
  process.exit(1);
}

process.exit(result.status ?? 1);
