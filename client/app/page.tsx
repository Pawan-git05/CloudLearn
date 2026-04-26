'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Footer } from '@/components/footer';
import { Navbar } from '@/components/navbar';
import { ArrowRight, BookOpen, BrainCircuit, LineChart, PlayCircle, Users, Zap, Search, HelpCircle, Code2, MonitorPlay, ChevronRight, Heart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { trpc } from '@/components/providers/trpc-provider';

// Floating Mock UI Components
const FloatingCard = ({ children, delay, className }: { children: React.ReactNode, delay: number, className: string }) => (
  <motion.div
    initial={{ y: 20, opacity: 0 }}
    animate={{ y: [0, -15, 0], opacity: 1 }}
    transition={{ 
      opacity: { duration: 0.8, delay },
      y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay }
    }}
    className={`absolute shadow-[0_15px_40px_-10px_rgba(225,29,72,0.4)] dark:shadow-[0_15px_40px_-10px_rgba(225,29,72,0.4)] rounded-2xl overflow-hidden backdrop-blur-xl bg-white/95 dark:bg-zinc-900/95 border border-red-500/20 dark:border-red-500/20 z-10 transition-all duration-300 hover:shadow-[0_15px_50px_-5px_rgba(225,29,72,0.6)] ${className}`}
  >
    {children}
  </motion.div>
);

// Fallback stats while loading or if error occurs
const defaultStats = [
  { value: '50K+', label: 'Students Enrolled' },
  { value: '1,200+', label: 'Premium Courses' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '200+', label: 'Expert Instructors' },
];

const rotatingRoles = [
  { name: "Pawan Singh", role: "Backend Engineer", color: "from-blue-500 to-indigo-500", initials: "PS" },
  { name: "Simran Sountiyal", role: "Database Engineer", color: "from-purple-500 to-pink-500", initials: "SS" },
  { name: "Shorya Gusain", role: "Stripe & Webhook Eng.", color: "from-emerald-500 to-teal-500", initials: "SG" },
  { name: "Harshit Sirikoti", role: "Frontend Engineer", color: "from-orange-500 to-red-500", initials: "HS" },
];

const WaveText = ({ 
  text, 
  baseDelay = 0, 
  jumpHeight = 10, 
  redStartIdx = -1,
  redEndIdx = -1
}: { 
  text: string, 
  baseDelay?: number, 
  jumpHeight?: number,
  redStartIdx?: number,
  redEndIdx?: number
}) => {
  let charCount = 0;
  return (
    <>
      {text.split(" ").map((word, wordIdx) => (
        <span key={`word-${wordIdx}`} className="inline-block whitespace-nowrap mr-[0.25em]">
          {word.split("").map((char) => {
            const currentIdx = charCount++;
            const isRed = currentIdx >= redStartIdx && currentIdx <= redEndIdx;
            return (
              <motion.span
                key={`char-${currentIdx}`}
                className={`inline-block ${isRed ? 'text-red-500' : 'text-inherit'}`}
                animate={{ y: [0, -jumpHeight, 0] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: (currentIdx + baseDelay) * 0.05
                }}
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      ))}
    </>
  );
};

// Dynamic floating components for the hero section
const DynamicGraphCard = () => {
  const [dataPoints, setDataPoints] = useState([40, 60, 30, 80, 50, 90, 70]);
  const [activeUsers, setActiveUsers] = useState(1204);
  const [completionRate, setCompletionRate] = useState(87);
  
  useEffect(() => {
    const interval = setInterval(() => {
      // Shift data points left and add a new random one
      setDataPoints(prev => {
        const next = [...prev.slice(1)];
        next.push(Math.max(15, Math.min(100, prev[prev.length - 1] + (Math.random() * 60 - 30))));
        return next;
      });
      // Randomize numbers to simulate live server data
      setActiveUsers(prev => prev + Math.floor(Math.random() * 5) - 2);
      setCompletionRate(prev => Math.min(99, Math.max(75, prev + Math.floor(Math.random() * 3) - 1)));
    }, 800); // Faster updates
    return () => clearInterval(interval);
  }, []);

  return (
    <FloatingCard delay={0.8} className="bottom-[5%] right-[5%] w-[280px] p-5 bg-white dark:bg-zinc-900 z-30 shadow-[0_15px_40px_-10px_rgba(34,197,94,0.3)] border-green-500/20">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <div className="text-sm font-bold text-foreground">Live Analytics</div>
        </div>
        <LineChart className="w-4 h-4 text-green-500" />
      </div>
      
      <div className="flex justify-between items-end mb-4">
        <div>
          <div className="text-[10px] text-muted-foreground uppercase font-bold mb-1">Active Users</div>
          <motion.div 
            key={activeUsers}
            initial={{ opacity: 0.5, y: -2 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-black text-foreground leading-none"
          >
            {activeUsers.toLocaleString()}
          </motion.div>
        </div>
        <div className="text-right">
          <div className="text-[10px] text-muted-foreground uppercase font-bold mb-1">Avg. Completion</div>
          <div className="text-lg font-bold text-green-500 leading-none">{completionRate}%</div>
        </div>
      </div>

      <div className="flex items-end gap-1.5 h-16 w-full mt-2">
        {dataPoints.map((h, i) => (
          <motion.div 
            key={i} 
            className="flex-1 bg-green-500/20 dark:bg-green-500/30 transition-all rounded-t-sm" 
            animate={{ height: `${h}%` }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          />
        ))}
      </div>
    </FloatingCard>
  );
};

const DynamicCodeCard = () => {
  const codeLines = [
    "<span class='text-pink-500'>import</span> { useState } <span class='text-pink-500'>from</span> 'react';",
    "<span class='text-blue-500'>export default</span> <span class='text-pink-500'>function</span> <span class='text-yellow-500'>App</span>() {",
    "  <span class='text-pink-500'>const</span> [data] = <span class='text-blue-500'>useQuery</span>(API);",
    "  <span class='text-blue-500'>return</span> (",
    "    &lt;<span class='text-green-500'>div</span>&gt;{data}&lt;/<span class='text-green-500'>div</span>&gt;",
    "  );",
    "}"
  ];
  
  const [visibleLines, setVisibleLines] = useState<number>(1);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleLines(prev => (prev >= codeLines.length ? 1 : prev + 1));
    }, 800);
    return () => clearInterval(interval);
  }, [codeLines.length]);

  return (
    <FloatingCard delay={0.6} className="top-5 right-[0%] w-[280px] p-4 bg-white dark:bg-zinc-950 z-10">
      <div className="flex items-center justify-between mb-3 border-b border-slate-200 dark:border-zinc-800 pb-2">
        <span className="text-xs font-mono text-muted-foreground flex items-center gap-2">
          main.tsx <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
        </span>
        <Code2 className="w-4 h-4 text-primary animate-pulse" />
      </div>
      <div className="font-mono text-[11px] leading-relaxed text-slate-600 dark:text-slate-300 space-y-1 h-[120px]">
        {codeLines.slice(0, visibleLines).map((line, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, x: -5 }} 
            animate={{ opacity: 1, x: 0 }}
            className={i === 2 || i === 3 || i === 4 ? "ml-4" : ""}
            dangerouslySetInnerHTML={{ __html: line }} 
          />
        ))}
        <motion.div 
          animate={{ opacity: [1, 0, 1] }} 
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="w-2 h-3 bg-primary inline-block ml-1 mt-1 align-middle"
        />
      </div>
    </FloatingCard>
  );
};

const DynamicQuizCard = () => {
  const [step, setStep] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setStep(prev => (prev + 1) % 4);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <FloatingCard delay={0.4} className="top-[55%] left-0 w-[260px] p-4 bg-white dark:bg-zinc-900 z-30 shadow-[0_15px_40px_-10px_rgba(249,115,22,0.3)] border-orange-500/20">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center">
          <BrainCircuit className={`w-5 h-5 text-orange-500 ${step < 3 ? 'animate-pulse' : ''}`} />
        </div>
        <div>
          <div className="text-sm font-bold text-foreground">AI Quiz Generator</div>
          <div className="text-xs text-muted-foreground">
            {step === 0 && "Analyzing lesson..."}
            {step === 1 && "Formulating prompt..."}
            {step === 2 && "Generating options..."}
            {step === 3 && "Quiz ready!"}
          </div>
        </div>
      </div>
      <div className="space-y-3 relative h-[90px]">
        {step < 3 ? (
          <div className="flex flex-col gap-3">
            <motion.div animate={{ width: step === 0 ? '60%' : '100%' }} transition={{ duration: 0.5 }} className="h-3 bg-slate-200 dark:bg-zinc-800 rounded-md" />
            <motion.div animate={{ width: step <= 1 ? '30%' : '80%' }} transition={{ duration: 0.5 }} className="h-3 bg-slate-200 dark:bg-zinc-800 rounded-md" />
            <motion.div animate={{ width: step <= 2 ? '10%' : '90%' }} transition={{ duration: 0.5 }} className="h-3 bg-slate-200 dark:bg-zinc-800 rounded-md" />
          </div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-2">
            <p className="text-[11px] font-medium leading-tight">What does `useState` return?</p>
            <div className="grid grid-cols-2 gap-2 mt-1">
              <div className="text-[10px] bg-slate-100 dark:bg-zinc-800 p-1.5 rounded text-center border border-transparent">Value</div>
              <div className="text-[10px] bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/30 p-1.5 rounded text-center">Array [state, set]</div>
              <div className="text-[10px] bg-slate-100 dark:bg-zinc-800 p-1.5 rounded text-center border border-transparent">Object</div>
              <div className="text-[10px] bg-slate-100 dark:bg-zinc-800 p-1.5 rounded text-center border border-transparent">Function</div>
            </div>
          </motion.div>
        )}
      </div>
    </FloatingCard>
  );
};

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  const { data: session } = useSession();
  const userRole = (session?.user as any)?.role;

  const { data: statsData } = trpc.course.getStats.useQuery(undefined, {
    staleTime: 5 * 60 * 1000, // Cache for 5 mins
  });

  const displayStats = statsData ? [
    { value: statsData.studentsCount, label: 'Students Enrolled' },
    { value: statsData.coursesCount, label: 'Premium Courses' },
    { value: statsData.satisfactionRate, label: 'Satisfaction Rate' },
    { value: statsData.instructorsCount, label: 'Expert Instructors' },
  ] : defaultStats;

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % rotatingRoles.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden">
      
      <div className="relative bg-background/60 backdrop-blur-2xl z-50">
        <Navbar />
        {/* Subtle premium separator line */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-300 dark:via-white/10 to-transparent opacity-80" />
      </div>

      <main className="relative z-10 flex flex-col items-center">
        {/* === HERO SECTION === */}
        <section className="relative w-full max-w-7xl mx-auto px-6 py-24 md:py-32 flex flex-col lg:flex-row items-center min-h-[calc(100vh-80px)]">
          
          {/* Left / Text Side */}
          <div className="w-full lg:w-1/2 flex flex-col items-start text-left z-20">
            {/* Platform badge removed as per request */}

            {/* Main Header Container */}
            <div className="mb-2">
              <h1 className="text-[4rem] md:text-[6rem] lg:text-[7rem] font-extrabold tracking-tight mb-2 leading-[1.1] text-foreground">
                <WaveText text="CloudLearn" jumpHeight={12} redStartIdx={5} redEndIdx={9} />
              </h1>

              <motion.h2 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-2xl md:text-3xl text-foreground font-bold tracking-tight mb-6"
              >
                Your AI-powered learning engine
              </motion.h2>
            </div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-lg md:text-xl text-muted-foreground w-full max-w-lg mb-10 leading-relaxed font-medium"
            >
              A next-generation platform designed for performance and intelligence. Experience adaptive learning, real-time analytics, and AI-driven growth.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-10"
            >
              {!session && (
                <Link href="/register">
                  <button className="relative overflow-hidden group h-14 px-8 w-full sm:w-auto rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-bold transition-all hover:shadow-[0_0_40px_rgba(239,68,68,0.6)] flex items-center justify-center gap-2 text-lg shadow-[0_0_40px_-10px_rgba(239,68,68,0.8)]">
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 z-0" />
                    <span className="relative z-10 flex items-center gap-2">Get Started Free <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></span>
                  </button>
                </Link>
              )}
              {session && (
                <Link href={userRole === 'INSTRUCTOR' ? '/dashboard/instructor' : '/dashboard/student'}>
                  <button className="relative overflow-hidden group h-14 px-8 w-full sm:w-auto rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-bold transition-all hover:shadow-[0_0_40px_rgba(239,68,68,0.6)] flex items-center justify-center gap-2 text-lg shadow-[0_0_40px_-10px_rgba(239,68,68,0.8)]">
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 z-0" />
                    <span className="relative z-10 flex items-center gap-2">Go to Dashboard <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></span>
                  </button>
                </Link>
              )}
              {(userRole === 'STUDENT' || !session) && (
                <Link href="/courses">
                  <button className="relative overflow-hidden group h-14 px-8 w-full sm:w-auto rounded-lg bg-secondary hover:bg-secondary/80 text-secondary-foreground font-bold transition-all hover:shadow-[0_0_40px_rgba(255,255,255,0.1)] dark:hover:shadow-[0_0_40px_rgba(255,255,255,0.05)] flex items-center justify-center gap-2 text-lg">
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 dark:via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 z-0" />
                    <span className="relative z-10 flex items-center gap-2">Explore Courses <ArrowRight className="w-5 h-5 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" /></span>
                  </button>
                </Link>
              )}
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="flex flex-col items-start gap-4 mt-2 pt-8 border-t border-border/50 w-full"
            >
              <div className="text-xl md:text-2xl font-bold text-foreground flex items-center gap-2">
                Built by Team Prime Coders 
                <motion.span 
                  animate={{ scale: [1, 1.3, 1], rotate: [0, 15, -15, 0] }} 
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }} 
                  className="inline-block ml-1"
                >
                  <Heart className="w-6 h-6 text-red-500 fill-red-500 drop-shadow-md" />
                </motion.span>
              </div>

              <motion.div 
                key={roleIndex} 
                className="inline-block mt-2 h-[80px]"
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', damping: 15 }}
              >
                <div className="inline-flex items-center gap-4 bg-white/95 dark:bg-zinc-900/95 border border-red-500/30 px-4 py-3 rounded-full md:rounded-2xl shadow-[0_0_35px_-5px_rgba(225,29,72,0.4)] dark:shadow-[0_0_35px_-5px_rgba(225,29,72,0.4)] backdrop-blur-md pr-6 hover:shadow-[0_0_45px_-5px_rgba(225,29,72,0.6)] hover:border-red-500/50 transition-all duration-300">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-slate-200 dark:bg-zinc-800 flex flex-shrink-0 items-center justify-center font-bold text-lg md:text-xl text-muted-foreground border-2 border-primary/20 overflow-hidden relative">
                    {/* NOTE: You can add an <img src="..." /> here later for photos! */}
                    {rotatingRoles[roleIndex].initials}
                  </div>
                  <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
                    <span className="text-xl md:text-2xl font-extrabold text-foreground tracking-tight">
                      {rotatingRoles[roleIndex].name}
                    </span>
                    <span className={`px-4 py-1 rounded-full text-xs md:text-sm font-bold text-white bg-gradient-to-r ${rotatingRoles[roleIndex].color} shadow-lg whitespace-nowrap`}>
                      {rotatingRoles[roleIndex].role}
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right / Visual Product Showcase */}
          <div className="w-full lg:w-1/2 h-[500px] lg:h-[600px] relative hidden md:block">
            {mounted && (
              <>
                {/* Center Core Video Card */}
                <FloatingCard delay={0.2} className="top-[10%] left-[10%] w-[380px] h-[240px] p-0 border border-slate-200 dark:border-white/10 shadow-2xl z-20">
                  <div className="w-full h-full bg-slate-900 rounded-t-xl relative overflow-hidden flex flex-col group cursor-pointer">
                    <img src="https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&auto=format&fit=crop&q=80" alt="Code" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="w-full h-8 bg-zinc-950/80 backdrop-blur-md flex items-center px-4 gap-2 z-10 border-b border-white/10">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                    </div>
                    <div className="flex-1 flex items-center justify-center z-10">
                      <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center shadow-[0_0_30px_rgba(239,68,68,0.4)] group-hover:scale-110 transition-transform">
                        <PlayCircle className="w-8 h-8 text-white ml-1" />
                      </div>
                    </div>
                    <div className="h-14 bg-zinc-900/90 backdrop-blur-md border-t border-white/10 z-10 flex items-center px-4">
                      <div className="w-full flex items-center gap-3">
                        <div className="h-1 bg-red-500 w-1/3 rounded-full" />
                        <div className="h-1 bg-zinc-700 flex-1 rounded-full" />
                        <span className="text-xs text-white/50 font-mono">12:04 / 34:10</span>
                      </div>
                    </div>
                  </div>
                </FloatingCard>

                {/* Dynamic AI Quiz Card */}
                <DynamicQuizCard />

                {/* Dynamic Code Snippet Card */}
                <DynamicCodeCard />

                {/* Dynamic Progress Stats Card */}
                <DynamicGraphCard />
              </>
            )}
          </div>
        </section>

        {/* === STATS BORDER SECTION === */}
        <section className="w-full border-y border-border bg-secondary/50 py-12">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
            {displayStats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="text-3xl md:text-5xl font-black text-foreground mb-2">{stat.value}</div>
                <div className="text-sm font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* === BENTO BOX FEATURES (CodeHelp Style) === */}
        <section className="w-full max-w-7xl mx-auto px-6 py-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4">A complete ecosystem for success.</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg font-medium">
              We provide the best tools to write code, test your knowledge, and track your growth seamlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
            
            {/* Bento Card 1 (Large) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02, y: -5 }}
              viewport={{ once: true }}
              className="md:col-span-2 row-span-1 rounded-3xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl border border-border p-8 relative overflow-hidden group hover:border-red-500/50 hover:shadow-[0_10px_40px_-10px_rgba(239,68,68,0.4)] transition-all duration-500 cursor-default"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 dark:via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-20" />
              <div className="relative z-10 w-full md:w-2/3 h-full flex flex-col justify-center">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <MonitorPlay className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Immersive Video Player</h3>
                <p className="text-muted-foreground font-medium">High quality, fast-loading, zero-buffering video lessons. Pause, rewind, and take notes smoothly alongside the lesson.</p>
              </div>
              <div className="absolute right-[-10%] top-[20%] w-64 h-64 bg-primary/5 blur-[80px] rounded-full z-0 pointer-events-none group-hover:bg-primary/15 transition-colors duration-500" />
            </motion.div>

            {/* Bento Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02, y: -5 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="col-span-1 row-span-1 border border-border rounded-3xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl p-8 relative overflow-hidden group hover:border-orange-500/50 hover:shadow-[0_10px_40px_-10px_rgba(249,115,22,0.4)] transition-all duration-500 cursor-default shadow-sm"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 dark:via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-20" />
              <div className="absolute right-[-20%] bottom-[-20%] w-32 h-32 bg-orange-500/10 blur-[50px] rounded-full z-0 pointer-events-none group-hover:bg-orange-500/20 transition-colors duration-500" />
              <div className="relative z-10 w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-4">
                <BrainCircuit className="w-6 h-6 text-orange-500" />
              </div>
              <h3 className="text-2xl font-bold mb-2">AI Quizzes</h3>
              <p className="text-muted-foreground font-medium">End-of-chapter quizzes generated on the fly to test your understanding.</p>
            </motion.div>

            {/* Bento Card 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02, y: -5 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="md:col-span-2 row-span-1 border border-border rounded-3xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl p-8 relative overflow-hidden group hover:border-green-500/50 hover:shadow-[0_10px_40px_-10px_rgba(34,197,94,0.4)] transition-all duration-500 cursor-default"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 dark:via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-20" />
              <div className="absolute right-[-10%] top-[20%] w-48 h-48 bg-green-500/5 blur-[60px] rounded-full z-0 pointer-events-none group-hover:bg-green-500/15 transition-colors duration-500" />
              <div className="relative z-10 w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center mb-4">
                <LineChart className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Deep Analytics</h3>
              <p className="text-muted-foreground font-medium">Track your exact hours learned and mastery percentages effortlessly.</p>
            </motion.div>

            {/* Bento Card 4 (Large) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02, y: -5 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="col-span-1 lg:col-span-3 row-span-1 border border-border rounded-3xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl p-8 relative overflow-hidden group hover:border-blue-500/50 hover:shadow-[0_10px_40px_-10px_rgba(59,130,246,0.4)] transition-all duration-500 cursor-default"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 dark:via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-20" />
              <div className="relative z-10 w-full md:w-2/3 h-full flex flex-col justify-center">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
                  <Search className="w-6 h-6 text-blue-500" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Advanced Search & Filtering</h3>
                <p className="text-muted-foreground font-medium">Instantly find the exact topic you need across hundreds of hours of video material, transcripts, and quizzes.</p>
              </div>
              <div className="absolute right-[-10%] top-[20%] w-64 h-64 bg-blue-500/5 blur-[80px] rounded-full z-0 pointer-events-none" />
            </motion.div>
          </div>
        </section>

        {/* === WHY CHOOSE CLOUDLEARN === */}
        <section className="w-full border-t border-border bg-background py-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-black mb-4">Why build with CloudLearn?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg font-medium">
                We're not just another video player. We've completely re-engineered the learning experience to match how developers actually learn and grow.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="flex flex-col text-center items-center group relative overflow-hidden bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl border border-border hover:border-red-500/50 p-8 rounded-3xl hover:shadow-[0_10px_40px_-10px_rgba(239,68,68,0.4)] transition-all duration-500 hover:-translate-y-2 cursor-default">
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 dark:via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-0" />
                <div className="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 group-hover:bg-red-500/20 transition-all duration-500">
                  <MonitorPlay className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 relative z-10 group-hover:text-primary transition-colors">Distraction-Free Focus</h3>
                <p className="text-muted-foreground relative z-10">Focus entirely on the code and the lecture without algorithmic sidebars stealing your attention or slowing you down.</p>
              </div>
              <div className="flex flex-col text-center items-center group relative overflow-hidden bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl border border-border hover:border-orange-500/50 p-8 rounded-3xl hover:shadow-[0_10px_40px_-10px_rgba(249,115,22,0.4)] transition-all duration-500 hover:-translate-y-2 cursor-default">
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 dark:via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-0" />
                <div className="w-16 h-16 rounded-2xl bg-orange-500/10 flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 group-hover:bg-orange-500/20 transition-all duration-500">
                  <BrainCircuit className="w-8 h-8 text-orange-500" />
                </div>
                <h3 className="text-xl font-bold mb-3 relative z-10 group-hover:text-orange-500 transition-colors">Adaptive Roadmaps</h3>
                <p className="text-muted-foreground relative z-10">Skip what you already know, focus on what you don't. Our AI adjusts your learning roadmap in real-time based on test scores.</p>
              </div>
              <div className="flex flex-col text-center items-center group relative overflow-hidden bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl border border-border hover:border-green-500/50 p-8 rounded-3xl hover:shadow-[0_10px_40px_-10px_rgba(34,197,94,0.4)] transition-all duration-500 hover:-translate-y-2 cursor-default">
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 dark:via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-0" />
                <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 group-hover:bg-green-500/20 transition-all duration-500">
                  <Code2 className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-xl font-bold mb-3 relative z-10 group-hover:text-green-500 transition-colors">Learn by Doing</h3>
                <p className="text-muted-foreground relative z-10">Don't just watch videos blindly. Code alongside your instructors with robust integrated templates directly in the browser.</p>
              </div>
            </div>
          </div>
        </section>

        {/* === INTERACTIVE TEMPLATES SHOWCASE === */}
        <section className="w-full py-32 bg-secondary/40 relative overflow-hidden border-t border-border">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <div className="lg:w-1/3 flex flex-col items-start text-left">
                <h2 className="text-3xl md:text-5xl font-black mb-4">Production-Ready Templates</h2>
                <p className="text-muted-foreground text-lg font-medium mb-6 mt-2">
                  Never start from an empty folder again. Clone our premium starter templates with a single click and dive right into the core concepts without worrying about config files.
                </p>
                <button className="relative overflow-hidden group px-6 py-3 rounded-lg bg-primary/10 text-primary font-bold hover:bg-primary/20 transition-all hover:shadow-[0_0_30px_rgba(239,68,68,0.2)] flex items-center gap-2 mt-2">
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 dark:via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 z-0" />
                  <span className="relative z-10 flex items-center gap-2">View Template Library <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
                </button>
              </div>
              
              <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
                <Link href="/courses">
                  <motion.div 
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl border border-border p-6 rounded-3xl hover:border-blue-500/50 hover:shadow-[0_10px_40px_-10px_rgba(49,120,198,0.4)] transition-all duration-500 cursor-pointer group h-full relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 dark:via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-20" />
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-blue-500/10 text-blue-500 font-black rounded-lg flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform">TS</div>
                      <h4 className="text-xl font-bold mb-2">TypeScript Serverless API</h4>
                      <p className="text-muted-foreground font-medium">Pre-configured AWS Lambda template with full end-to-end type safety and automated testing.</p>
                    </div>
                  </motion.div>
                </Link>

                <Link href="/courses">
                  <motion.div 
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl border border-border p-6 rounded-3xl hover:border-slate-500/50 hover:shadow-[0_10px_40px_-10px_rgba(255,255,255,0.2)] transition-all duration-500 cursor-pointer group h-full relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 dark:via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-20" />
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-black dark:bg-white text-white dark:text-black font-black rounded-lg flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform">Nx</div>
                      <h4 className="text-xl font-bold mb-2">Next.js Ultimate Stack</h4>
                      <p className="text-muted-foreground font-medium">The exact stack professionals use: Next.js App router, TailwindCSS, Prisma ORM, and Stripe backend.</p>
                    </div>
                  </motion.div>
                </Link>

                <Link href="/courses">
                  <motion.div 
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl border border-border p-6 rounded-3xl hover:border-yellow-500/50 hover:shadow-[0_10px_40px_-10px_rgba(247,223,30,0.4)] transition-all duration-500 cursor-pointer group h-full relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 dark:via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-20" />
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-yellow-400/20 text-yellow-600 dark:text-yellow-500 font-black rounded-lg flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform">JS</div>
                      <h4 className="text-xl font-bold mb-2">Vanilla JS Micro-Frontends</h4>
                      <p className="text-muted-foreground font-medium">Learn advanced DOM manipulation without frameworks. Module federation template included.</p>
                    </div>
                  </motion.div>
                </Link>

                <Link href="/courses">
                  <motion.div 
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="bg-white/40 dark:bg-zinc-900/40 backdrop-blur-xl border border-border p-6 flex flex-col items-center justify-center rounded-3xl border-dashed hover:border-primary/50 hover:shadow-[0_10px_40px_-10px_rgba(239,68,68,0.3)] transition-all duration-500 cursor-pointer opacity-80 hover:opacity-100 group h-full min-h-[200px] relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 dark:via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-20" />
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center mb-2 group-hover:bg-primary/10 group-hover:text-primary group-hover:border-primary/50 transition-colors">
                        <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                      <h4 className="text-lg font-bold text-muted-foreground group-hover:text-foreground transition-colors">View 40+ more</h4>
                    </div>
                  </motion.div>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* === CTA SECTION === */}
        <section className="w-full py-32 relative overflow-hidden flex items-center justify-center text-center">
          <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
          <div className="relative z-10 max-w-3xl px-6">
            {!session ? (
              <>
                <h2 className="text-4xl md:text-6xl font-black mb-6 text-foreground">Launch Your Career Today</h2>
                <p className="text-lg text-muted-foreground mb-10 font-medium">Join thousands of successful students who changed their lives with structured learning.</p>
                <Link href="/register">
                  <button className="relative overflow-hidden group h-16 px-12 rounded-xl bg-foreground text-background hover:bg-foreground/90 font-bold transition-all shadow-xl hover:shadow-[0_0_40px_rgba(0,0,0,0.3)] dark:hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] flex items-center mx-auto gap-3 text-lg">
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 dark:via-black/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 z-0" />
                    <span className="relative z-10 flex items-center gap-3">Create Free Account <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></span>
                  </button>
                </Link>
              </>
            ) : (
              <>
                <h2 className="text-4xl md:text-6xl font-black mb-6 text-foreground">Continue Your Journey</h2>
                <p className="text-lg text-muted-foreground mb-10 font-medium">
                  {userRole === 'INSTRUCTOR' 
                    ? "Manage your courses, view student progress, and inspire the next generation of developers."
                    : "Pick up right where you left off. Dive back into your courses and keep pushing your skills."}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link href={userRole === 'INSTRUCTOR' ? '/dashboard/instructor' : '/dashboard/student'}>
                    <button className="relative overflow-hidden group h-16 px-12 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-bold transition-all hover:shadow-[0_0_40px_rgba(239,68,68,0.5)] shadow-xl shadow-red-500/20 flex items-center gap-3 text-lg">
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 z-0" />
                      <span className="relative z-10 flex items-center gap-3">Go to Dashboard <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></span>
                    </button>
                  </Link>
                  {userRole !== 'INSTRUCTOR' && (
                    <Link href="/courses">
                      <button className="relative overflow-hidden group h-16 px-12 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 font-bold transition-all hover:shadow-[0_0_40px_rgba(255,255,255,0.1)] dark:hover:shadow-[0_0_40px_rgba(255,255,255,0.05)] flex items-center gap-3 text-lg">
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 dark:via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 z-0" />
                        <span className="relative z-10 flex items-center gap-3">Explore More Courses <ArrowRight className="w-5 h-5 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" /></span>
                      </button>
                    </Link>
                  )}
                </div>
              </>
            )}
          </div>
        </section>
      </main>

      <div className="relative z-50 bg-background border-t border-border">
        <Footer />
      </div>
    </div>
  );
}
