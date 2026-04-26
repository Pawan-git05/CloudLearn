'use client';

import { motion } from 'framer-motion';
import { Users, Search, TrendingUp, BookOpen } from 'lucide-react';

export default function StudentAnalyticsPage() {
  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-extrabold flex items-center gap-3">
          <Users className="text-blue-500 h-8 w-8" />
          Student Analytics
        </h1>
        <p className="text-muted-foreground mt-2">Track enrollment, progress, and performance of your students.</p>
      </motion.div>

      <div className="mb-6">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input type="text" placeholder="Search students..." className="w-full bg-white/50 dark:bg-zinc-900/50 border border-border rounded-xl pl-10 pr-4 py-2.5 focus:ring-2 focus:ring-blue-500/50 outline-none text-sm" />
        </div>
      </div>

      <div className="bg-white/50 dark:bg-zinc-900/50 border border-border rounded-2xl overflow-hidden">
        <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-secondary/50 border-b border-border text-xs font-bold text-muted-foreground uppercase tracking-wider">
          <div className="col-span-4">Student</div>
          <div className="col-span-3">Course</div>
          <div className="col-span-2">Progress</div>
          <div className="col-span-3">Status</div>
        </div>
        <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
          <Users className="w-10 h-10 mb-3 opacity-30" />
          <p className="font-medium text-sm">No students enrolled yet</p>
          <p className="text-xs mt-1">Students will appear here once they enroll in your courses.</p>
        </div>
      </div>
    </div>
  );
}
