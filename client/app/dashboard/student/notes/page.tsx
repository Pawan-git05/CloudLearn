'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Search, ArrowLeft } from 'lucide-react';
import { FloatingCard } from '@/components/dashboard/FloatingCard';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotesPage() {
  const [notes, setNotes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/dashboard/notes/123')
      .then(res => res.json())
      .then(data => {
        setNotes(data.notes);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-8 flex justify-center"><div className="animate-spin h-8 w-8 border-4 border-yellow-500 border-t-transparent rounded-full" /></div>;

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <Link href="/dashboard/student" className="inline-flex items-center gap-1.5 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors mb-3">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
          <h1 className="text-3xl font-extrabold flex items-center gap-3">
            <FileText className="text-yellow-500 h-8 w-8" />
            Study Notes
          </h1>
          <p className="text-muted-foreground mt-2">Access and download course materials and resources.</p>
        </div>

        <div className="relative max-w-xs w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search notes..." 
            className="w-full bg-secondary border border-border rounded-lg pl-9 pr-4 py-2 focus:ring-2 focus:ring-yellow-500/50 outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {notes.map((note, i) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <FloatingCard className="p-5 flex flex-col h-full hover:border-yellow-500/30">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-yellow-500/10 rounded-xl">
                  <FileText className="w-6 h-6 text-yellow-500" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg leading-tight">{note.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{note.course}</p>
                </div>
              </div>
              
              <div className="mt-auto pt-4 flex items-center justify-between border-t border-border/50">
                <div className="flex gap-3 text-xs text-muted-foreground font-medium">
                   <span>{note.type}</span>
                   <span>•</span>
                   <span>{note.size}</span>
                </div>
                <Button variant="ghost" size="sm" className="text-yellow-500 hover:bg-yellow-500/10 hover:text-yellow-600 p-2">
                   <Download className="w-4 h-4" />
                </Button>
              </div>
            </FloatingCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
