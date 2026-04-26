'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, DollarSign, BookOpen, TrendingUp, PlusCircle,
  BarChart, Sparkles, Wand2, CheckCircle2, Clock, LineChart, X,
  ClipboardList, Presentation, FileText, Code2
} from "lucide-react";
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { FloatingCard } from '@/components/dashboard/FloatingCard';

export default function InstructorOverview() {
  const { data: session } = useSession();
  const [showTutorial, setShowTutorial] = useState(false);
  const [showGraphModal, setShowGraphModal] = useState(false);

  const displayName = session?.user?.name || 'Professor';
  const isNewFaculty = true; // All stats are 0

  useEffect(() => {
    if (!localStorage.getItem('faculty_hasSeenTutorial')) {
      setShowTutorial(true);
    }
  }, []);

  const handleTutorialComplete = () => {
    localStorage.setItem('faculty_hasSeenTutorial', 'true');
    setShowTutorial(false);
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      {/* Faculty Onboarding Tutorial */}
      <AnimatePresence>
        {showTutorial && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white dark:bg-zinc-950 border border-border p-8 rounded-3xl max-w-lg w-full shadow-2xl text-center"
            >
              <Sparkles className="w-12 h-12 text-primary mb-4 mx-auto" />
              <h2 className="text-2xl font-black mb-2">Welcome to Faculty Panel! 🎓</h2>
              <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                This is your command center. Here's what you can do:
              </p>
              <div className="text-left space-y-3 mb-8">
                {[
                  { icon: Sparkles, text: 'AI Course Studio — Generate entire curriculums with AI', color: 'text-purple-500' },
                  { icon: Users, text: 'Student Analytics — Track enrolled students\' progress', color: 'text-blue-500' },
                  { icon: CheckCircle2, text: 'Assignments & Problems — Create assessments', color: 'text-orange-500' },
                  { icon: BookOpen, text: 'Notes & Lectures — Upload study materials and videos', color: 'text-green-500' },
                  { icon: LineChart, text: 'Messages & Feedback — Communicate with students', color: 'text-red-500' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <item.icon className={`w-5 h-5 ${item.color} shrink-0`} />
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
              <button 
                onClick={handleTutorialComplete}
                className="bg-primary text-primary-foreground px-8 py-3 rounded-xl font-bold shadow-lg hover:opacity-90 transition-opacity w-full"
              >
                Got it, let's go!
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          {isNewFaculty ? (
            <>Let's get started, <span className="text-red-500">{displayName}</span>! 🎓</>
          ) : (
            <>Welcome back, <span className="text-red-500">{displayName}</span> 👋</>
          )}
        </h1>
        <p className="text-muted-foreground mt-2">
          {isNewFaculty ? 'Create your first course using AI Studio to begin teaching.' : 'Here\'s your teaching overview for today.'}
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatsCard 
          title="Active Students" 
          value={0} 
          icon={Users} 
          colorTheme="blue" 
          delay={0.1} 
        />
        <StatsCard 
          title="Courses Managed" 
          value={0} 
          icon={BookOpen} 
          colorTheme="purple" 
          delay={0.2} 
        />
        <StatsCard 
          title="Total Assignments" 
          value={0} 
          icon={ClipboardList} 
          colorTheme="orange" 
          delay={0.3} 
        />
        <StatsCard 
          title="Pending Reviews" 
          value={0} 
          icon={Clock} 
          colorTheme="red" 
          delay={0.4} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Section */}
        <div className="lg:col-span-2">
          {/* Quick Access */}
          <div className="mb-4">
            <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-yellow-500" />
              Quick Access
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Manage Courses', desc: 'Create and edit your courses', icon: BookOpen, href: '/dashboard/instructor/courses', color: 'text-purple-500', bg: 'bg-purple-500/10' },
                { title: 'Review Assignments', desc: 'Grade student submissions', icon: CheckCircle2, href: '/dashboard/instructor/assignments', color: 'text-orange-500', bg: 'bg-orange-500/10' },
                { title: 'AI Studio', desc: 'Generate curriculums with AI', icon: Wand2, href: '/dashboard/instructor/studio', color: 'text-blue-500', bg: 'bg-blue-500/10' },
                { title: 'Student Progress', desc: 'Track class performance', icon: TrendingUp, href: '/dashboard/instructor/analytics', color: 'text-green-500', bg: 'bg-green-500/10' },
              ].map((mod, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                  <Link href={mod.href}>
                    <FloatingCard className="h-full cursor-pointer p-0 group overflow-hidden border-border hover:border-primary/30">
                      <div className="p-5 flex items-start gap-4">
                        <div className={`p-3 rounded-xl ${mod.bg}`}>
                          <mod.icon className={`h-6 w-6 ${mod.color}`} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">{mod.title}</h3>
                          <p className="text-sm text-muted-foreground mt-1">{mod.desc}</p>
                        </div>
                      </div>
                    </FloatingCard>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Getting Started Guide */}
          {isNewFaculty && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8"
            >
              <FloatingCard delay={0.3} className="bg-gradient-to-br from-primary/5 to-blue-500/5 border-dashed border-2 border-primary/20">
                <h3 className="font-black text-lg mb-4 flex items-center gap-2">
                  <Wand2 className="w-5 h-5 text-primary" /> Here's what you can do
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { step: '1', title: 'Create a Course', desc: 'Use the AI Studio to generate an entire curriculum in seconds.', icon: Wand2, color: 'text-purple-500' },
                    { step: '2', title: 'Add Problems', desc: 'Create coding problems and upload study materials.', icon: Code2, color: 'text-orange-500' },
                    { step: '3', title: 'Track Progress', desc: 'Monitor progress, send messages, and give feedback.', icon: BarChart, color: 'text-blue-500' },
                  ].map((item, i) => (
                    <div key={i} className="bg-background/80 border border-border rounded-xl p-4 hover:border-primary/30 transition-colors">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-black text-sm">{item.step}</div>
                        <item.icon className={`w-5 h-5 ${item.color}`} />
                      </div>
                      <h4 className="font-bold text-sm">{item.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </FloatingCard>
            </motion.div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <FloatingCard delay={0.4} className="h-full border-border">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-500" />
                Recent Activity
              </h3>
              <button onClick={() => setShowGraphModal(true)} className="text-xs text-primary hover:underline font-bold">
                View Graphs
              </button>
            </div>
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
              <Clock className="w-10 h-10 mb-3 opacity-30" />
              <p className="text-sm font-medium text-center">{isNewFaculty ? 'No activity yet — create your first course to get started!' : 'No recent activity found.'}</p>
            </div>
          </FloatingCard>
        </div>
      </div>

      {/* Graph Modal */}
      <AnimatePresence>
        {showGraphModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowGraphModal(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative w-full max-w-3xl bg-white dark:bg-zinc-950 border border-border rounded-3xl p-8 shadow-2xl z-10">
              <button onClick={() => setShowGraphModal(false)} className="absolute top-6 right-6 text-muted-foreground hover:text-foreground bg-secondary/50 rounded-full p-1.5"><X className="w-5 h-5"/></button>
              <h2 className="text-2xl font-black mb-4 flex items-center gap-2"><LineChart className="text-primary"/> Engagement Analytics</h2>
              <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                <BarChart className="w-12 h-12 mb-4 opacity-30" />
                <p className="font-medium">Analytics data will appear here once students enroll.</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
