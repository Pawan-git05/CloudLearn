import { z } from 'zod';
import { protectedProcedure, publicProcedure, router } from '../trpc';
import { TRPCError } from '@trpc/server';

export const reviewRouter = router({
  /**
   * Add a review for a course
   * Requires STUDENT role and course enrollment
   */
  addReview: protectedProcedure
    .input(
      z.object({
        courseId: z.string(),
        rating: z.number().int().min(1).max(5),
        comment: z.string().min(1).max(1000).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Check if user has STUDENT role
      if (!ctx.session || !ctx.session.user || ctx.session.user.role !== 'STUDENT') {
        throw new TRPCError({
          code: 'FORBIDDEN',
          message: 'Only students can add reviews',
        });
      }

      // Check if the course exists
      const course = await ctx.db.course.findUnique({
        where: { id: input.courseId },
      });

      if (!course) {
        throw new TRPCError({
          code: 'NOT_FOUND',
          message: 'Course not found',
        });
      }

      // Check if user is enrolled in the course
      const enrollment = await ctx.db.enrollment.findFirst({
        where: {
          userId: ctx.session.user.id,
          courseId: input.courseId,
        },
      });

      if (!enrollment) {
        throw new TRPCError({
          code: 'FORBIDDEN',
          message: 'You must be enrolled in the course to add a review',
        });
      }

      // Check if user has already reviewed this course (prevent duplicates)
      const existingReview = await ctx.db.review.findFirst({
        where: {
          userId: ctx.session.user.id,
          courseId: input.courseId,
        },
      });

      if (existingReview) {
        throw new TRPCError({
          code: 'CONFLICT',
          message: 'You have already reviewed this course',
        });
      }

      // Create the review
      const review = await ctx.db.review.create({
        data: {
          userId: ctx.session.user.id,
          courseId: input.courseId,
          rating: input.rating,
          comment: input.comment || '',
        },
        include: {
          user: {
            select: {
              id: true,
              email: true,
            },
          },
          course: {
            select: {
              id: true,
              title: true,
            },
          },
        },
      });

      // Update the course's average rating
      await recalculateCourseRating(ctx.db, input.courseId);

      return review;
    }),

  /**
   * Get all reviews for a specific course
   */
  getCourseReviews: publicProcedure
    .input(
      z.object({
        courseId: z.string(),
        limit: z.number().min(1).max(50).optional().default(10),
        offset: z.number().min(0).optional().default(0),
      })
    )
    .query(async ({ ctx, input }) => {
      // Get reviews for the course
      const reviews = await ctx.db.review.findMany({
        where: {
          courseId: input.courseId,
        },
        include: {
          user: {
            select: {
              id: true,
              email: true,
            },
          },
          course: {
            select: {
              id: true,
              title: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
        take: input.limit,
        skip: input.offset,
      });

      // Get the total count for pagination
      const totalCount = await ctx.db.review.count({
        where: {
          courseId: input.courseId,
        },
      });

      // Get the average rating for the course
      const course = await ctx.db.course.findUnique({
        where: { id: input.courseId },
        select: {
          averageRating: true,
        },
      });

      return {
        reviews,
        totalCount,
        averageRating: course?.averageRating || 0,
        limit: input.limit,
        offset: input.offset,
      };
    }),
});

// Helper function to recalculate course rating
async function recalculateCourseRating(db: any, courseId: string) {
  // Get all ratings for the course
  const ratings = await db.review.findMany({
    where: {
      courseId,
    },
    select: {
      rating: true,
    },
  });

  // Calculate average
  if (ratings.length > 0) {
    const sum = ratings.reduce((acc: number, review: { rating: number }) => acc + review.rating, 0);
    const average = sum / ratings.length;

    // Update the course with the new average rating
    await db.course.update({
      where: { id: courseId },
      data: { averageRating: Math.round(average * 100) / 100 }, // Round to 2 decimal places
    });
  } else {
    // If no reviews, set average rating to 0
    await db.course.update({
      where: { id: courseId },
      data: { averageRating: 0 },
    });
  }
}