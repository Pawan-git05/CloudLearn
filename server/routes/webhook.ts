import express from 'express';
import Stripe from 'stripe';
import { db } from '../src/api/db';
// Assuming logger exists at this path, if not we fall back to console
// import { logger } from '../lib/logger'; 
const logger = console;

const router = express.Router();

router.post('/stripe', async (req, res) => {
  try {
    if (process.env.TEST_WEBHOOK_ERROR === 'true') {
      logger.error('Intentional error simulation for testing');
      return res.status(500).json({ error: 'Test error triggered' });
    }

    const stripeSecret = process.env.STRIPE_SECRET_KEY;
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!stripeSecret || !webhookSecret) {
      logger.error('Stripe webhook: Missing environment variables');
      return res.status(500).json({ error: 'Stripe not configured' });
    }

    const stripe = new Stripe(stripeSecret, { typescript: true });

    const signature = req.headers['stripe-signature'];
    if (!signature) {
      logger.error('Stripe webhook: Missing signature header');
      return res.status(400).json({ error: 'Missing signature' });
    }

    let event;
    try {
      // req.body should be raw buffer here from express.raw middleware setup in server.ts
      event = stripe.webhooks.constructEvent(req.body, signature, webhookSecret);
    } catch (err) {
      logger.error('Stripe webhook: Signature verification failed', { error: err });
      return res.status(400).json({ error: 'Invalid signature' });
    }

    logger.info('Stripe webhook received', { eventType: event.type, eventId: event.id });

    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        
        const userId = session.metadata?.userId;
        const courseId = session.metadata?.courseId;
        const stripePaymentId = session.id;
        const amount = session.amount_total ? session.amount_total / 100 : 0;

        if (!userId || !courseId) {
          logger.error('Stripe webhook: Missing metadata', { sessionId: stripePaymentId });
          return res.status(400).json({ error: 'Missing required metadata' });
        }

        try {
          const result = await db.$transaction(async (tx) => {
            const existingPayment = await tx.payment.findUnique({ where: { stripePaymentId } });

            if (existingPayment) {
              if (existingPayment.status === 'succeeded') {
                return { success: true, message: 'Payment already processed' };
              }
              const updatedPayment = await tx.payment.update({
                where: { stripePaymentId },
                data: { status: 'succeeded', paidAt: new Date(), amount }
              });
              return { success: true, message: 'Payment updated' };
            }

            const existingEnrollment = await tx.enrollment.findUnique({
              where: { userId_courseId: { userId, courseId } }
            });

            if (existingEnrollment) {
              return { success: true, message: 'Enrollment already exists' };
            }

            const payment = await tx.payment.create({
              data: { userId, courseId, stripePaymentId, amount, status: 'succeeded', paidAt: new Date() }
            });

            const enrollment = await tx.enrollment.create({
              data: { userId, courseId }
            });

            return { success: true, paymentId: payment.id, enrollmentId: enrollment.id };
          });

          return res.status(200).json({ received: true, ...result });

        } catch (error: any) {
          if (error?.code === 'P2002') {
            return res.status(200).json({ received: true, message: 'Enrollment already exists' });
          }
          logger.error('Database transaction failed', { error });
          return res.status(500).json({ error: 'Database transaction failed' });
        }
      }

      case 'checkout.session.expired':
      case 'payment_intent.payment_failed': {
        const session = event.data.object as Stripe.Checkout.Session;
        const stripePaymentId = session.id;

        try {
          await db.payment.update({
            where: { stripePaymentId },
            data: { status: event.type === 'checkout.session.expired' ? 'expired' : 'failed' }
          });
        } catch (error) {
          logger.error('Failed to update payment status', { error });
        }
        return res.status(200).json({ received: true });
      }

      default:
        logger.warn('Unhandled event type');
        return res.status(200).json({ received: true });
    }

  } catch (error) {
    logger.error('Stripe webhook: Unexpected error', { error });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;