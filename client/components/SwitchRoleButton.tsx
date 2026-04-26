"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function SwitchRoleButton() {
  const { data: session, update } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const currentRole = session?.user?.role as string;
  const targetRole = currentRole === "INSTRUCTOR" ? "STUDENT" : "INSTRUCTOR";

  const handleSwitch = async () => {
    if (!session?.user?.id) return;
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/features/role/switch`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: session.user.id, newRole: targetRole }),
      });

      if (res.ok) {
        await update({ role: targetRole });
        router.push(targetRole === "INSTRUCTOR" ? "/dashboard/instructor" : "/dashboard/student");
      }
    } catch (error) {
      console.error("Failed to switch role", error);
    } finally {
      setLoading(false);
    }
  };

  if (!session) return null;

  return (
    <button 
      onClick={handleSwitch} 
      disabled={loading}
      className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-sm font-medium"
    >
      {loading ? "Switching..." : `Switch to ${targetRole}`}
    </button>
  );
}
