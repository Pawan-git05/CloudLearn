import { z } from 'zod';
import { protectedProcedure, adminProcedure, publicProcedure, router } from '../trpc';
import { TRPCError } from '@trpc/server';

export const courseRouter = router({
  /**
   * Create a new course
   * Requires INSTRUCTOR role
   */
  create: protectedProcedure
    .input(
      z.object({
        title: z.string().min(1).max(255),
        description: z.string().min(1).max(1000),
        price: z.number().min(0),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Check if session exists and user has INSTRUCTOR or ADMIN role
      if (!ctx.session || !ctx.session.user || (ctx.session.user.role !== 'INSTRUCTOR' && ctx.session.user.role !== 'ADMIN')) {
        throw new TRPCError({
          code: 'FORBIDDEN',
          message: 'Only instructors and admins can create courses',
        });
      }

      // Create the course with the current user as instructor
      const course = await ctx.db.course.create({
        data: {
          title: input.title,
          description: input.description,
          price: input.price,
          instructorId: ctx.session.user.id,
        },
        include: {
          instructor: true,
        },
      });

      return course;
    }),

  /**
   * Update an existing course
   * Requires INSTRUCTOR role and ownership of the course
   */
  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        title: z.string().min(1).max(255).optional(),
        description: z.string().min(1).max(1000).optional(),
        price: z.number().min(0).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Check if session exists and user has INSTRUCTOR or ADMIN role
      if (!ctx.session || !ctx.session.user || (ctx.session.user.role !== 'INSTRUCTOR' && ctx.session.user.role !== 'ADMIN')) {
        throw new TRPCError({
          code: 'FORBIDDEN',
          message: 'Only instructors and admins can update courses',
        });
      }

      // Fetch the course to check ownership
      const existingCourse = await ctx.db.course.findUnique({
        where: { id: input.id },
      });

      if (!existingCourse) {
        throw new TRPCError({
          code: 'NOT_FOUND',
          message: 'Course not found',
        });
      }

      // Check if the user owns the course (or is admin)
      if (
        existingCourse.instructorId !== ctx.session.user.id &&
        ctx.session.user.role !== 'ADMIN'
      ) {
        throw new TRPCError({
          code: 'FORBIDDEN',
          message: 'You can only update your own courses',
        });
      }

      // Update the course
      const updatedCourse = await ctx.db.course.update({
        where: { id: input.id },
        data: {
          title: input.title,
          description: input.description,
          price: input.price,
        },
      });

      return updatedCourse;
    }),

  /**
   * Publish a course
   * Requires INSTRUCTOR role and ownership of the course
   */
  publish: protectedProcedure
    .input(
      z.object({
        id: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Check if session exists and user has INSTRUCTOR or ADMIN role
      if (!ctx.session || !ctx.session.user || (ctx.session.user.role !== 'INSTRUCTOR' && ctx.session.user.role !== 'ADMIN')) {
        throw new TRPCError({
          code: 'FORBIDDEN',
          message: 'Only instructors and admins can publish courses',
        });
      }

      // Fetch the course to check ownership
      const existingCourse = await ctx.db.course.findUnique({
        where: { id: input.id },
      });

      if (!existingCourse) {
        throw new TRPCError({
          code: 'NOT_FOUND',
          message: 'Course not found',
        });
      }

      // Check if the user owns the course (or is admin)
      if (
        existingCourse.instructorId !== ctx.session.user.id &&
        ctx.session.user.role !== 'ADMIN'
      ) {
        throw new TRPCError({
          code: 'FORBIDDEN',
          message: 'You can only publish your own courses',
        });
      }

      // Publish the course
      const publishedCourse = await ctx.db.course.update({
        where: { id: input.id },
        data: {
          published: true,
        },
      });

      return publishedCourse;
    }),

  /**
   * Get a course by ID
   * Public access
   */
  getById: publicProcedure
    .input(
      z.object({
        id: z.string(),
      })
    )
    .query(async ({ ctx, input }) => {
      const course = await ctx.db.course.findUnique({
        where: { id: input.id },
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
                orderBy: {
                  order: 'asc',
                },
              },
            },
            orderBy: {
              order: 'asc',
            },
          },
        },
      });

      if (!course) {
        throw new TRPCError({
          code: 'NOT_FOUND',
          message: 'Course not found',
        });
      }

      // Only return the course if it's published or the viewer is the instructor/admin
      if (
        !course.published &&
        ctx.session?.user?.id !== course.instructorId &&
        ctx.session?.user?.role !== 'ADMIN'
      ) {
        throw new TRPCError({
          code: 'NOT_FOUND',
          message: 'Course not found',
        });
      }

      return course;
    }),

  /**
   * List all published courses
   * Public access
   */
  listPublished: publicProcedure.query(async ({ ctx }) => {
    const courses = await ctx.db.course.findMany({
      where: {
        published: true,
      },
      include: {
        instructor: {
          select: {
            id: true,
            email: true,
          },
        },
        modules: {
          include: {
            _count: {
              select: { lessons: true }
            }
          }
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return courses;
  }),

  /**
   * Get platform statistics
   * Public access
   */
  getStats: publicProcedure.query(async ({ ctx }) => {
    const [studentsCount, premiumCoursesCount, satisfactionAvg, instructorsCount] = await Promise.all([
      ctx.db.user.count({ where: { role: 'STUDENT' } }),
      ctx.db.course.count({ where: { published: true } }),
      ctx.db.course.aggregate({
        _avg: { averageRating: true },
        where: { published: true }
      }),
      ctx.db.user.count({ where: { role: 'INSTRUCTOR' } })
    ]);

    // Calculate percentage based on 5-star rating (e.g., 4.9 = 98%)
    const rawRating = satisfactionAvg._avg.averageRating || 5.0; // Default to 5.0 if no ratings
    const satisfactionRate = Math.round((rawRating / 5.0) * 100);

    return {
      studentsCount: studentsCount.toLocaleString(),
      coursesCount: premiumCoursesCount.toLocaleString(),
      satisfactionRate: `${satisfactionRate}%`,
      instructorsCount: instructorsCount.toLocaleString(),
    };
  }),
});