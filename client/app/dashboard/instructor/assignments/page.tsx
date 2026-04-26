'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, PlusCircle, Clock } from 'lucide-react';

export default function InstructorAssignmentsPage() {
  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold flex items-center gap-3">
            <CheckCircle2 className="text-orange-500 h-8 w-8" />
            Assignments & Evaluations
          </h1>
          <p className="text-muted-foreground mt-2">Create and manage assignments for your students.</p>
        </div>
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-orange-500/25 transition-all hover:scale-105">
          <PlusCircle className="w-4 h-4" /> New Assignment
        </button>
      </motion.div>

      <div className="bg-white/50 dark:bg-zinc-900/50 border border-border rounded-2xl p-8 flex flex-col items-center justify-center text-center">
        <CheckCircle2 className="w-12 h-12 text-muted-foreground/30 mb-4" />
        <h3 className="font-bold text-lg">No assignments created yet</h3>
        <p className="text-sm text-muted-foreground mt-2 max-w-md">Create your first assignment to evaluate your students. You can set deadlines, attach files, and grade submissions.</p>
      </div>
    </div>
  );
}
