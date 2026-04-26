'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, PlusCircle, Loader2, CheckCircle } from 'lucide-react';

export default function InstructorPracticePage() {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [difficulty, setDifficulty] = useState('EASY');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate creation
    setTimeout(() => {
      setSuccess(`Problem "${title}" created successfully!`);
      setTitle('');
      setDescription('');
      setShowForm(false);
      setLoading(false);
      setTimeout(() => setSuccess(''), 3000);
    }, 1500);
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold flex items-center gap-3">
            <Code2 className="text-purple-500 h-8 w-8" />
            Create Practice Problems
          </h1>
          <p className="text-muted-foreground mt-2">Add coding challenges for your students to solve.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-purple-600 hover:bg-purple-500 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-purple-500/25 transition-all hover:scale-105"
        >
          <PlusCircle className="w-4 h-4" /> {showForm ? 'Cancel' : 'Create Problem'}
        </button>
      </motion.div>

      {success && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-600 dark:text-green-400 font-medium text-sm flex items-center gap-2 mb-6">
          <CheckCircle className="w-5 h-5" /> {success}
        </motion.div>
      )}

      {showForm && (
        <motion.form
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleCreate}
          className="bg-white/50 dark:bg-zinc-900/50 border border-border rounded-2xl p-6 mb-6 space-y-4"
        >
          <div>
            <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-2">Problem Title</label>
            <input
              type="text" value={title} onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Two Sum"
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-purple-500/50 outline-none"
              required
            />
          </div>
          <div>
            <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-2">Difficulty</label>
            <div className="flex gap-2">
              {['EASY', 'MEDIUM', 'HARD'].map(d => (
                <button
                  key={d} type="button" onClick={() => setDifficulty(d)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                    difficulty === d 
                      ? d === 'EASY' ? 'bg-green-500 text-white' : d === 'MEDIUM' ? 'bg-yellow-500 text-white' : 'bg-red-500 text-white'
                      : 'bg-secondary text-muted-foreground hover:text-foreground'
                  }`}
                >{d}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-2">Description</label>
            <textarea
              value={description} onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the problem, constraints, and examples..."
              className="w-full bg-background border border-border rounded-xl px-4 py-3 h-32 resize-none text-sm focus:ring-2 focus:ring-purple-500/50 outline-none"
              required
            />
          </div>
          <button type="submit" disabled={loading} className="bg-purple-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg hover:scale-105 transition-transform disabled:opacity-50">
            {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Creating...</> : 'Create Problem'}
          </button>
        </motion.form>
      )}

      <div className="bg-white/50 dark:bg-zinc-900/50 border border-border rounded-2xl p-8 flex flex-col items-center justify-center text-center">
        <Code2 className="w-12 h-12 text-muted-foreground/30 mb-4" />
        <h3 className="font-bold text-lg">No problems created yet</h3>
        <p className="text-sm text-muted-foreground mt-2 max-w-md">Create coding problems that students can solve in the Practice Arena.</p>
      </div>
    </div>
  );
}
