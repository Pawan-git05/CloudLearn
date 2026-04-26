import { TRPCError } from '@trpc/server';

interface RateLimitRecord {
  count: number;
  resetTime: number;
}

class InMemoryRateLimiter {
  private readonly limits: Map<string, RateLimitRecord> = new Map();
  private readonly windowMs: number; // Time window in milliseconds
  private readonly maxRequests: number; // Max requests per window

  constructor(windowMs: number = 60 * 1000, maxRequests: number = 10) { // 1 minute, 10 requests
    this.windowMs = windowMs;
    this.maxRequests = maxRequests;
  }

  /**
   * Check if the request is within the rate limit
   * @param identifier Unique identifier for the client (typically IP address)
   * @returns true if allowed, throws TRPCError if rate limited
   */
  public check(identifier: string): { allowed: boolean; remaining: number; resetTime: number } {
    const now = Date.now();
    const record = this.limits.get(identifier);

    // If no record exists, create a new one
    if (!record) {
      this.limits.set(identifier, {
        count: 1,
        resetTime: now + this.windowMs
      });
      
      return {
        allowed: true,
        remaining: this.maxRequests - 1,
        resetTime: now + this.windowMs
      };
    }

    // If the window has expired, reset the counter
    if (now > record.resetTime) {
      this.limits.set(identifier, {
        count: 1,
        resetTime: now + this.windowMs
      });
      
      return {
        allowed: true,
        remaining: this.maxRequests - 1,
        resetTime: now + this.windowMs
      };
    }

    // Check if the limit is exceeded
    if (record.count >= this.maxRequests) {
      return {
        allowed: false,
        remaining: 0,
        resetTime: record.resetTime
      };
    }

    // Increment the count and return
    this.limits.set(identifier, {
      count: record.count + 1,
      resetTime: record.resetTime
    });

    return {
      allowed: true,
      remaining: this.maxRequests - (record.count + 1),
      resetTime: record.resetTime
    };
  }

  /**
   * Middleware function for tRPC that applies rate limiting
   * @param windowMs Time window in milliseconds (optional, defaults to 1 minute)
   * @param maxRequests Max requests per window (optional, defaults to 10)
   */
  public createMiddleware(windowMs?: number, maxRequests?: number) {
    const effectiveWindowMs = windowMs ?? this.windowMs;
    const effectiveMaxRequests = maxRequests ?? this.maxRequests;

    return async ({ ctx }: { ctx: any }) => {
      const ip = ctx.req?.headers?.['x-forwarded-for'] || 
                 ctx.req?.socket?.remoteAddress || 
                 ctx.res?.req?.connection?.remoteAddress ||
                 ctx.ip ||
                 'unknown';
      
      const identifier = typeof ip === 'string' ? ip : ip.join(',') || 'unknown';
      
      const result = this.check(identifier);
      
      if (!result.allowed) {
        throw new TRPCError({
          code: 'TOO_MANY_REQUESTS',
          message: `Rate limit exceeded. Try again in ${Math.ceil((result.resetTime - Date.now()) / 1000)} seconds.`,
        });
      }

      // Add rate limit info to context for potential use in resolvers
      ctx.rateLimitInfo = {
        remaining: result.remaining,
        resetTime: result.resetTime
      };
    };
  }

  /**
   * Clean up expired records periodically to prevent memory leaks
   * Note: In serverless environments, this won't persist across invocations
   */
  public cleanup(): void {
    const now = Date.now();
    for (const [key, record] of this.limits.entries()) {
      if (now > record.resetTime) {
        this.limits.delete(key);
      }
    }
  }
}

// Create a shared instance with default settings (10 requests per minute)
export const rateLimiter = new InMemoryRateLimiter();

// Specific rate limiters for different use cases
export const loginRateLimiter = new InMemoryRateLimiter(60 * 1000, 5); // 5 login attempts per minute
export const paymentRateLimiter = new InMemoryRateLimiter(60 * 1000, 10); // 10 payment requests per minute
export const quizRateLimiter = new InMemoryRateLimiter(60 * 1000, 20); // 20 quiz submissions per minute

// Helper function to get client IP in a serverless-friendly way
export function getClientIp(req: any): string {
  // Check various headers that proxies/middlewares might set
  const forwarded = req?.headers?.['x-forwarded-for'];
  if (forwarded) {
    return Array.isArray(forwarded) ? forwarded[0] : forwarded.split(',')[0].trim();
  }
  
  // Fallback to other possible IP sources
  return req?.socket?.remoteAddress || 
         req?.connection?.remoteAddress || 
         req?.rawHeaders?.['x-real-ip'] ||
         'unknown';
}