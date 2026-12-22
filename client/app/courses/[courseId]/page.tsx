import { Exercise } from "@/components/Study";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { courses } from "@/lib/coursesData";
export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ courseId: string }>;
  searchParams: Promise<{ step?: string }>;
}) {
  const { courseId } = await params;
  const course = courses.find((c) => c.id === courseId);
  const step = Number((await searchParams).step ?? 0);
  if (!course || !Number.isInteger(step) || !course.lessons[step]) notFound();
  const userId = (await getServerSession(authOptions))?.user.id;
  const passed =
    userId &&
    (await db.studyCheck.findUnique({
      where: { userId_lesson: { userId, lesson: course.id + step } },
    }));
  return (
    <Exercise
      key={course.id + step}
      course={course}
      step={step}
      passed={!!passed}
    />
  );
}
