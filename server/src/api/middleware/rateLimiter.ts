import { TRPCError } from "@trpc/server";
import { middleware } from "../trpc";

// Rate limiter configuration
const RATE_LIMIT = 10; // requests per window
const WINDOW_MS = 60 * 1000; // 1 minute in milliseconds

// In-memory store for rate limiting
const rateLimitStore = new Map<string, Map<string, { count: number; resetTime: number }>>();

/**
 * Simple in-memory rate limiter middleware
 * @param procedureName - Name of the procedure being rate limited
 */
export const createRateLimiter = (procedureName: string) => {
  return middleware(async ({ ctx, next, path }) => {
    // Get client IP from the native Request object in context
    const req = (ctx as any).req as Request | undefined;
    const ip =
      req?.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req?.headers.get("x-real-ip") ||
      "unknown";

    if (!ip || ip === "unknown") {
      // If we can't determine IP, skip rate limiting
      return next();
    }

    // Initialize store for this IP if it doesn't exist
    if (!rateLimitStore.has(ip)) {
      rateLimitStore.set(ip, new Map());
    }

    const ipStore = rateLimitStore.get(ip)!;
    const now = Date.now();
    const windowKey = `${path}.${procedureName}`;

    let rateLimitData = ipStore.get(windowKey);

    if (!rateLimitData || rateLimitData.resetTime <= now) {
      rateLimitData = { count: 1, resetTime: now + WINDOW_MS };
      ipStore.set(windowKey, rateLimitData);
    } else {
      rateLimitData.count++;

      if (rateLimitData.count > RATE_LIMIT) {
        const retryAfter = Math.ceil((rateLimitData.resetTime - now) / 1000);
        throw new TRPCError({
          code: "TOO_MANY_REQUESTS",
          message: `Rate limit exceeded. Try again in ${retryAfter} seconds.`,
        });
      }
    }

    return next();
  });
};

/**
 * Cleanup function to remove expired entries (prevents memory leaks)
 */
export const cleanupRateLimitStore = () => {
  const now = Date.now();
  for (const [ip, ipStore] of rateLimitStore.entries()) {
    for (const [windowKey, data] of ipStore.entries()) {
      if (data.resetTime <= now) {
        ipStore.delete(windowKey);
      }
    }
    if (ipStore.size === 0) {
      rateLimitStore.delete(ip);
    }
  }
};

// Schedule periodic cleanup (every 5 minutes)
if (typeof setInterval !== "undefined") {
  setInterval(cleanupRateLimitStore, 5 * 60 * 1000);
}
