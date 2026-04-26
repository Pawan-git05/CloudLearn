'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  BookOpen, TrendingUp, Activity, GraduationCap,
  CheckCircle, Clock, Star, ArrowRight,
} from 'lucide-react';
import RuledPage from '@/components/notebook/RuledPage';
import NotebookSpine from '@/components/notebook/NotebookSpine';
import BookmarkTab from '@/components/notebook/BookmarkTab';
import StickyNote from '@/components/notebook/StickyNote';
import { useSession } from 'next-auth/react';

// ─── Data ─────────────────────────────────────────────────────────────────────
const COURSES: any[] = [];

const ACTIVITY: any[] = [];

const BOOKMARKS = [
  { key: 'courses',  label: 'My Courses', color: '#2e4a7a', Icon: BookOpen    },
  { key: 'progress', label: 'Progress',   color: '#3d6b40', Icon: TrendingUp  },
  { key: 'activity', label: 'Activity',   color: '#7c2033', Icon: Activity    },
] as const;

type Section = 'courses' | 'progress' | 'activity';

// ─── Progress Ring ────────────────────────────────────────────────────────────
function ProgressRing({ value, size = 80, color = '#2e4a7a', label }: {
  value: number; size?: number; color?: string; label: string;
}) {
  const r = (size - 10) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (value / 100) * circ;
  return (
    <div className="flex flex-col items-center gap-1">
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e5e7eb" strokeWidth="6" />
        <motion.circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none" stroke={color} strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: circ - dash }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
        <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central"
          style={{ fontFamily: 'var(--font-caveat)', fontSize: '16px', fill: '#2c1810', fontWeight: 700 }}>
          {value}%
        </text>
      </svg>
      <span className="text-xs text-center" style={{ fontFamily: 'var(--font-lato)', color: '#7c5c3b', maxWidth: 80 }}>{label}</span>
    </div>
  );
}

// ─── Courses Section ──────────────────────────────────────────────────────────
function CoursesSection() {
  return (
    <div className="h-full flex flex-col gap-4 pl-10 pr-6 py-6">
      <h2 style={{ fontFamily: 'var(--font-caveat)', fontSize: '1.8rem', color: '#2c1810', fontWeight: 700 }}>
        📚 My Courses
      </h2>
      <div className="flex flex-col gap-3 flex-1 overflow-y-auto">
        {COURSES.map((course, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 + 0.2, duration: 0.4 }}
            className="group relative rounded-lg p-4 transition-all duration-200 hover:shadow-md"
            style={{
              background: 'rgba(255,255,255,0.6)',
              border: '1px solid rgba(200,217,232,0.5)',
              backdropFilter: 'blur(4px)',
            }}
          >
            {/* Colored left border */}
            <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-lg" style={{ background: course.color }} />
            <div className="pl-2">
              <h3 style={{ fontFamily: 'var(--font-patrick-hand)', fontSize: '1.05rem', color: '#2c1810' }}>
                {course.title}
              </h3>
              <p className="text-xs mb-2" style={{ color: '#7c5c3b', fontFamily: 'var(--font-lato)' }}>
                {course.instructor} · {course.lessons} lessons
              </p>
              {/* Pencil-style progress bar */}
              <div className="relative h-2 rounded-full overflow-hidden" style={{ background: 'rgba(200,217,232,0.4)' }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, ${course.color}cc, ${course.color})` }}
                  initial={{ width: 0 }}
                  animate={{ width: `${course.progress}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1 + 0.3, ease: 'easeOut' }}
                />
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-xs" style={{ color: '#a09080', fontFamily: 'var(--font-lato)' }}>Progress</span>
                <span className="text-xs font-semibold" style={{ color: course.color, fontFamily: 'var(--font-lato)' }}>
                  {course.progress}%
                </span>
              </div>
            </div>
          </motion.div>
        ))}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <Link
            href="/courses"
            className="flex items-center gap-2 text-sm mt-1 group w-fit"
            style={{ fontFamily: 'var(--font-patrick-hand)', color: '#2e4a7a', fontSize: '1rem' }}
          >
            Browse more courses
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

// ─── Progress Section ─────────────────────────────────────────────────────────
function ProgressSection() {
  return (
    <div className="h-full flex flex-col gap-5 pl-10 pr-6 py-6">
      <h2 style={{ fontFamily: 'var(--font-caveat)', fontSize: '1.8rem', color: '#2c1810', fontWeight: 700 }}>
        📈 Progress Overview
      </h2>
      {/* Rings */}
      <div className="flex justify-around flex-wrap gap-4">
        <ProgressRing value={75} color="#2e4a7a" label="ML Course"   />
        <ProgressRing value={60} color="#7c2033" label="Web Dev"     />
        <ProgressRing value={45} color="#3d6b40" label="DSA Course"  />
        <ProgressRing value={72} color="#f59e0b" label="Overall"     />
      </div>

      {/* Weekly / Monthly goals */}
      <div className="mt-2 space-y-4">
        {[
          { label: 'Weekly Goal', value: '5 / 7 days', pct: 71, color: '#3d6b40' },
          { label: 'Monthly Lessons', value: '18 / 25', pct: 72, color: '#8b5cf6' },
          { label: 'Assignments Done', value: '3 / 5', pct: 60, color: '#f59e0b' },
        ].map((g, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.12 + 0.3 }}>
            <div className="flex justify-between mb-1">
              <span className="text-sm" style={{ fontFamily: 'var(--font-patrick-hand)', color: '#5c4033', fontSize: '0.95rem' }}>{g.label}</span>
              <span className="text-sm font-semibold" style={{ color: g.color, fontFamily: 'var(--font-lato)' }}>{g.value}</span>
            </div>
            <div className="h-2.5 rounded-full overflow-hidden" style={{ background: 'rgba(200,217,232,0.35)' }}>
              <motion.div
                className="h-full rounded-full"
                style={{ background: `linear-gradient(90deg, ${g.color}99, ${g.color})` }}
                initial={{ width: 0 }}
                animate={{ width: `${g.pct}%` }}
                transition={{ duration: 0.9, delay: i * 0.12 + 0.4, ease: 'easeOut' }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Activity Section ─────────────────────────────────────────────────────────
function ActivitySection() {
  return (
    <div className="h-full flex flex-col gap-4 pl-10 pr-6 py-6">
      <h2 style={{ fontFamily: 'var(--font-caveat)', fontSize: '1.8rem', color: '#2c1810', fontWeight: 700 }}>
        🕐 Recent Activity
      </h2>
      <div className="flex flex-col gap-0 relative">
        {/* Timeline line */}
        <div
          className="absolute left-3 top-2 bottom-2 w-0.5"
          style={{ background: 'linear-gradient(to bottom, #c8d9e8, transparent)' }}
        />
        {ACTIVITY.map((a, i) => {
          const Icon = a.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 + 0.2 }}
              className="flex items-start gap-4 py-3 pl-2 relative"
            >
              {/* Timeline dot */}
              <div className="flex-shrink-0 relative z-10 mt-0.5">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background: `${a.color}22`, border: `1.5px solid ${a.color}66` }}
                >
                  <Icon className="h-3 w-3" style={{ color: a.color }} />
                </div>
              </div>
              <div>
                <p style={{ fontFamily: 'var(--font-patrick-hand)', fontSize: '1rem', color: '#2c1810' }}>
                  {a.text}
                </p>
                <div className="flex items-center gap-1 mt-0.5">
                  <Clock className="h-3 w-3" style={{ color: '#a09080' }} />
                  <span className="text-xs" style={{ fontFamily: 'var(--font-lato)', color: '#a09080' }}>{a.time}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function DashboardPage() {
  const [activeSection, setActiveSection] = useState<Section>('courses');
  const { data: session } = useSession();
  const userName = session?.user?.name || 'Student';
  const userInitial = userName.charAt(0).toUpperCase();
  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950/20"
      style={{ padding: '24px' }}
    >
      {/* Desk decorations */}
      <div className="fixed top-4 left-4 text-3xl opacity-25 pointer-events-none select-none">☕</div>
      <div className="fixed bottom-6 right-8 text-2xl opacity-20 pointer-events-none select-none">🖊️</div>
      <div className="fixed top-8 right-12 text-2xl opacity-15 pointer-events-none select-none">📐</div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-5 flex items-center gap-3"
      >
        <BookOpen className="h-6 w-6" style={{ color: '#fbbf24' }} />
        <h1 className="text-slate-900 dark:text-slate-50" style={{ fontFamily: 'var(--font-caveat)', fontSize: '1.8rem', textShadow: '0 2px 8px rgba(0,0,0,0.1)', fontWeight: 700 }}>
          My Learning Notebook
        </h1>
      </motion.div>

      {/* Sticky note stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap gap-4 mb-6 justify-center"
      >
        {[
          { label: 'Enrolled', value: '5',  color: 'yellow', rot: -2 },
          { label: 'Completed', value: '18', color: 'green',  rot: 1  },
          { label: 'Progress', value: '72%', color: 'blue',   rot: -1 },
          { label: 'Badges',   value: '4',  color: 'orange', rot: 2  },
        ].map((s) => (
          <StickyNote key={s.label} color={s.color} rotation={s.rot}>
            <div className="text-center">
              <div style={{ fontFamily: 'var(--font-caveat)', fontSize: '1.8rem', color: '#2c1810', fontWeight: 700 }}>
                {s.value}
              </div>
              <div className="text-xs mt-0.5" style={{ fontFamily: 'var(--font-lato)', color: '#7c5c3b' }}>
                {s.label}
              </div>
            </div>
          </StickyNote>
        ))}
      </motion.div>

      {/* ── NOTEBOOK ── */}
      <div className="perspective-container w-full" style={{ maxWidth: '900px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30, rotateX: 6 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="relative flex notebook-shadow"
          style={{ borderRadius: '4px', minHeight: '480px' }}
        >
          {/* ── Left page: section table of contents / nav hints ── */}
          <div style={{ flex: '0 0 220px', minWidth: 0 }}>
            <RuledPage side="left" withMargin className="h-full" style={{ minHeight: '480px' }}>
              <div className="flex flex-col h-full px-6 py-6 gap-3">
                {/* Notebook title */}
                <div className="mb-3">
                  <div style={{ fontFamily: 'var(--font-caveat)', fontSize: '1.4rem', color: '#2c1810', fontWeight: 700 }}>
                    CloudLearn
                  </div>
                  <div className="text-xs" style={{ fontFamily: 'var(--font-lato)', color: '#a09080' }}>
                    Student Dashboard
                  </div>
                  <div className="mt-2 w-16 h-0.5 rounded-full" style={{ background: '#c8d9e8' }} />
                </div>

                {/* Navigation items */}
                <div className="flex flex-col gap-1">
                  <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#a09080', fontFamily: 'var(--font-lato)' }}>Contents</p>
                  {BOOKMARKS.map((bm) => {
                    const Icon = bm.Icon;
                    const isActive = activeSection === bm.key;
                    return (
                      <motion.button
                        key={bm.key}
                        onClick={() => setActiveSection(bm.key)}
                        whileHover={{ x: 3 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex items-center gap-2 py-2 px-2 rounded-md text-left w-full transition-all duration-150"
                        style={{
                          background: isActive ? `${bm.color}18` : 'transparent',
                          border: isActive ? `1px solid ${bm.color}30` : '1px solid transparent',
                        }}
                      >
                        <Icon className="h-4 w-4 flex-shrink-0" style={{ color: bm.color }} />
                        <span style={{
                          fontFamily: 'var(--font-patrick-hand)',
                          fontSize: '1rem',
                          color: isActive ? bm.color : '#5c4033',
                          fontWeight: isActive ? 700 : 400,
                        }}>
                          {bm.label}
                        </span>
                        {isActive && (
                          <motion.div layoutId="nav-dot" className="ml-auto h-1.5 w-1.5 rounded-full" style={{ background: bm.color }} />
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {/* User info */}
                <div className="mt-auto pt-4 border-t" style={{ borderColor: 'rgba(200,217,232,0.5)' }}>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
                      style={{ background: 'linear-gradient(135deg, #2e4a7a, #3b6bba)' }}
                    >
                      {userInitial}
                    </div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-patrick-hand)', fontSize: '0.9rem', color: '#2c1810' }}>{userName}</div>
                      <div className="text-xs" style={{ color: '#a09080', fontFamily: 'var(--font-lato)' }}>Enrolled · Active</div>
                    </div>
                  </div>
                </div>
              </div>
            </RuledPage>
          </div>

          {/* ── Spine ── */}
          <NotebookSpine />

          {/* ── Right page: active section content ── */}
          <div className="flex-1 relative" style={{ minWidth: 0 }}>
            {/* Bookmark tabs */}
            <div className="absolute right-0 top-8 flex flex-col gap-2 z-30">
              {BOOKMARKS.map((bm, i) => (
                <BookmarkTab
                  key={bm.key}
                  label={bm.label}
                  color={bm.color}
                  active={activeSection === bm.key}
                  onClick={() => setActiveSection(bm.key)}
                  position={i * 115}
                />
              ))}
            </div>

            {/* Content with page flip */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, rotateY: -12, x: -20 }}
                animate={{ opacity: 1, rotateY: 0, x: 0 }}
                exit={{ opacity: 0, rotateY: 8, x: 20 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
                style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
              >
                <RuledPage
                  side="right"
                  withMargin={false}
                  className="h-full"
                  style={{ minHeight: '480px', paddingRight: '60px' }}
                >
                  {activeSection === 'courses'  && <CoursesSection  />}
                  {activeSection === 'progress' && <ProgressSection />}
                  {activeSection === 'activity' && <ActivitySection />}
                </RuledPage>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Footer nav */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-4 flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400"
        style={{ fontFamily: 'var(--font-lato)' }}
      >
        <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">← Home</Link>
        <span>·</span>
        <Link href="/courses" className="hover:text-slate-900 dark:hover:text-white transition-colors">Browse Courses</Link>
        <span>·</span>
        <Link href="/dashboard/student" className="hover:text-slate-900 dark:hover:text-white transition-colors">Student Dashboard</Link>
      </motion.div>
    </div>
  );
}