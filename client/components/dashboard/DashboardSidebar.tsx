'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  BookOpen, 
  ClipboardList, 
  Code2, 
  Video, 
  FileText, 
  TrendingUp,
  Settings,
  GraduationCap,
  LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSession, signOut } from 'next-auth/react';

const NAV_ITEMS = [
  { name: 'Overview', href: '/dashboard/student', icon: LayoutDashboard },
  { name: 'Courses', href: '/dashboard/student/courses', icon: BookOpen },
  { name: 'Assignments', href: '/dashboard/student/assignments', icon: ClipboardList },
  { name: 'Practice', href: '/dashboard/student/practice', icon: Code2 },
  { name: 'Lectures', href: '/dashboard/student/lectures', icon: Video },
  { name: 'Notes', href: '/dashboard/student/notes', icon: FileText },
  { name: 'Progress', href: '/dashboard/student/progress', icon: TrendingUp },
];

export function DashboardSidebar({ collapsed }: { collapsed: boolean }) {
  const pathname = usePathname();
  const { data: session } = useSession();

  const userName = session?.user?.name || 'Student';
  const userInitial = userName.charAt(0).toUpperCase();

  return (
    <aside 
      className={cn(
        "h-screen sticky top-0 border-r border-border bg-card/50 backdrop-blur-xl transition-all duration-300 flex flex-col",
        collapsed ? "w-[80px]" : "w-[260px]"
      )}
    >
      {/* Logo Area */}
      <div className="h-16 flex items-center justify-center border-b border-border/50">
        <Link href="/" className="flex items-center gap-2 group relative">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-rose-600 shadow-lg shadow-red-500/30 group-hover:shadow-[0_0_20px_rgba(239,68,68,0.6)] group-hover:scale-110 transition-all duration-300 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 z-0" />
            <GraduationCap className="h-5 w-5 text-white relative z-10" />
          </div>
          {!collapsed && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="relative overflow-hidden py-1"
            >
              <span className="text-xl font-bold tracking-tight text-foreground whitespace-nowrap relative z-10">
                Cloud<span className="text-red-500 group-hover:drop-shadow-[0_0_10px_rgba(239,68,68,0.8)] transition-all duration-300">Learn</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 dark:via-white/30 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 z-20 skew-x-12" />
            </motion.div>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <div className="flex-1 py-6 px-3 flex flex-col gap-2 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link key={item.name} href={item.href}>
              <div
                className={cn(
                  "relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group cursor-pointer overflow-hidden",
                  isActive 
                    ? "text-red-500 bg-red-500/10 font-medium" 
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-red-500/10 rounded-xl"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <Icon className={cn("h-5 w-5 shrink-0 z-10", isActive && "text-red-500")} />
                {!collapsed && (
                  <span className="z-10 truncate whitespace-nowrap">{item.name}</span>
                )}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Footer: Profile */}
      <div className="p-4 border-t border-border/50">
        <div className={cn(
          "flex items-center gap-3 rounded-xl p-2",
          !collapsed && "hover:bg-white/5 cursor-pointer transition-colors"
        )}>
          <div className="h-10 w-10 shrink-0 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
            {userInitial}
          </div>
          {!collapsed && (
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-bold text-foreground truncate">{userName}</span>
              <span className="text-xs text-muted-foreground truncate">{session?.user?.email}</span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
