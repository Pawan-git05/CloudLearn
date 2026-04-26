'use client';

import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  CheckCircle, 
  Clock, 
  Code2, 
  Trophy,
  TrendingUp,
  ArrowRight,
  PlayCircle,
  ClipboardList,
  Eye
} from 'lucide-react';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { FloatingCard } from '@/components/dashboard/FloatingCard';
import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { COURSES, getCourseById } from '@/lib/coursesData';
import {
  Blocks, Network, Cpu, Database, Box, Globe, Brain, Shield,
  Server, Cloud, FileCode, Link as LinkIcon, GitBranch, Binary,
  BarChart3, Settings
} from 'lucide-react';

const ICON_MAP: Record<string, any> = {
  Blocks, Network, Cpu, Database, Box, Globe, Brain, Shield,
  Server, Cloud, FileCode, Link: LinkIcon, GitBranch, Binary,
  BarChart3, Settings,
};

// --- Onboarding Tutorial Component ---
function OnboardingTutorial({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "Welcome to CloudLearn! 🚀",
      content: "We're excited to have you here. Let's take a quick tour of your new dashboard so you know exactly where everything is.",
      icon: <Trophy className="w-12 h-12 text-yellow-500 mb-4 mx-auto" />
    },
    {
      title: "Track Your Progress",
      content: "At the top, you'll see your stats. Right now everything is zero, but as you enroll in courses and solve problems, these numbers will grow!",
      icon: <TrendingUp className="w-12 h-12 text-blue-500 mb-4 mx-auto" />
    },
    {
      title: "Quick Access Menu",
      content: "Use these cards to quickly jump to your Courses, Assignments, or the Practice Arena where you can write code.",
      icon: <BookOpen className="w-12 h-12 text-green-500 mb-4 mx-auto" />
    },
    {
      title: "Ready to start?",
      content: "Head over to the 'Browse Courses' section in the top navigation to enroll in your first course. Happy learning!",
      icon: <CheckCircle className="w-12 h-12 text-red-500 mb-4 mx-auto" />
    }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-zinc-950 border border-border p-8 rounded-3xl max-w-md w-full shadow-2xl relative text-center"
      >
        {steps[step].icon}
        <h2 className="text-2xl font-black mb-2">{steps[step].title}</h2>
        <p className="text-muted-foreground mb-8 text-sm leading-relaxed">{steps[step].content}</p>
        
        <div className="flex items-center justify-between mt-4">
          <div className="flex gap-2">
            {steps.map((_, i) => (
              <div key={i} className={`h-2 rounded-full transition-all ${i === step ? 'w-6 bg-primary' : 'w-2 bg-secondary'}`} />
            ))}
          </div>
          <button 
            onClick={() => {
              if (step < steps.length - 1) setStep(step + 1);
              else onComplete();
            }}
            className="bg-primary text-primary-foreground px-6 py-2 rounded-xl font-bold shadow-lg hover:opacity-90 transition-opacity"
          >
            {step < steps.length - 1 ? 'Next' : 'Get Started'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}


// Animation variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
};

export default function StudentDashboardHub() {
  const { data: session } = useSession();
  const [data, setData] = useState<any>(null);
  const [showTutorial, setShowTutorial] = useState(false);

  useEffect(() => {
    // Fetch dashboard data
    fetch(`/api/dashboard/student/${session?.user?.id || '123'}`)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(d => {
        setData(d);
        // If they have 0 enrollments, they are probably a new user
        if (d.stats.enrolled === 0 && !localStorage.getItem('hasSeenTutorial')) {
          setShowTutorial(true);
        }
      })
      .catch(err => {
        console.error('Failed to load dashboard data:', err);
        // Provide fallback data so the page still renders
        setData({
          stats: { enrolled: 0, completed: 0, assignmentsDue: 0, problemsSolved: 0 },
          inProgressCourses: [],
          recentActivity: [],
        });
        if (!localStorage.getItem('hasSeenTutorial')) {
          setShowTutorial(true);
        }
      });
  }, [session]);

  const handleTutorialComplete = () => {
    localStorage.setItem('hasSeenTutorial', 'true');
    setShowTutorial(false);
  };

  const displayName = session?.user?.name || 'Student';

  if (!data) return <div className="p-8 flex justify-center"><div className="animate-spin h-8 w-8 border-4 border-red-500 border-t-transparent rounded-full" /></div>;

  const isNewUser = data.stats.enrolled === 0;

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto relative">
      <AnimatePresence>
        {showTutorial && <OnboardingTutorial onComplete={handleTutorialComplete} />}
      </AnimatePresence>
      {/* Header Segment */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          {isNewUser ? (
            <>Hey <span className="text-red-500">{displayName}</span>, glad you're here! 🎉</>
          ) : (
            <>Welcome back, <span className="text-red-500">{displayName}</span> 👋</>
          )}
        </h1>
        <p className="text-muted-foreground mt-2">
          {isNewUser 
            ? "Your learning journey starts now. Explore the dashboard and enroll in your first course!" 
            : "Here's what's happening with your learning journey today."}
        </p>
      </motion.div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatsCard 
          title="Enrolled" 
          value={data.stats.enrolled} 
          icon={BookOpen} 
          colorTheme="blue" 
          delay={0.1} 
        />
        <StatsCard 
          title="Completed" 
          value={data.stats.completed} 
          icon={CheckCircle} 
          colorTheme="green" 
          delay={0.2} 
          trend={{ value: 12, isUp: true }}
        />
        <StatsCard 
          title="Assignments Due" 
          value={data.stats.assignmentsDue} 
          icon={ClipboardList} 
          colorTheme="orange" 
          delay={0.3} 
        />
        <StatsCard 
          title="Problems Solved" 
          value={data.stats.problemsSolved} 
          icon={Code2} 
          colorTheme="purple" 
          delay={0.4} 
          trend={{ value: 8, isUp: true }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Navigation Modules */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Trophy className="h-5 w-5 text-yellow-500" />
              Quick Access
            </h2>
          </div>
          
          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {[
              { title: 'Browse Courses', desc: 'Discover and enroll in new courses', icon: BookOpen, href: '/courses', color: 'text-red-500', bg: 'bg-red-500/10' },
              { title: 'My Courses', desc: 'Resume where you left off', icon: PlayCircle, href: '/dashboard/student/courses', color: 'text-blue-500', bg: 'bg-blue-500/10' },
              { title: 'Assignments', desc: 'Check pending submissions', icon: ClipboardList, href: '/dashboard/student/assignments', color: 'text-orange-500', bg: 'bg-orange-500/10' },
              { title: 'Practice Arena', desc: 'Solve coding problems', icon: Code2, href: '/dashboard/student/practice', color: 'text-purple-500', bg: 'bg-purple-500/10' },
              { title: 'Progress Insights', desc: 'View your analytics', icon: TrendingUp, href: '/dashboard/student/progress', color: 'text-green-500', bg: 'bg-green-500/10' },
              { title: 'Feedback', desc: 'View feedback from your teachers', icon: Clock, href: '/dashboard/student/feedback', color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
            ].map((mod, i) => (
              <motion.div variants={item} key={i}>
                <Link href={mod.href}>
                  <FloatingCard className="h-full cursor-pointer p-0 group overflow-hidden border-border hover:border-red-500/30">
                    <div className="p-5 flex items-start gap-4">
                      <div className={`p-3 rounded-xl ${mod.bg}`}>
                        <mod.icon className={`h-6 w-6 ${mod.color}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-foreground group-hover:text-red-500 transition-colors">{mod.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{mod.desc}</p>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0 mt-3">
                        <ArrowRight className="h-5 w-5 text-red-500" />
                      </div>
                    </div>
                  </FloatingCard>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Continue Learning - uses localStorage visit tracking */}
          <div className="mt-10">
            <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
              <PlayCircle className="h-5 w-5 text-red-500" />
              Continue Learning
            </h2>
            <div className="space-y-3">
              {(() => {
                // Get recently visited courses from localStorage
                let visitedMap: Record<string, { lastVisited: string; visitCount: number }> = {};
                try { visitedMap = JSON.parse(localStorage.getItem('cloudlearn_visited_courses') || '{}'); } catch {}
                
                const visitedCourses = Object.entries(visitedMap)
                  .map(([id, info]) => ({ course: getCourseById(id), ...info }))
                  .filter(v => v.course)
                  .sort((a, b) => new Date(b.lastVisited).getTime() - new Date(a.lastVisited).getTime())
                  .slice(0, 4);

                if (visitedCourses.length === 0) {
                  return (
                    <FloatingCard delay={0.5} className="p-6 border-dashed border-2 border-border bg-secondary/20 text-center" gradientHover={false}>
                      <BookOpen className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-50" />
                      <h4 className="font-bold text-lg mb-1">Your journey starts here!</h4>
                      <p className="text-sm text-muted-foreground mb-4">You haven't visited any courses yet. Browse our catalog to start learning.</p>
                      <Link href="/courses">
                        <button className="bg-primary text-primary-foreground px-6 py-2 rounded-xl text-sm font-bold shadow-lg hover:scale-105 transition-transform">
                          Browse Courses Catalog
                        </button>
                      </Link>
                    </FloatingCard>
                  );
                }

                return visitedCourses.map((v, i) => {
                  const c = v.course!;
                  const Icon = ICON_MAP[c.icon] || BookOpen;
                  const ago = (() => {
                    const diff = Date.now() - new Date(v.lastVisited).getTime();
                    const mins = Math.floor(diff / 60000);
                    if (mins < 1) return 'Just now';
                    if (mins < 60) return `${mins}m ago`;
                    const hrs = Math.floor(mins / 60);
                    if (hrs < 24) return `${hrs}h ago`;
                    return `${Math.floor(hrs / 24)}d ago`;
                  })();

                  return (
                    <FloatingCard key={c.id} delay={0.5 + i * 0.1} className="p-4" gradientHover={false}>
                      <div className="flex items-center gap-4">
                        <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center shrink-0`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-sm truncate">{c.title}</h4>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {ago}</span>
                            <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {v.visitCount} visits</span>
                            <span>{c.topics.length} topics</span>
                          </div>
                        </div>
                        <Link href={`/courses/${c.id}`}>
                          <button className="px-4 py-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-lg text-sm font-bold transition-colors whitespace-nowrap">
                            Resume
                          </button>
                        </Link>
                      </div>
                    </FloatingCard>
                  );
                });
              })()}
            </div>
          </div>
        </div>

        {/* Sidebar / Activity */}
        <div className="lg:col-span-1">
          <FloatingCard delay={0.4} className="h-full border-border">
            <h2 className="text-lg font-bold flex items-center gap-2 mb-6">
              <Clock className="h-5 w-5 text-blue-500" />
              Recent Activity
            </h2>
            <div className="relative border-l border-border ml-3 space-y-6 pb-4">
              {isNewUser ? (
                <div className="relative pl-6">
                  <div className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-gray-500" />
                  <p className="text-sm font-medium">Account created</p>
                  <p className="text-xs text-muted-foreground mt-1">Just now</p>
                </div>
              ) : (
                data.recentActivity.map((act: any, i: number) => (
                  <div key={i} className="relative pl-6">
                    {/* Timeline dot */}
                    <div className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background ${
                      act.type === 'assignment' ? 'bg-orange-500' :
                      act.type === 'course' ? 'bg-blue-500' : 'bg-purple-500'
                    }`} />
                    <p className="text-sm font-medium">{act.desc}</p>
                    <p className="text-xs text-muted-foreground mt-1">{act.time}</p>
                  </div>
                ))
              )}
            </div>
          </FloatingCard>
        </div>

      </div>
    </div>
  );
}
