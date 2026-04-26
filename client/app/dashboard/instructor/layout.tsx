'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { motion } from 'framer-motion';
import { 
  BarChart, Sparkles, Users, CheckCircle2, MessageSquare, 
  FileText, Video, Code2, Send, LogOut, ChevronRight, Menu, X,
  GraduationCap
} from 'lucide-react';

const navItems = [
  { id: 'overview', label: 'Overview', icon: BarChart, href: '/dashboard/instructor' },
  { id: 'studio', label: 'Course Studio (AI)', icon: Sparkles, href: '/dashboard/instructor/studio' },
  { id: 'students', label: 'Student Analytics', icon: Users, href: '/dashboard/instructor/students' },
  { id: 'assignments', label: 'Assignments', icon: CheckCircle2, href: '/dashboard/instructor/assignments' },
  { id: 'practice', label: 'Create Problems', icon: Code2, href: '/dashboard/instructor/practice' },
  { id: 'notes', label: 'Add Notes', icon: FileText, href: '/dashboard/instructor/notes' },
  { id: 'lectures', label: 'Video Lectures', icon: Video, href: '/dashboard/instructor/lectures' },
  { id: 'messages', label: 'Messages', icon: Send, href: '/dashboard/instructor/messages' },
  { id: 'feedback', label: 'Send Feedback', icon: MessageSquare, href: '/dashboard/instructor/feedback' },
];

export default function InstructorLayout({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const firstName = session?.user?.name?.split(' ')[0] || 'Professor';

  if (!mounted) return null;

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Subtle grid background */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-0" />
      
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-72 border-r border-border bg-white/50 dark:bg-zinc-950/50 backdrop-blur-xl flex-col fixed h-full z-30">
        <div className="p-6 border-b border-border">
          <Link href="/" className="flex items-center gap-2.5 group mb-4 relative">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-rose-600 shadow-lg shadow-red-500/30 group-hover:shadow-[0_0_20px_rgba(239,68,68,0.6)] group-hover:scale-110 transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 z-0" />
              <GraduationCap className="h-5 w-5 text-white relative z-10" />
            </div>
            <div className="relative overflow-hidden py-1">
              <span className="text-xl font-bold tracking-tight text-foreground whitespace-nowrap relative z-10">
                Cloud<span className="text-red-500 group-hover:drop-shadow-[0_0_10px_rgba(239,68,68,0.8)] transition-all duration-300">Learn</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 dark:via-white/30 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 z-20 skew-x-12" />
            </div>
          </Link>
          <div className="mt-2">
            <p className="text-sm font-bold text-foreground">Faculty Panel</p>
            <p className="text-xs text-muted-foreground mt-0.5">Welcome, {firstName}</p>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== '/dashboard/instructor' && pathname.startsWith(item.href));
            return (
              <Link key={item.id} href={item.href}>
                <div className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium text-sm ${
                  isActive 
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' 
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}>
                  <Icon className="w-5 h-5" />
                  {item.label}
                  {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <button
            onClick={() => signOut({ callbackUrl: '/login' })}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-red-500 hover:bg-red-500/10 border border-red-500/20 hover:border-red-500/40 transition-all duration-200 w-full justify-center"
          >
            <LogOut className="h-4 w-4" />
            Log Out
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-red-500 to-rose-600">
            <GraduationCap className="h-4 w-4 text-white" />
          </div>
          <span className="font-bold">Faculty Panel</span>
        </Link>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 rounded-lg hover:bg-secondary">
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {mobileOpen && (
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <motion.div 
            initial={{ x: -300 }} animate={{ x: 0 }}
            className="w-72 h-full bg-background border-r border-border p-4 space-y-1"
            onClick={(e) => e.stopPropagation()}
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link key={item.id} href={item.href} onClick={() => setMobileOpen(false)}>
                  <div className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${
                    isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-secondary'
                  }`}>
                    <Icon className="w-5 h-5" /> {item.label}
                  </div>
                </Link>
              );
            })}
            <button
              onClick={() => signOut({ callbackUrl: '/login' })}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-red-500 hover:bg-red-500/10 border border-red-500/20 w-full justify-center mt-4"
            >
              <LogOut className="h-4 w-4" /> Log Out
            </button>
          </motion.div>
        </motion.div>
      )}

      {/* Main Content */}
      <main className="flex-1 lg:ml-72 min-h-screen pt-14 lg:pt-0 relative z-10">
        {children}
      </main>
    </div>
  );
}
