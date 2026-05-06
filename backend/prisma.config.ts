import { config as loadEnv } from "dotenv";
import { defineConfig } from "prisma/config";

// Ensure local `.env` wins over machine-level env vars.
loadEnv({ override: true });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "ts-node prisma/seed.ts",
  },
  datasource: {
    url: process.env["DATABASE_URL"] ?? "",
  },
});
