import { defineConfig } from "drizzle-kit";

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;

export default defineConfig({
  dialect: "postgresql",
  schema: [
    "./lib/admin-schema.mts",
    "./lib/memorial-schema.mts",
    "./lib/sentencing-proposal-schema.mts",
    "./lib/hero-comment-schema.mts",
    "./lib/public-submission-rate-limit-schema.mts",
  ],
  out: "./drizzle",
  ...(url ? { dbCredentials: { url } } : {}),
});
