"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardTopbar } from "@/components/dashboard/DashboardTopbar";
import { ToastProvider } from "@/components/dashboard/Toast";

export default function StudentDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
    // Auto-collapse on small screens
    if (window.innerWidth < 1024) {
      setSidebarCollapsed(true);
    }
  }, []);

  const path = usePathname();
  if (
    [
      "/dashboard/student",
      "/dashboard/student/courses",
      "/dashboard/student/progress",
    ].includes(path)
  )
    return children;
  if (!mounted) return null;

  return (
    <ToastProvider>
      <div className="flex min-h-screen bg-background selection:bg-red-500/30">
        <DashboardSidebar collapsed={sidebarCollapsed} />

        <div className="flex-1 flex flex-col min-w-0 transition-all duration-300">
          <DashboardTopbar
            toggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
          />

          {/* Subtle tech background */}
          <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-0" />

          <main className="flex-1 overflow-x-hidden relative z-10">
            {children}
          </main>
        </div>
      </div>
    </ToastProvider>
  );
}
