import { z } from 'zod';
import { publicProcedure, router } from '../../trpc';
import { TRPCError } from '@trpc/server';
// NextAuth signIn cannot be used on the server in v4. This is a placeholder.
declare const signIn: any;
import { createRateLimiter } from '../../middleware/rateLimiter';

export const authRouter = router({
  /**
   * User login procedure with rate limiting
   */
  login: publicProcedure
    .use(createRateLimiter('login'))
    .input(
      z.object({
        email: z.string().email(),
        password: z.string().min(1),
      })
    )
    .mutation(async ({ input }) => {
      try {
        // Use NextAuth's signIn function
        const result = await signIn('credentials', {
          email: input.email,
          password: input.password,
          redirect: false,
        });

        if (result?.error) {
          throw new TRPCError({
            code: 'UNAUTHORIZED',
            message: 'Invalid credentials',
          });
        }

        return {
          success: true,
          message: 'Login successful',
        };
      } catch (error) {
        if (error instanceof TRPCError) {
          throw error;
        }
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Login failed',
        });
      }
    }),

  /**
   * User registration
   */
  register: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        password: z.string().min(8),
        name: z.string().min(1),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // Registration logic would go here
      // This is just a placeholder
      return {
        success: true,
        message: 'Registration successful',
      };
    }),
});
