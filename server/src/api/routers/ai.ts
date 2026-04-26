import { z } from "zod";
import { protectedProcedure, router } from "../trpc";
import { TRPCError } from "@trpc/server";
import { generateQuizFromLesson } from "../../ai/quizGenerator";

export const aiRouter = router({
  generateQuizFromLesson: protectedProcedure
    .input(
      z.object({
        lessonId: z.string().uuid(),
        questionCount: z.number().min(1).max(10),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Validate user role
      if (!ctx.session?.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "User not authenticated",
        });
      }

      if (ctx.session.user.role !== "INSTRUCTOR") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Only instructors can generate AI quizzes",
        });
      }

      // Fetch lesson content from database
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

      // Verify instructor owns the course
      if (lesson.module.course.instructorId !== ctx.session.user.id) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "You can only generate quizzes for your own lessons",
        });
      }

      // Check if quiz already exists for this lesson
      const existingQuiz = await ctx.db.quiz.findUnique({
        where: { lessonId: input.lessonId },
      });

      if (existingQuiz) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "A quiz already exists for this lesson",
        });
      }

      try {
        // Generate quiz using AI mock engine
        const generatedQuiz = generateQuizFromLesson(
          lesson.title, // Using lesson title as content for mock generation
          input.questionCount
        );

        // Create quiz record in database using transaction
        const quiz = await ctx.db.$transaction(async (tx) => {
          return await tx.quiz.create({
            data: {
              lessonId: input.lessonId,
              questions: generatedQuiz.questions as any,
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
        });

        return quiz;
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to generate quiz",
          cause: error,
        });
      }
    }),
});