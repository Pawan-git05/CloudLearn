'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle2, ChevronRight, Play, TerminalSquare, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CodeEditor from '@/components/CodeEditor';
import { useToast } from '@/components/dashboard/Toast';
import ReactMarkdown from 'react-markdown';

export default function ProblemPage() {
  const { id } = useParams();
  const router = useRouter();
  const toast = useToast();
  
  const [problem, setProblem] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Editor specific state managed here and passed down or wrapped via Provider
  // For simplicity, we just pass the problemId down to the CodeEditor.

  useEffect(() => {
    fetch(`/api/dashboard/practice/problem/${id}`)
      .then(res => res.json())
      .then(data => {
        if (data.error) {
           toast("Problem not found", "error");
           router.push('/dashboard/student/practice');
           return;
        }
        setProblem(data.problem);
        setLoading(false);
      });
  }, [id]);

  const difficultyColor = (diff: string) => {
    switch (diff) {
      case 'EASY': return 'text-green-500 bg-green-500/10';
      case 'MEDIUM': return 'text-yellow-500 bg-yellow-500/10';
      case 'HARD': return 'text-red-500 bg-red-500/10';
      default: return 'text-muted-foreground bg-secondary';
    }
  };

  if (loading) return <div className="p-8 flex justify-center h-screen items-center"><div className="animate-spin h-8 w-8 border-4 border-purple-500 border-t-transparent rounded-full" /></div>;

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col pt-0">
      
      {/* Top Header */}
      <div className="h-14 px-4 flex items-center justify-between border-b border-border bg-background/50 shrink-0">
        <div className="flex items-center gap-4">
           <button onClick={() => router.push('/dashboard/student/practice')} className="text-muted-foreground hover:text-foreground flex items-center gap-1 text-sm font-medium transition-colors">
             <ArrowLeft className="w-4 h-4" /> Problem List
           </button>
           <div className="h-4 w-px bg-border hidden sm:block" />
           <h1 className="font-bold hidden sm:block">{problem.title}</h1>
        </div>
      </div>

      {/* Main Split Interface */}
      <div className="flex-1 flex flex-col md:flex-row min-h-0 bg-background">
        
        {/* Left Side: Description */}
        <div className="w-full md:w-1/2 lg:w-5/12 overflow-y-auto border-r border-border p-6 flex flex-col">
           <h1 className="text-2xl font-extrabold mb-3">{problem.title}</h1>
           <div className="flex items-center gap-3 mb-8">
              <span className={`text-xs font-bold px-2 py-1 rounded-md ${difficultyColor(problem.difficulty)}`}>
                {problem.difficulty}
              </span>
           </div>

           {/* Markdown Description */}
           <div className="prose prose-invert prose-purple max-w-none mb-8 text-sm text-foreground/90">
             <ReactMarkdown>{problem.description}</ReactMarkdown>
           </div>

           {/* Examples */}
           {problem.examples && Array.isArray(problem.examples) && (
             <div className="space-y-4 mb-8">
               <h3 className="font-bold font-lg">Examples</h3>
               {problem.examples.map((ex: any, i: number) => (
                 <div key={i} className="bg-secondary p-4 rounded-xl border border-border">
                   <p className="text-sm font-mono mb-2"><strong className="text-muted-foreground">Input:</strong> {ex.input}</p>
                   <p className="text-sm font-mono"><strong className="text-muted-foreground">Output:</strong> {ex.output}</p>
                 </div>
               ))}
             </div>
           )}

           {/* Constraints */}
           {problem.constraints && (
             <div className="mt-auto pt-6 border-t border-border">
               <h3 className="font-bold text-sm text-muted-foreground mb-3 flex items-center gap-2">
                 Constraints
               </h3>
               <div className="bg-secondary/50 p-4 rounded-xl text-xs font-mono">
                 <ReactMarkdown>{problem.constraints}</ReactMarkdown>
               </div>
             </div>
           )}
        </div>

        {/* Right Side: Editor */}
        <div className="w-full md:w-1/2 lg:w-7/12 flex flex-col min-h-0 bg-zinc-950">
           <CodeEditor problemId={problem.id} starterCode={problem.starterCode} />
        </div>
        
      </div>
    </div>
  );
}
