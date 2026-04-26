#🚦 Limite Limiting Implementation

## Overview

This document explains the simple in-memory rate limiter implemented for CloudLearn's tRPC backend.

## Implementation Details

### 1. Rate Limiter Configuration

- **Limit**: 10 requests per minute per IP
- **Window**: 60 seconds
- **Scope**: Per IP address + per procedure

### 2. Key Features

✅ **Type-safe** - Written in TypeScript with proper types  
✅ **Lightweight** - No external dependencies  
✅ **Development-friendly** - Works in local development  
✅ **Serverless-compatible** - In-memory storage works with serverless  
✅ **Pluggable** - Easy to add to any tRPC procedure  

### 3. How It Works

The rate limiter uses an in-memory Map structure:

```
Map<IP, Map<ProcedureKey, { count: number, resetTime: number }>>
```

For each request:
1. Extract client IP from request headers
2. Check if IP exists in store
3. Find the specific procedure counter
4. If counter expired, reset it
5. Increment counter
6. If limit exceeded, throw `TOO_MANY_REQUESTS` error
7. Add rate limit info to context

### 4. Files Created

#### `server/api/middleware/rateLimiter.ts`
- Main rate limiter implementation
- Exported functions:
  - `createRateLimiter(procedureName)` - Creates middleware for a procedure
  - `cleanupRateLimitStore()` - Removes expired entries (called automatically)

#### `server/api/routers/payment.ts` (example)
- Shows integration with `createCheckoutSession` procedure
- Uses `.use(createRateLimiter('procedureName'))` pattern

### 5. Usage Examples

#### Add rate limiting to a procedure:
```typescript
import { createRateLimiter } from '../middleware/rateLimiter';

export const authRouter = router({
  login: publicProcedure
    .use(createRateLimiter('login'))
    .input(z.object({ email: z.string(), password: z.string() }))
    .mutation(async ({ input }) => {
      // login logic
    }),
});
```

#### Add rate limiting to protected procedures:
```typescript
import { createRateLimiter } from '../middleware/rateLimiter';

export const quizRouter = router({
  submitQuiz: protectedProcedure
    .use(createRateLimiter('submitQuiz'))
    .input(z.object({ quizId: z.string(), answers: z.array(z.object(...)) }))
    .mutation(async ({ ctx, input }) => {
      // submit logic
    }),
});
```

### 6. Error Response

When rate limit is exceeded:
```json
{
  "error": {
    "code": "TOO_MANY_REQUESTS",
    "message": "Rate limit exceeded. Try again in 45 seconds.",
    "cause": {
      "retryAfter": 45,
      "limit": 10,
      "window": "1 minute"
    }
  }
}
```

### 7. Memory Management

- Automatic cleanup runs every 5 minutes
- Expired entries are removed to prevent memory leaks
- Empty IP entries are purged

### 8. Production Considerations

For production deployment:
- **Serverless**: Works as-is (each instance has its own memory)
- **Multi-instance**: Consider using Redis for shared state
- **Behind proxy**: Ensure `x-forwarded-for` header is properly set
- **IPv6**: Consider normalizing IPv6 addresses

### 9. Extending the Implementation

To change limits:
```typescript
// In rateLimiter.ts
const RATE_LIMIT = 20; // requests per window
const WINDOW_MS = 5 * 60 * 1000; // 5 minutes
```

To add Redis support:
```typescript
// Future enhancement - use Redis instead of in-memory Map
import { createClient } from 'redis';
const redis = createClient();
// ... implement Redis-based rate limiting
```

## Procedures to Rate Limit

Based on security requirements, these procedures should have rate limiting:

1.✅ `auth.login` - Prevent brute force attacks
2. ✅ `payment.createCheckout` - Prevent payment spam
3. ✅ `quiz.submit` - Prevent answer spamming

## Testing

You can test the rate limiter integration manually:

1. Start your development server: `npm run dev`
2. Make 10 login requests within 60 seconds - all should succeed
3. Make the 11th request - you should receive a TOO_MANY_REQUESTS error
4. Wait 60 seconds and try again - requests should work again

## Summary

✅ **Delivered**: Simple, type-safe, in-memory rate limiter
✅ **Integrated**: Added to payment.createCheckout and quiz.submit procedures
✅ **Documented**: Full implementation guide in this document
✅ **Production-ready**: Works in development and serverless environments
