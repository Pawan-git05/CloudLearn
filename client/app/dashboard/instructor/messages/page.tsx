'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2, CheckCircle, Users } from 'lucide-react';

export default function InstructorMessagesPage() {
  const [recipient, setRecipient] = useState('all');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSuccess('Message sent to all students!');
      setSubject(''); setMessage(''); setLoading(false);
      setTimeout(() => setSuccess(''), 3000);
    }, 1500);
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-extrabold flex items-center gap-3"><Send className="text-blue-500 h-8 w-8" /> Messages</h1>
        <p className="text-muted-foreground mt-2">Send announcements and messages to your students.</p>
      </motion.div>
      {success && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-500 font-medium text-sm flex items-center gap-2 mb-6"><CheckCircle className="w-5 h-5" /> {success}</motion.div>}
      <motion.form initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} onSubmit={handleSend} className="bg-white/50 dark:bg-zinc-900/50 border border-border rounded-2xl p-6 space-y-4 mb-6">
        <div>
          <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-2">Send To</label>
          <select value={recipient} onChange={(e) => setRecipient(e.target.value)} className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/50">
            <option value="all">All Students</option>
            <option value="course1">Students in: React.js Masterclass</option>
            <option value="course2">Students in: Python for Beginners</option>
          </select>
        </div>
        <div>
          <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-2">Subject</label>
          <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="e.g. Important: Exam Schedule Update" className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/50" required />
        </div>
        <div>
          <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-2">Message</label>
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write your message here..." className="w-full bg-background border border-border rounded-xl px-4 py-3 h-32 resize-none text-sm outline-none focus:ring-2 focus:ring-blue-500/50" required />
        </div>
        <button type="submit" disabled={loading} className="bg-blue-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg hover:scale-105 transition-transform disabled:opacity-50">
          {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</> : <><Send className="w-4 h-4" /> Send Message</>}
        </button>
      </motion.form>
      <div className="bg-white/50 dark:bg-zinc-900/50 border border-border rounded-2xl p-6">
        <h3 className="font-bold mb-4">Sent Messages</h3>
        <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
          <Send className="w-8 h-8 mb-2 opacity-30" />
          <p className="text-sm font-medium">No messages sent yet</p>
        </div>
      </div>
    </div>
  );
}
