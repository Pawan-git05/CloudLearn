import { z } from 'zod';
import { protectedProcedure, router } from '../trpc';
import { TRPCError } from '@trpc/server';
import stripe from '../stripe';
import { createRateLimiter } from '../middleware/rateLimiter';
import { logger } from '../logger';


// Idempotency key generator
const generateIdempotencyKey = (userId: string, courseId: string) => {
  return `${userId}-${courseId}-${Date.now()}`;
};

export const paymentRouter = router({
  /**
   * Create a Stripe checkout session for a course
   */
  createCheckoutSession: protectedProcedure
    .use(createRateLimiter('createCheckoutSession'))
    .input(
      z.object({
        courseId: z.string(),
        successUrl: z.string().url(),
        cancelUrl: z.string().url(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Check if user is authenticated
      if (!ctx.session || !ctx.session.user) {
        throw new TRPCError({
          code: 'UNAUTHORIZED',
          message: 'User not authenticated',
        });
      }

      // Check if user is trying to purchase their own course
      const course = await ctx.db.course.findUnique({
        where: { id: input.courseId },
      });

      if (!course) {
        throw new TRPCError({
          code: 'NOT_FOUND',
          message: 'Course not found',
        });
      }

      if (course.instructorId === ctx.session.user.id) {
        throw new TRPCError({
          code: 'FORBIDDEN',
          message: 'Instructors cannot purchase their own courses',
        });
      }

      // Check if user is already enrolled
      const existingEnrollment = await ctx.db.enrollment.findFirst({
        where: {
          userId: ctx.session.user.id,
          courseId: input.courseId,
        },
      });

      if (existingEnrollment) {
        throw new TRPCError({
          code: 'CONFLICT',
          message: 'You are already enrolled in this course',
        });
      }

      try {
        // Create a Stripe checkout session
        const session = await stripe.checkout.sessions.create({
          payment_method_types: ['card'],
          line_items: [
            {
              price_data: {
                currency: 'usd',
                product_data: {
                  name: course.title,
                  description: course.description || undefined,
                },
                unit_amount: Math.round(course.price.toNumber() * 100), // Convert to cents
              },
              quantity: 1,
            },
          ],
          mode: 'payment',
          success_url: input.successUrl,
          cancel_url: input.cancelUrl,
          customer_email: ctx.session.user.email || undefined,
          metadata: {
            userId: ctx.session.user.id,
            courseId: input.courseId,
          },
        } as any);

        // Create a pending payment record in the database
        await ctx.db.payment.create({
          data: {
            userId: ctx.session.user.id,
            courseId: input.courseId,
            stripePaymentId: session.id,
            status: 'pending',
            amount: course.price,
          },
        });

        return {
          sessionId: session.id,
          checkoutUrl: session.url,
        };
      } catch (error) {
        logger.error('Error creating checkout session:', { error: (error as Error).message, stack: (error as Error).stack });

        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Failed to create checkout session',
        });
      }
    }),

  /**
   * Handle Stripe webhook for payment events
   * This should be called internally by a webhook handler
   */
  handleWebhook: protectedProcedure
    .input(
      z.object({
        rawBody: z.string(), // Raw body string
        signature: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Verify the webhook signature
      let event;
      try {
        event = stripe.webhooks.constructEvent(
          input.rawBody,
          input.signature,
          process.env.STRIPE_WEBHOOK_SECRET!
        );
      } catch (err) {
        logger.error('Webhook signature verification failed:', { error: (err as Error).message });
        throw new TRPCError({
          code: 'UNAUTHORIZED',
          message: 'Invalid signature',
        });
      }

      try {
        // Handle the event based on its type
        switch (event.type) {
          case 'checkout.session.completed':
            const session = event.data.object;

            // Extract metadata
            const { userId, courseId } = session.metadata || {};

            if (!userId || !courseId) {
              logger.error('Missing userId or courseId in session metadata', { sessionId: session.id, metadata: session.metadata });
              break;
            }

            // Check if payment record already exists to ensure idempotency
            const existingPayment = await ctx.db.payment.findUnique({
              where: {
                stripePaymentId: session.id,
              },
            });

            if (existingPayment) {
              // Payment already processed, return early
              logger.info('Payment already processed', { paymentId: session.id });
              return { success: true, message: 'Payment already processed' };
            }

            // Update the payment record to succeeded
            const updatedPayment = await ctx.db.payment.update({
              where: {
                stripePaymentId: session.id,
              },
              data: {
                status: 'succeeded',
                paidAt: new Date(),
              },
            });

            // Create an enrollment record for the user
            const enrollment = await ctx.db.enrollment.create({
              data: {
                userId: userId,
                courseId: courseId,
              },
            });

            logger.info('Successfully processed payment and created enrollment', { paymentId: session.id, enrollmentId: enrollment.id });
            break;

          case 'payment_intent.payment_failed':
            const paymentIntent = event.data.object;
            
            // Update payment status to failed
            await ctx.db.payment.update({
              where: {
                stripePaymentId: paymentIntent.id,
              },
              data: {
                status: 'failed',
              },
            });

            logger.error('Payment failed', { paymentId: paymentIntent.id, lastPaymentError: paymentIntent.last_payment_error });
            break;

          case 'checkout.session.expired':
            const expiredSession = event.data.object;
            
            // Update payment status to expired
            await ctx.db.payment.update({
              where: {
                stripePaymentId: expiredSession.id,
              },
              data: {
                status: 'expired',
              },
            });

            logger.info('Checkout session expired', { sessionId: expiredSession.id });
            break;

          default:
            logger.warn('Unhandled event type', { eventType: event.type });
        }

        return { success: true };
      } catch (error) {
        logger.error('Error processing webhook event:', { error: (error as Error).message, eventType: event.type, eventId: (event as any).id });
        
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Error processing webhook event',
        });
      }
    }),
});