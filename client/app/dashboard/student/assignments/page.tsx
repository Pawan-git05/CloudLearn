'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, Clock, CheckCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { FloatingCard } from '@/components/dashboard/FloatingCard';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/dashboard/Toast';

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    fetch('/api/dashboard/assignments/123')
      .then(res => res.json())
      .then(data => {
        setAssignments(data.assignments);
        setLoading(false);
      });
  }, []);

  const handleSubmit = (id: string) => {
    toast('Assignment submitted successfully!', 'success');
    setAssignments(assignments.map(a => 
      a.id === id ? { ...a, status: 'SUBMITTED' } : a
    ));
  };

  if (loading) return <div className="p-8 flex justify-center"><div className="animate-spin h-8 w-8 border-4 border-orange-500 border-t-transparent rounded-full" /></div>;

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <Link href="/dashboard/student" className="inline-flex items-center gap-1.5 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors mb-3">
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
        <h1 className="text-3xl font-extrabold flex items-center gap-3">
          <ClipboardList className="text-orange-500 h-8 w-8" />
          Assignments
        </h1>
        <p className="text-muted-foreground mt-2">View pending tasks and submit your work.</p>
      </div>

      <div className="space-y-4">
        {assignments.map((assignment, i) => {
          const isSubmitted = assignment.status === 'SUBMITTED';
          const deadline = new Date(assignment.deadline).toLocaleDateString('en-US', {
            month: 'short', day: 'numeric', year: 'numeric'
          });

          return (
            <motion.div
              key={assignment.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <FloatingCard className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-l-4" style={{
                borderLeftColor: isSubmitted ? '#22c55e' : '#f97316'
              }}>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      isSubmitted ? 'bg-green-500/10 text-green-500' : 'bg-orange-500/10 text-orange-500'
                    }`}>
                      {assignment.status}
                    </span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Due {deadline}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-foreground">{assignment.title}</h3>
                  <p className="text-sm text-muted-foreground">{assignment.course}</p>
                </div>
                
                <div>
                  {isSubmitted ? (
                    <Button variant="outline" className="border-green-500/30 text-green-500 hover:bg-green-500/10" disabled>
                      <CheckCircle className="w-4 h-4 mr-2" /> Submitted
                    </Button>
                  ) : (
                    <Button onClick={() => handleSubmit(assignment.id)} className="bg-orange-500 hover:bg-orange-600 text-white font-bold w-full sm:w-auto">
                      Submit Work
                    </Button>
                  )}
                </div>
              </FloatingCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
