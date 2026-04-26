import { z } from "zod";
import { protectedProcedure, publicProcedure, router } from "../trpc";
import { TRPCError } from "@trpc/server";
import { createRateLimiter } from "../middleware/rateLimiter";

export const quizRouter = router({
  createQuiz: protectedProcedure
    .input(
      z.object({
        lessonId: z.string().uuid(),
        questions: z.array(
          z.object({
            question: z.string().min(1),
            options: z.array(z.string()).length(4),
            correctAnswer: z.number().min(0).max(3),
          })
        ),
      })
    )
    .mutation(async ({ ctx, input }) => {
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
          message: "Only instructors and admins can create quizzes",
        });
      }

      const lesson = await ctx.db.lesson.findUnique({
        where: { id: input.lessonId },
        include: {
          module: {
            include: {
              course: true,
            }
          }
        },
      });

      if (!lesson) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Lesson not found",
        });
      }

      if (lesson.module.course.instructorId !== ctx.session.user.id && userRole !== "ADMIN") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "You can only create quizzes for lessons in your courses",
        });
      }

      const existingQuiz = await ctx.db.quiz.findUnique({
        where: { lessonId: input.lessonId },
      });

      if (existingQuiz) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "A quiz already exists for this lesson",
        });
      }

      const quiz = await ctx.db.quiz.create({
        data: {
          lessonId: input.lessonId,
          questions: input.questions,
        },
        include: {
          lesson: {
            include: {
              module: {
                include: {
                  course: true,
                }
              }
            },
          },
        },
      });

      return quiz;
    }),

  submitQuiz: protectedProcedure
    .use(createRateLimiter('submitQuiz'))
    .input(
      z.object({
        quizId: z.string().uuid(),
        answers: z.array(
          z.object({
            questionIndex: z.number().nonnegative(),
            selectedOption: z.number().min(0).max(3),
          })
        ),
      })
    )
    .mutation(async ({ ctx, input }) => {
      if (!ctx.session?.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "User not authenticated",
        });
      }

      if (ctx.session.user.role !== "STUDENT") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Only students can submit quizzes",
        });
      }

      const quiz = await ctx.db.quiz.findUnique({
        where: { id: input.quizId },
        include: {
          lesson: {
            include: {
              module: {
                include: {
                  course: true,
                }
              }
            },
          },
        },
      });

      if (!quiz) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Quiz not found",
        });
      }

      const enrollment = await ctx.db.enrollment.findFirst({
        where: {
          userId: ctx.session.user.id,
          courseId: quiz.lesson.module.courseId,
        },
      });

      if (!enrollment) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "You must be enrolled in the course to take this quiz",
        });
      }

      const questions = quiz.questions as unknown as Array<{
        question: string;
        options: string[];
        correctAnswer: number;
      }> | null;

      if (!questions || questions.length === 0) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Quiz has no questions",
        });
      }

      if (input.answers.length !== questions.length) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Number of answers does not match number of questions",
        });
      }

      let score = 0;
      const totalQuestions = questions.length;

      for (const answer of input.answers) {
        const question = questions[answer.questionIndex];
        if (question && answer.selectedOption === question.correctAnswer) {
          score++;
        }
      }

      const percentageScore = totalQuestions > 0 ? (score / totalQuestions) * 100 : 0;

      const quizAttempt = await ctx.db.quizAttempt.create({
        data: {
          userId: ctx.session.user.id,
          quizId: input.quizId,
          score: percentageScore,
          answers: input.answers,
          submittedAt: new Date(),
        },
        include: {
          user: {
            select: {
              id: true,
              email: true,
            },
          },
          quiz: {
            include: {
              lesson: {
                select: {
                  id: true,
                  title: true,
                  module: {
                    include: {
                      course: {
                        select: {
                          id: true,
                          title: true,
                        },
                      },
                    }
                  }
                },
              },
            },
          },
        },
      });

      return {
        ...quizAttempt,
        rawScore: score,
        totalQuestions,
      };
    }),

  getAttempts: protectedProcedure
    .input(
      z.object({
        quizId: z.string().uuid(),
      })
    )
    .query(async ({ ctx, input }) => {
      if (!ctx.session?.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "User not authenticated",
        });
      }

      const quiz = await ctx.db.quiz.findUnique({
        where: { id: input.quizId },
        include: {
          lesson: {
            include: {
              module: {
                include: {
                  course: true,
                }
              }
            },
          },
        },
      });

      if (!quiz) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Quiz not found",
        });
      }

      const isStudent = ctx.session.user.role === "STUDENT";
      const isInstructor = quiz.lesson.module.course.instructorId === ctx.session.user.id;
      const isAdmin = ctx.session.user.role === "ADMIN";

      const attempts = await ctx.db.quizAttempt.findMany({
        where: {
          quizId: input.quizId,
          ...(isStudent && !isInstructor && !isAdmin
            ? { userId: ctx.session.user.id }
            : {}),
        },
        include: {
          user: {
            select: {
              id: true,
              email: true,
            },
          },
          quiz: {
            include: {
              lesson: {
                select: {
                  id: true,
                  title: true,
                  module: {
                    include: {
                      course: {
                        select: {
                          id: true,
                          title: true,
                        },
                      },
                    }
                  }
                },
              },
            },
          },
        },
        orderBy: {
          submittedAt: "desc",
        },
      });

      return attempts;
    }),
});