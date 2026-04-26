import { router } from './trpc';
import { courseRouter } from './routers/course';
import { enrollmentRouter } from './routers/enrollment';
import { paymentRouter } from './routers/payment';
import { quizRouter } from './routers/quiz';
import { reviewRouter } from './routers/review';
import { instructorDashboardRouter } from './routers/instructorDashboard';
import { aiRouter } from './routers/ai';

// Note: The admin router was requested but does not exist in the current project structure
// If an admin router is created later, uncomment the following lines:
// import { adminRouter } from './routers/admin';

/**
 * This is the primary router for your server.
 * All feature routers should be merged using mergeRouters.
 */
export const appRouter = router({
  course: courseRouter,
  enrollment: enrollmentRouter,
  payment: paymentRouter,
  quiz: quizRouter,
  review: reviewRouter,
  instructorDashboard: instructorDashboardRouter,
  ai: aiRouter,
  // admin: adminRouter, // Uncomment when admin router is available
});

// Export type definition of API
export type AppRouter = typeof appRouter;