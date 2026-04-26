'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, ArrowLeft, Star, User } from 'lucide-react';
import { FloatingCard } from '@/components/dashboard/FloatingCard';
import Link from 'next/link';

export default function StudentFeedbackPage() {
  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <Link href="/dashboard/student" className="inline-flex items-center gap-1.5 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors mb-3">
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
        <h1 className="text-3xl font-extrabold flex items-center gap-3">
          <MessageSquare className="text-cyan-500 h-8 w-8" />
          Teacher Feedback
        </h1>
        <p className="text-muted-foreground mt-2">View feedback and messages from your instructors.</p>
      </div>

      <div className="space-y-4">
        <FloatingCard className="p-6 border-dashed border-2 border-border bg-secondary/20 text-center" gradientHover={false}>
          <MessageSquare className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-50" />
          <h4 className="font-bold text-lg mb-1">No feedback yet</h4>
          <p className="text-sm text-muted-foreground">Your instructors' feedback on assignments and courses will appear here.</p>
        </FloatingCard>
      </div>
    </div>
  );
}
