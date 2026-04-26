import Stripe from "stripe"
import { db } from "../../../../lib/db"
import { logger } from "../../../../lib/logger"

export async function POST(req: Request) {
  try {
    // Intentional error simulation for testing logging (controlled by environment variable)
    if (process.env.TEST_WEBHOOK_ERROR === 'true') {
      logger.error('Intentional error simulation for testing', { 
        timestamp: new Date().toISOString(),
        testError: true 
      });
      return new Response(
        JSON.stringify({ error: "Test error triggered" }),
        { 
          status: 500,
          headers: { "Content-Type": "application/json" }
        }
      )
    }
    const stripeSecret = process.env.STRIPE_SECRET_KEY
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

    if (!stripeSecret || !webhookSecret) {
      logger.error("Stripe webhook: Missing environment variables")
      return new Response(
        JSON.stringify({ error: "Stripe not configured" }),
        { 
          status: 500,
          headers: { "Content-Type": "application/json" }
        }
      )
    }

    const stripe = new Stripe(stripeSecret, {
      typescript: true,
    })

    const body = await req.text()
    const signature = req.headers.get("stripe-signature")

    if (!signature) {
      logger.error("Stripe webhook: Missing signature header")
      return new Response(
        JSON.stringify({ error: "Missing signature" }),
        { 
          status: 400,
          headers: { "Content-Type": "application/json" }
        }
      )
    }

    let event: Stripe.Event
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
    } catch (err) {
      logger.error("Stripe webhook: Signature verification failed", { error: err })
      return new Response(
        JSON.stringify({ error: "Invalid signature" }),
        { 
          status: 400,
          headers: { "Content-Type": "application/json" }
        }
      )
    }

    logger.info("Stripe webhook received", { eventType: event.type, eventId: event.id })

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session
        
        const userId = session.metadata?.userId
        const courseId = session.metadata?.courseId
        const stripePaymentId = session.id
        const amount = session.amount_total ? session.amount_total / 100 : 0

        if (!userId || !courseId) {
          logger.error("Stripe webhook: Missing userId or courseId in metadata", {
            sessionId: stripePaymentId,
            metadata: session.metadata
          })
          return new Response(
            JSON.stringify({ error: "Missing required metadata" }),
            { 
              status: 400,
              headers: { "Content-Type": "application/json" }
            }
          )
        }

        try {
          const result = await db.$transaction(async (tx: any) => {
            const existingPayment = await tx.payment.findUnique({
              where: { stripePaymentId }
            })

            if (existingPayment) {
              if (existingPayment.status === "succeeded") {
                logger.info("Payment already processed", { paymentId: stripePaymentId })
                return { 
                  success: true, 
                  message: "Payment already processed",
                  paymentId: existingPayment.id
                }
              }
              
              logger.info("Updating existing payment to succeeded", { paymentId: stripePaymentId })
              const updatedPayment = await tx.payment.update({
                where: { stripePaymentId },
                data: {
                  status: "succeeded",
                  paidAt: new Date(),
                  amount: amount
                }
              })
              return { 
                success: true, 
                message: "Payment updated to succeeded",
                paymentId: updatedPayment.id
              }
            }

            const existingEnrollment = await tx.enrollment.findUnique({
              where: {
                userId_courseId: {
                  userId,
                  courseId
                }
              }
            })

            if (existingEnrollment) {
              logger.info("Enrollment already exists", { enrollmentId: existingEnrollment.id })
              return { 
                success: true, 
                message: "Enrollment already exists",
                enrollmentId: existingEnrollment.id
              }
            }

            const payment = await tx.payment.create({
              data: {
                userId,
                courseId,
                stripePaymentId,
                amount: amount,
                status: "succeeded",
                paidAt: new Date()
              }
            })

            logger.info("Payment created", { paymentId: payment.id, amount })

            const enrollment = await tx.enrollment.create({
              data: {
                userId,
                courseId
              }
            })

            logger.info("Enrollment created", { enrollmentId: enrollment.id, userId, courseId })

            return { 
              success: true, 
              paymentId: payment.id,
              enrollmentId: enrollment.id
            }
          })

          logger.info("Webhook processed successfully", result)
          return new Response(
            JSON.stringify({ 
              received: true,
              ...result
            }),
            { 
              status: 200,
              headers: { "Content-Type": "application/json" }
            }
          )

        } catch (error: unknown) {
          const prismaError = error as any;
          if (prismaError?.code === "P2002") {
            logger.info("Duplicate enrollment prevented", { userId, courseId })
            return new Response(
              JSON.stringify({ 
                received: true,
                message: "Enrollment already exists"
              }),
              { 
                status: 200,
                headers: { "Content-Type": "application/json" }
              }
            )
          }
          
          logger.error("Stripe webhook: Database transaction failed", { error })
          return new Response(
            JSON.stringify({ error: "Database transaction failed" }),
            { 
              status: 500,
              headers: { "Content-Type": "application/json" }
            }
          )
        }
      }

      case "checkout.session.expired":
      case "payment_intent.payment_failed": {
        const session = event.data.object as Stripe.Checkout.Session
        const stripePaymentId = session.id

        try {
          const updated = await db.payment.update({
            where: { stripePaymentId },
            data: { 
              status: event.type === "checkout.session.expired" ? "expired" : "failed"
            }
          })
          logger.info(`Payment marked as ${updated.status}`, { paymentId: stripePaymentId })
        } catch (error) {
          logger.error("Failed to update payment status", { paymentId: stripePaymentId, error })
        }

        return new Response(
          JSON.stringify({ received: true }),
          { 
            status: 200,
            headers: { "Content-Type": "application/json" }
          }
        )
      }

      default:
        logger.warn("Unhandled event type", { eventType: event.type, eventId: event.id })
        return new Response(
          JSON.stringify({ received: true }),
          { 
            status: 200,
            headers: { "Content-Type": "application/json" }
          }
        )
    }

  } catch (error) {
    logger.error("Stripe webhook: Unexpected error", { error })
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { 
        status: 500,
        headers: { "Content-Type": "application/json" }
      }
    )
  }
}