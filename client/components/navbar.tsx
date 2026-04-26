'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useSession, signOut } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { GraduationCap, LogOut, User, Menu, X, BookOpen } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useState, useEffect } from 'react';
import { ThemeToggle } from '@/components/theme-toggle';

export function Navbar() {
  const { data: session } = useSession();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/60 dark:bg-black/40 backdrop-blur-2xl border-b border-gray-200/50 dark:border-white/10 shadow-lg shadow-black/5 dark:shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-rose-600 shadow-lg shadow-red-500/30 group-hover:shadow-[0_0_20px_rgba(239,68,68,0.6)] group-hover:scale-110 transition-all duration-300 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 z-0" />
            <GraduationCap className="h-5 w-5 text-white relative z-10" />
          </div>
          <div className="relative overflow-hidden py-1">
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white relative z-10">
              Cloud<span className="text-red-500 group-hover:drop-shadow-[0_0_10px_rgba(239,68,68,0.8)] transition-all duration-300">Learn</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 dark:via-white/30 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 z-20 skew-x-12" />
          </div>
        </Link>

        {/* Desktop Nav / Marquee */}
        <div className="hidden md:flex flex-1 items-center justify-center px-4 lg:px-12">
          <div className="relative overflow-hidden flex items-center h-8 rounded-full bg-slate-100/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 backdrop-blur-md max-w-[450px] w-full shadow-[0_0_15px_rgba(255,255,255,0.05)] group">
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/60 dark:via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-0" />
            <div className="w-full overflow-hidden whitespace-nowrap relative z-10 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
              <motion.div 
                className="inline-block text-xs font-bold text-slate-700 dark:text-gray-300 tracking-wider uppercase"
                animate={{ x: [0, -600] }}
                transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
              >
                <span className="mx-4 text-red-500">🔥</span> 50k+ students enrolled <span className="mx-4 text-red-500">🚀</span> New AI Courses Added <span className="mx-4 text-red-500">⚡</span> Get 50% Off Annual Plans <span className="mx-4 text-red-500">🔥</span> 50k+ students enrolled <span className="mx-4 text-red-500">🚀</span> New AI Courses Added <span className="mx-4 text-red-500">⚡</span> Get 50% Off Annual Plans
              </motion.div>
            </div>
          </div>
        </div>

        {/* Desktop Auth */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          {session?.user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="relative overflow-hidden group flex items-center gap-2.5 rounded-full px-3 py-1.5 border border-slate-200 dark:border-white/10 dark:bg-white/5 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-slate-300/50 dark:via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 z-0" />
                  <Avatar className="h-7 w-7 relative z-10">
                    <AvatarFallback className="bg-red-500 text-white text-xs font-semibold">
                      {session.user.email?.charAt(0).toUpperCase() || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm text-slate-700 dark:text-gray-200 font-medium max-w-[120px] truncate relative z-10">
                    {session.user.email}
                  </span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-white dark:bg-gray-900 border-slate-200 dark:border-white/10 text-slate-900 dark:text-white min-w-[180px]">
                <DropdownMenuItem
                  onClick={() => signOut()}
                  className="text-red-500 dark:text-red-400 cursor-pointer hover:text-red-600 dark:hover:text-red-300 hover:bg-red-50 focus:bg-red-50 focus:text-red-600 dark:hover:bg-red-500/10 dark:focus:bg-red-500/10 dark:focus:text-red-300"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sign out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link href="/login">
                <button className="relative overflow-hidden group text-sm font-medium text-slate-600 dark:text-gray-300 px-4 py-2 rounded-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-slate-300/50 dark:via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 z-0" />
                  <span className="relative z-10 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">Log In</span>
                </button>
              </Link>
              <Link href="/register">
                <button className="relative overflow-hidden group text-sm font-semibold text-white px-5 py-2 rounded-xl bg-red-500 transition-all duration-300 shadow-lg shadow-red-500/25 hover:shadow-[0_0_20px_rgba(239,68,68,0.6)]">
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 z-0" />
                  <span className="relative z-10">Sign Up</span>
                </button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            className="text-slate-600 hover:text-slate-900 dark:text-gray-300 dark:hover:text-white p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-gray-950/98 backdrop-blur-xl border-t border-white/10 px-4 py-4 flex flex-col gap-3">
          {!session?.user && (
            <Link href="/courses" className="text-gray-300 hover:text-white py-2 text-sm font-medium transition-colors" onClick={() => setMobileOpen(false)}>
              Browse Courses
            </Link>
          )}
          {/* Dashboard link removed per user request */}
          {!session?.user ? (
            <div className="flex flex-col gap-2 pt-2 border-t border-white/10">
              <Link href="/login" onClick={() => setMobileOpen(false)}>
                <button className="w-full text-sm font-medium text-gray-300 px-4 py-2.5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors">Log In</button>
              </Link>
              <Link href="/register" onClick={() => setMobileOpen(false)}>
                <button className="w-full text-sm font-semibold text-white px-4 py-2.5 rounded-lg bg-red-500 hover:bg-red-600 transition-colors">Sign Up Free</button>
              </Link>
            </div>
          ) : (
            <button onClick={() => signOut()} className="text-left text-red-400 text-sm py-2">Sign out</button>
          )}
        </div>
      )}
    </nav>
  );
}
