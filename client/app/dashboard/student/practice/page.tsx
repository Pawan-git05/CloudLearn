'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Play, Search, CheckCircle, Circle, AlertCircle, ArrowLeft } from 'lucide-react';
import { FloatingCard } from '@/components/dashboard/FloatingCard';
import Link from 'next/link';

export default function PracticeCatalogPage() {
  const [problems, setProblems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    // In actual use, get the logged-in user's ID
    const userId = "c769a917-010f-444c-b009-e8d16ed72ac0"; // using the test student ID generated earlier
    fetch(`/api/dashboard/practice/${userId}?difficulty=${filter}`)
      .then(res => res.json())
      .then(data => {
        setProblems(data.problems || []);
        setLoading(false);
      });
  }, [filter]);

  const difficultyColor = (diff: string) => {
    switch (diff) {
      case 'EASY': return 'text-green-500 bg-green-500/10';
      case 'MEDIUM': return 'text-yellow-500 bg-yellow-500/10';
      case 'HARD': return 'text-red-500 bg-red-500/10';
      default: return 'text-muted-foreground bg-secondary';
    }
  };

  const StatusIcon = ({ status }: { status: string }) => {
     if (status === 'SOLVED') return <CheckCircle className="w-5 h-5 text-green-500" />;
     if (status === 'ATTEMPTED') return <AlertCircle className="w-5 h-5 text-yellow-500" />;
     return <Circle className="w-5 h-5 text-muted-foreground/30" />;
  };

  if (loading) return <div className="p-8 flex justify-center"><div className="animate-spin h-8 w-8 border-4 border-purple-500 border-t-transparent rounded-full" /></div>;

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto flex flex-col h-full">
      <div className="mb-8 shrink-0">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <Link href="/dashboard/student" className="inline-flex items-center gap-1.5 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors mb-3">
              <ArrowLeft className="w-4 h-4" /> Back to Dashboard
            </Link>
            <h1 className="text-3xl font-extrabold flex items-center gap-3">
              <Code2 className="text-purple-500 h-8 w-8" />
              Practice Problems
            </h1>
            <p className="text-muted-foreground mt-2 mb-6 md:mb-0">Choose a coding challenge mapped directly to your curriculum.</p>
          </div>
        </div>
        
        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex bg-secondary p-1 rounded-xl">
            {['ALL', 'EASY', 'MEDIUM', 'HARD'].map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                  filter === f 
                    ? 'bg-purple-500 text-white shadow' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="relative max-w-sm w-full">
             <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
             <input type="text" placeholder="Search problems..." className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-2 focus:ring-2 focus:ring-purple-500/50 outline-none" />
          </div>
        </div>
      </div>

      {/* Problem List (Table style via CSS Grid) */}
      <div className="flex flex-col bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        
        {/* Header */}
        <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-secondary/50 border-b border-border text-xs font-bold text-muted-foreground uppercase tracking-wider">
           <div className="col-span-1 flex justify-center">Status</div>
           <div className="col-span-7">Title</div>
           <div className="col-span-2">Difficulty</div>
           <div className="col-span-2 text-right">Action</div>
        </div>

        {/* Rows */}
        <div className="divide-y divide-border">
          {problems.map((problem, i) => (
             <motion.div
               key={problem.id}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.05 }}
               className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-secondary/30 transition-colors group"
             >
                <div className="col-span-1 flex justify-center">
                   <StatusIcon status={problem.status} />
                </div>
                
                <div className="col-span-7 font-bold text-foreground group-hover:text-purple-500 transition-colors text-lg">
                   <Link href={`/dashboard/student/practice/problem/${problem.id}`} className="hover:underline">
                     {problem.title}
                   </Link>
                </div>
                
                <div className="col-span-2">
                   <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${difficultyColor(problem.difficulty)}`}>
                     {problem.difficulty}
                   </span>
                </div>
                
                <div className="col-span-2 flex justify-end">
                   <Link href={`/dashboard/student/practice/problem/${problem.id}`}>
                     <button className="px-4 py-2 bg-purple-500/10 text-purple-500 hover:bg-purple-500 hover:text-white rounded-lg text-sm font-bold transition-all flex items-center gap-2">
                       Solve <Play className="w-4 h-4 fill-current" />
                     </button>
                   </Link>
                </div>
             </motion.div>
          ))}
          {problems.length === 0 && (
             <div className="py-12 text-center text-muted-foreground">
                No problems found for this filter.
             </div>
          )}
        </div>
      </div>
    </div>
  );
}
