'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Wand2, Loader2, BookOpen, Clock, CheckCircle } from 'lucide-react';

export default function CourseStudioPage() {
  const [prompt, setPrompt] = useState('');
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState<any>(null);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setGenerating(true);
    // Simulate AI generation
    setTimeout(() => {
      setGenerated({
        title: prompt,
        modules: [
          { name: 'Module 1: Introduction & Fundamentals', lessons: 4, duration: '2h 30m' },
          { name: 'Module 2: Core Concepts Deep Dive', lessons: 6, duration: '3h 45m' },
          { name: 'Module 3: Hands-on Projects', lessons: 5, duration: '4h 00m' },
          { name: 'Module 4: Advanced Topics', lessons: 4, duration: '2h 15m' },
          { name: 'Module 5: Final Assessment & Review', lessons: 3, duration: '1h 30m' },
        ]
      });
      setGenerating(false);
    }, 3000);
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-extrabold flex items-center gap-3">
          <Sparkles className="text-purple-500 h-8 w-8" />
          AI Course Studio
        </h1>
        <p className="text-muted-foreground mt-2">Describe your course idea and let AI generate a complete curriculum.</p>
      </motion.div>

      <div className="bg-white/50 dark:bg-zinc-900/50 border border-border rounded-2xl p-6 mb-6">
        <label className="text-sm font-bold text-muted-foreground uppercase tracking-wider block mb-3">Course Description</label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g. A comprehensive course on React.js covering hooks, state management, Next.js, and building real-world projects..."
          className="w-full bg-background border border-border rounded-xl p-4 h-32 resize-none focus:ring-2 focus:ring-purple-500/50 outline-none text-sm"
          disabled={generating}
        />
        <button
          onClick={handleGenerate}
          disabled={generating || !prompt.trim()}
          className="mt-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-purple-500/25 hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100"
        >
          {generating ? (
            <><Loader2 className="w-5 h-5 animate-spin" /> Generating with AI...</>
          ) : (
            <><Wand2 className="w-5 h-5" /> Generate Curriculum</>
          )}
        </button>
      </div>

      {generated && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/50 dark:bg-zinc-900/50 border border-border rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-black">{generated.title}</h2>
              <p className="text-sm text-muted-foreground">{generated.modules.length} Modules • AI Generated</p>
            </div>
            <button className="bg-primary text-primary-foreground px-5 py-2 rounded-xl font-bold text-sm shadow-lg hover:scale-105 transition-transform">
              Publish Course
            </button>
          </div>
          <div className="space-y-3">
            {generated.modules.map((mod: any, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 p-4 bg-background/50 border border-border rounded-xl hover:border-purple-500/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500 font-black text-sm">
                  {i + 1}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-sm">{mod.name}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-3">
                    <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" /> {mod.lessons} lessons</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {mod.duration}</span>
                  </p>
                </div>
                <CheckCircle className="w-5 h-5 text-green-500/50" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
