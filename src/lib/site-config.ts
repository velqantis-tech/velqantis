import { env } from "./env";
import { BASE_URL, IS_PLACEHOLDER_DOMAIN, NAP } from "./constants";

/** Returns the URL, or undefined when the value is an empty string. */
function socialUrl(value: string): string | undefined {
  return value.trim() === "" ? undefined : value.trim();
}

/**
 * Single source of truth for site-wide configuration.
 * Combines validated environment variables (brand + social links) with
 * hardcoded constants (canonical URL, NAP).
 */
export const siteConfig = {
  brandName: env.NEXT_PUBLIC_BRAND_NAME,
  brandNameAr: env.NEXT_PUBLIC_BRAND_NAME_AR?.trim() || env.NEXT_PUBLIC_BRAND_NAME,
  baseUrl: BASE_URL,
  isPlaceholderDomain: IS_PLACEHOLDER_DOMAIN,
  nap: NAP,
  social: {
    instagram: socialUrl(env.NEXT_PUBLIC_INSTAGRAM_URL),
    facebook: socialUrl(env.NEXT_PUBLIC_FACEBOOK_URL),
    threads: socialUrl(env.NEXT_PUBLIC_THREADS_URL),
    youtube: socialUrl(env.NEXT_PUBLIC_YOUTUBE_URL),
  },
} as const;

export type SiteConfig = typeof siteConfig;
