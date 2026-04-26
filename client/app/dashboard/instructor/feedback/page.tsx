'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Send, Loader2, CheckCircle, Star } from 'lucide-react';

export default function InstructorFeedbackPage() {
  const [student, setStudent] = useState('');
  const [feedback, setFeedback] = useState('');
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSuccess('Feedback sent to student!');
      setStudent(''); setFeedback(''); setRating(0); setLoading(false);
      setTimeout(() => setSuccess(''), 3000);
    }, 1500);
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-extrabold flex items-center gap-3"><MessageSquare className="text-green-500 h-8 w-8" /> Send Feedback</h1>
        <p className="text-muted-foreground mt-2">Provide performance feedback to individual students.</p>
      </motion.div>
      {success && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-500 font-medium text-sm flex items-center gap-2 mb-6"><CheckCircle className="w-5 h-5" /> {success}</motion.div>}
      <motion.form initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} onSubmit={handleSend} className="bg-white/50 dark:bg-zinc-900/50 border border-border rounded-2xl p-6 space-y-4 mb-6">
        <div>
          <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-2">Student Email</label>
          <input type="email" value={student} onChange={(e) => setStudent(e.target.value)} placeholder="student@example.com" className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-500/50" required />
        </div>
        <div>
          <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-2">Rating</label>
          <div className="flex gap-1">
            {[1,2,3,4,5].map(s => (
              <button key={s} type="button" onClick={() => setRating(s)} className="p-1">
                <Star className={`w-7 h-7 transition-colors ${s <= rating ? 'text-yellow-500 fill-yellow-500' : 'text-muted-foreground/30'}`} />
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-2">Feedback</label>
          <textarea value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="Write detailed feedback..." className="w-full bg-background border border-border rounded-xl px-4 py-3 h-32 resize-none text-sm outline-none focus:ring-2 focus:ring-green-500/50" required />
        </div>
        <button type="submit" disabled={loading} className="bg-green-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg hover:scale-105 transition-transform disabled:opacity-50">
          {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</> : <><Send className="w-4 h-4" /> Send Feedback</>}
        </button>
      </motion.form>
      <div className="bg-white/50 dark:bg-zinc-900/50 border border-border rounded-2xl p-6">
        <h3 className="font-bold mb-4">Sent Feedback</h3>
        <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
          <MessageSquare className="w-8 h-8 mb-2 opacity-30" />
          <p className="text-sm font-medium">No feedback sent yet</p>
        </div>
      </div>
    </div>
  );
}
