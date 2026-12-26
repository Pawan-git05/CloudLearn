import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

import { redirect } from "next/navigation";

export default async function Dashboard() {
  const user = (await getServerSession(authOptions))?.user;
  if (!user) redirect("/login");
  if (user.role === "ADMIN") redirect("/dashboard/admin");
  if (user.role === "INSTRUCTOR") redirect("/dashboard/instructor");
  redirect("/courses");
}
