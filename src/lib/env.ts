import { z } from "zod";

/**
 * Environment variable schema — validated once at build/runtime start.
 * A missing or invalid required variable fails the build immediately with a
 * clear message, instead of producing a broken page later.
 */

/** Full URL, or an empty string (empty = feature hidden until configured). */
const optionalUrl = z
  .string()
  .trim()
  .url("Must be a full URL starting with https://")
  .or(z.literal(""));

const envSchema = z.object({
  /** Brand name used across the site (logo text, footer, metadata, schema). */
  NEXT_PUBLIC_BRAND_NAME: z.string().trim().min(1, "Brand name is required"),

  /** Arabic brand name — falls back to the English brand name when empty. */
  NEXT_PUBLIC_BRAND_NAME_AR: z.string().trim().optional(),

  /** Social profile URLs — optional; empty string hides the link. */
  NEXT_PUBLIC_INSTAGRAM_URL: optionalUrl,
  NEXT_PUBLIC_FACEBOOK_URL: optionalUrl,
  NEXT_PUBLIC_THREADS_URL: optionalUrl,
  NEXT_PUBLIC_YOUTUBE_URL: optionalUrl,
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error(
    "❌ Invalid environment variables:",
    parsed.error.flatten().fieldErrors,
  );
  throw new Error(
    "Invalid environment variables. Fix your .env.local file (see .env.example).",
  );
}

export const env = parsed.data;

export type Env = typeof env;
