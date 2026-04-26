'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, PlusCircle, Upload, Loader2, CheckCircle } from 'lucide-react';

export default function InstructorNotesPage() {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSuccess(`Notes "${title}" uploaded!`);
      setTitle(''); setShowForm(false); setLoading(false);
      setTimeout(() => setSuccess(''), 3000);
    }, 1500);
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-between items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold flex items-center gap-3"><FileText className="text-yellow-500 h-8 w-8" /> Add Notes</h1>
          <p className="text-muted-foreground mt-2">Upload study materials for your students.</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="bg-yellow-500 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg hover:scale-105 transition-transform">
          <PlusCircle className="w-4 h-4" /> {showForm ? 'Cancel' : 'Upload Notes'}
        </button>
      </motion.div>
      {success && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-500 font-medium text-sm flex items-center gap-2 mb-6"><CheckCircle className="w-5 h-5" /> {success}</motion.div>}
      {showForm && (
        <motion.form initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} onSubmit={handleUpload} className="bg-white/50 dark:bg-zinc-900/50 border border-border rounded-2xl p-6 mb-6 space-y-4">
          <div>
            <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-2">Title</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Ch3 - Data Structures" className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-yellow-500/50" required />
          </div>
          <div>
            <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-2">Upload File</label>
            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-yellow-500/30 transition-colors cursor-pointer">
              <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Click or drag files here (PDF, DOC, PPT)</p>
            </div>
          </div>
          <button type="submit" disabled={loading} className="bg-yellow-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg disabled:opacity-50">
            {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Uploading...</> : <><Upload className="w-4 h-4" /> Upload</>}
          </button>
        </motion.form>
      )}
      <div className="bg-white/50 dark:bg-zinc-900/50 border border-border rounded-2xl p-8 flex flex-col items-center text-center">
        <FileText className="w-12 h-12 text-muted-foreground/30 mb-4" />
        <h3 className="font-bold text-lg">No notes uploaded yet</h3>
        <p className="text-sm text-muted-foreground mt-2">Upload materials that students can download and reference.</p>
      </div>
    </div>
  );
}
