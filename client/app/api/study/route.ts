import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { answers } from "@/lib/checks";
export async function POST(req: Request) {
  const data = await req.json().catch(() => null);
  const expected = answers().get(data?.lesson);
  if (expected === undefined || typeof data.answer !== "number")
    return Response.json({ error: "Invalid exercise" }, { status: 400 });
  if (data.answer !== expected) return Response.json({ correct: false });
  const userId = (await getServerSession(authOptions))?.user.id;
  if (userId) {
    const key = { userId, lesson: data.lesson };
    await db.studyCheck.upsert({
      where: { userId_lesson: key },
      create: key,
      update: {},
    });
  }
  return Response.json({ correct: true, saved: !!userId });
}
