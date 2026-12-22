import { Frame, Catalog } from "@/components/Study";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { lessonKeys } from "@/lib/coursesData";
export default async function Dashboard() {
  const user = (await getServerSession(authOptions))?.user;
  if (!user) redirect("/login");
  if (user.role === "ADMIN") redirect("/dashboard/admin");
  if (user.role === "INSTRUCTOR") redirect("/dashboard/instructor");
  const done = (
    await db.studyCheck.findMany({
      where: { userId: user.id, lesson: { in: lessonKeys } },
    })
  ).map((r) => r.lesson);
  return (
    <Frame>
      <main>
        <h2>My learning</h2>
        <p>
          {user.name || user.email} · {done.length} of {lessonKeys.length}{" "}
          lessons complete
        </p>
        <progress value={done.length} max={lessonKeys.length} />
        <Catalog done={done} />
      </main>
    </Frame>
  );
}
