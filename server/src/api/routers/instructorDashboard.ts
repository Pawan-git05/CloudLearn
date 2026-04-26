import { z } from "zod";
import { protectedProcedure, router } from "../trpc";
import { TRPCError } from "@trpc/server";

export const instructorDashboardRouter = router({
  getCourseStats: protectedProcedure
    .input(
      z.object({
        startDate: z.date().optional(),
        endDate: z.date().optional(),
      })
    )
    .query(async ({ ctx, input }) => {
      if (!ctx.session?.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "User not authenticated",
        });
      }

      const userRole = ctx.session.user.role;
      if (userRole !== "INSTRUCTOR" && userRole !== "ADMIN") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Only instructors and admins can access course stats",
        });
      }

      const whereClause = {
        instructorId: ctx.session.user.id,
        ...(input.startDate && {
          createdAt: {
            gte: input.startDate,
          },
        }),
        ...(input.endDate && {
          createdAt: {
            ...(input.startDate ? { gte: input.startDate } : {}),
            lte: input.endDate,
          },
        }),
      };

      const [totalCourses, publishedCourses, draftCourses] = await Promise.all([
        ctx.db.course.count({
          where: whereClause,
        }),
        ctx.db.course.count({
          where: {
            ...whereClause,
            published: true,
          },
        }),
        ctx.db.course.count({
          where: {
            ...whereClause,
            published: false,
          },
        }),
      ]);

      const recentCourses = await ctx.db.course.findMany({
        where: whereClause,
        orderBy: {
          createdAt: "desc",
        },
        take: 5,
        include: {
          _count: {
            select: {
              modules: true,
              reviews: true,
            },
          },
        },
      });

      return {
        totalCourses,
        publishedCourses,
        draftCourses,
        recentCourses: recentCourses.map((course: any) => ({
          ...course,
          lessonCount: course._count.modules,
          reviewCount: course._count.reviews,
        })),
      };
    }),

  getRevenueStats: protectedProcedure
    .input(
      z.object({
        startDate: z.date().optional(),
        endDate: z.date().optional(),
      })
    )
    .query(async ({ ctx, input }) => {
      if (!ctx.session?.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "User not authenticated",
        });
      }

      const userRole = ctx.session.user.role;
      if (userRole !== "INSTRUCTOR" && userRole !== "ADMIN") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Only instructors and admins can access revenue stats",
        });
      }

      const courseWhereClause = {
        instructorId: ctx.session.user.id,
      };

      const paymentWhereClause = {
        course: courseWhereClause,
        status: "succeeded",
        ...(input.startDate && {
          createdAt: {
            gte: input.startDate,
          },
        }),
        ...(input.endDate && {
          createdAt: {
            ...(input.startDate ? { gte: input.startDate } : {}),
            lte: input.endDate,
          },
        }),
      };

      const [totalRevenueResult, successfulPayments, failedPayments] = await Promise.all([
        ctx.db.payment.aggregate({
          where: paymentWhereClause,
          _sum: {
            amount: true,
          },
        }),
        ctx.db.payment.count({
          where: {
            ...paymentWhereClause,
            status: "succeeded",
          },
        }),
        ctx.db.payment.count({
          where: {
            course: courseWhereClause,
            status: "failed",
          },
        }),
      ]);

      const coursesWithPayments = await ctx.db.course.findMany({
        where: courseWhereClause,
        include: {
          _count: {
            select: {
              enrollments: true,
            },
          },
          payments: {
            where: {
              status: "succeeded",
            },
            select: {
              amount: true,
            },
          },
        },
      });

      const revenueStats = coursesWithPayments
        .map((course: any) => {
          const totalRevenue = course.payments.reduce(
            (sum: number, payment: any) => sum + Number(payment.amount),
            0
          );
          return {
            id: course.id,
            title: course.title,
            _sum: {
              price: totalRevenue,
            },
            _count: {
              enrollments: course._count.enrollments,
            },
          };
        })
        .filter((course: any) => course._sum.price > 0);

      const monthlyRevenue = await ctx.db.payment.groupBy({
        by: ["createdAt"],
        where: paymentWhereClause,
        _sum: {
          amount: true,
        },
      });

      return {
        totalRevenue: totalRevenueResult._sum.amount || 0,
        successfulPayments,
        failedPayments,
        revenueByCourse: revenueStats,
        monthlyRevenue,
      };
    }),

  getEnrollmentStats: protectedProcedure
    .input(
      z.object({
        startDate: z.date().optional(),
        endDate: z.date().optional(),
      })
    )
    .query(async ({ ctx, input }) => {
      if (!ctx.session?.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "User not authenticated",
        });
      }

      const userRole = ctx.session.user.role;
      if (userRole !== "INSTRUCTOR" && userRole !== "ADMIN") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Only instructors and admins can access enrollment stats",
        });
      }

      const courseWhereClause = {
        instructorId: ctx.session.user.id,
      };

      const enrollmentWhereClause = {
        course: courseWhereClause,
        ...(input.startDate && {
          createdAt: {
            gte: input.startDate,
          },
        }),
        ...(input.endDate && {
          createdAt: {
            ...(input.startDate ? { gte: input.startDate } : {}),
            lte: input.endDate,
          },
        }),
      };

      const [totalEnrollments, recentEnrollments] = await Promise.all([
        ctx.db.enrollment.count({
          where: enrollmentWhereClause,
        }),
        ctx.db.enrollment.findMany({
          where: enrollmentWhereClause,
          orderBy: {
            createdAt: "desc",
          },
          take: 10,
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
        }),
      ]);

      const enrollments = await ctx.db.enrollment.findMany({
        where: enrollmentWhereClause,
        select: {
          courseId: true,
        },
      });

      const enrollmentCounts: Record<string, number> = {};
      enrollments.forEach((enrollment: any) => {
        enrollmentCounts[enrollment.courseId] = (enrollmentCounts[enrollment.courseId] || 0) + 1;
      });

      const enrollmentsByCourse = Object.entries(enrollmentCounts)
        .map(([courseId, count]) => ({ courseId, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10);

      const courseIds = enrollmentsByCourse.map((e) => e.courseId);
      const courses = await ctx.db.course.findMany({
        where: {
          id: { in: courseIds },
        },
        select: {
          id: true,
          title: true,
        },
      });

      const enrollmentsByCourseWithNames = enrollmentsByCourse.map((enrollment: any) => {
        const course = courses.find((c: any) => c.id === enrollment.courseId);
        return {
          courseId: enrollment.courseId,
          count: enrollment.count,
          courseTitle: course?.title,
        };
      });

      return {
        totalEnrollments,
        enrollmentsByCourse: enrollmentsByCourseWithNames,
        recentEnrollments,
      };
    }),
});