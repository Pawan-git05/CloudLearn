import { z } from 'zod';
import { protectedProcedure, publicProcedure, router } from '../trpc';
import { TRPCError } from '@trpc/server';

export const enrollmentRouter = router({
  /**
   * Enroll in a course
   * Requires STUDENT role
   */
  enroll: protectedProcedure
    .input(
      z.object({
        courseId: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Check if user has STUDENT role
      if (!ctx.session || !ctx.session.user || ctx.session.user.role !== 'STUDENT') {
        throw new TRPCError({
          code: 'FORBIDDEN',
          message: 'Only students can enroll in courses',
        });
      }

      // Check if the course exists and is published
      const course = await ctx.db.course.findUnique({
        where: { id: input.courseId },
      });

      if (!course) {
        throw new TRPCError({
          code: 'NOT_FOUND',
          message: 'Course not found',
        });
      }

      if (!course.published) {
        throw new TRPCError({
          code: 'FORBIDDEN',
          message: 'Cannot enroll in an unpublished course',
        });
      }

      // Check if user is trying to enroll in their own course
      if (course.instructorId === ctx.session.user.id) {
        throw new TRPCError({
          code: 'FORBIDDEN',
          message: 'Instructors cannot enroll in their own courses',
        });
      }

      // Check if user is already enrolled (prevent duplicates)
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

      // Check if payment exists for this course (simplified check)
      // In a real implementation, you would check for confirmed payment status
      const payment = await ctx.db.payment.findFirst({
        where: {
          userId: ctx.session.user.id,
          courseId: input.courseId,
          status: 'succeeded', // assuming successful payment status
        },
      });

      if (!payment) {
        throw new TRPCError({
          code: 'PRECONDITION_FAILED',
          message: 'Payment required before enrollment',
        });
      }

      // Create the enrollment
      const enrollment = await ctx.db.enrollment.create({
        data: {
          userId: ctx.session.user.id,
          courseId: input.courseId,
        },
        include: {
          user: true,
          course: {
            include: {
              instructor: true,
            },
          },
        },
      });

      return enrollment;
    }),

  /**
   * Check if a user is enrolled in a specific course
   */
  checkEnrollment: protectedProcedure
    .input(
      z.object({
        courseId: z.string(),
      })
    )
    .query(async ({ ctx, input }) => {
      if (!ctx.session || !ctx.session.user) {
        throw new TRPCError({
          code: 'UNAUTHORIZED',
          message: 'User not authenticated',
        });
      }

      const enrollment = await ctx.db.enrollment.findFirst({
        where: {
          userId: ctx.session.user.id,
          courseId: input.courseId,
        },
      });

      return {
        isEnrolled: !!enrollment,
        enrollment: enrollment || null,
      };
    }),

  /**
   * Get all enrollments for the current user
   */
  getMyEnrollments: protectedProcedure
    .query(async ({ ctx }) => {
      if (!ctx.session || !ctx.session.user) {
        throw new TRPCError({
          code: 'UNAUTHORIZED',
          message: 'User not authenticated',
        });
      }

      const enrollments = await ctx.db.enrollment.findMany({
        where: {
          userId: ctx.session.user.id,
        },
        include: {
          course: {
            include: {
              instructor: {
                select: {
                  id: true,
                  email: true,
                },
              },
              modules: {
                include: {
                  lessons: {
                    select: {
                      id: true,
                      title: true,
                    },
                    take: 5, // Limit lessons to first 5 for performance
                  },
                },
                take: 1, // Get first module
              },
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      });

      return enrollments;
    }),
});