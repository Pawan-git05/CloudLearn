'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen, PlayCircle, Search, ArrowLeft, Eye, Clock, CheckCircle,
  Blocks, Network, Cpu, Database, Box, Globe, Brain, Shield,
  Server, Cloud, FileCode, Link as LinkIcon, GitBranch, Binary,
  BarChart3, Settings, Code2, BrainCircuit, ChevronRight, Sparkles
} from 'lucide-react';
import Link from 'next/link';
import { FloatingCard } from '@/components/dashboard/FloatingCard';
import { COURSES, type Course } from '@/lib/coursesData';

const ICON_MAP: Record<string, any> = {
  Blocks, Network, Cpu, Database, Box, Globe, Brain, Shield,
  Server, Cloud, FileCode, Link: LinkIcon, GitBranch, Binary,
  BarChart3, Settings,
};

const diffBadge: Record<string, string> = {
  Beginner: 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20',
  Intermediate: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
  Advanced: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20',
};

// Local storage helpers for visit tracking
const VISITED_KEY = 'cloudlearn_visited_courses';
const PROGRESS_KEY = 'cloudlearn_course_progress';

function getVisitedCourses(): Record<string, { lastVisited: string; visitCount: number }> {
  if (typeof window === 'undefined') return {};
  try { return JSON.parse(localStorage.getItem(VISITED_KEY) || '{}'); } catch { return {}; }
}

function getCourseProgress(): Record<string, number> {
  if (typeof window === 'undefined') return {};
  try { return JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}'); } catch { return {}; }
}

function markCourseVisited(courseId: string) {
  const visited = getVisitedCourses();
  visited[courseId] = {
    lastVisited: new Date().toISOString(),
    visitCount: (visited[courseId]?.visitCount || 0) + 1,
  };
  localStorage.setItem(VISITED_KEY, JSON.stringify(visited));
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

type Tab = 'all' | 'visited' | 'new';

export default function StudentCoursesPage() {
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<Tab>('all');
  const [visited, setVisited] = useState<Record<string, { lastVisited: string; visitCount: number }>>({});
  const [progress, setProgress] = useState<Record<string, number>>({});

  useEffect(() => {
    setVisited(getVisitedCourses());
    setProgress(getCourseProgress());
  }, []);

  const filteredCourses = COURSES.filter(c => {
    const matchSearch = !search || c.title.toLowerCase().includes(search.toLowerCase()) || c.shortTitle.toLowerCase().includes(search.toLowerCase());
    if (tab === 'visited') return matchSearch && visited[c.id];
    if (tab === 'new') return matchSearch && !visited[c.id];
    return matchSearch;
  }).sort((a, b) => {
    // Visited courses first in "all" tab
    if (tab === 'all') {
      const aVisited = visited[a.id] ? 1 : 0;
      const bVisited = visited[b.id] ? 1 : 0;
      if (aVisited !== bVisited) return bVisited - aVisited;
    }
    return 0;
  });

  const visitedCount = COURSES.filter(c => visited[c.id]).length;

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <Link href="/dashboard/student" className="inline-flex items-center gap-1.5 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors mb-3">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
          <h1 className="text-3xl font-extrabold flex items-center gap-3">
            <BookOpen className="text-primary h-8 w-8" />
            My Courses
          </h1>
          <p className="text-muted-foreground mt-2">
            Browse all courses, track your visits, and continue learning.
          </p>
        </div>

        <div className="relative max-w-xs w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md border border-border rounded-xl pl-9 pr-4 py-2.5 focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all text-sm"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-1">
        {[
          { key: 'all' as Tab, label: `All Courses (${COURSES.length})` },
          { key: 'visited' as Tab, label: `Visited (${visitedCount})` },
          { key: 'new' as Tab, label: `Not Started (${COURSES.length - visitedCount})` },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-lg text-sm font-bold border transition-all whitespace-nowrap ${
              tab === t.key
                ? 'bg-primary text-primary-foreground border-primary shadow-md shadow-primary/20'
                : 'bg-secondary/50 border-border hover:border-primary/50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCourses.map((course, i) => {
          const Icon = ICON_MAP[course.icon] || BookOpen;
          const isVisited = !!visited[course.id];
          const courseProgress = progress[course.id] || 0;
          const visitInfo = visited[course.id];

          return (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Link href={`/courses/${course.id}`} onClick={() => markCourseVisited(course.id)}>
                <div className="group relative h-full bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden hover:border-primary/50 hover:-translate-y-1 hover:shadow-[0_15px_40px_-10px_rgba(225,29,72,0.2)] transition-all duration-300 flex flex-col cursor-pointer">
                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 dark:via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-0" />

                  {/* Top color bar */}
                  <div className={`h-1.5 w-full bg-gradient-to-r ${course.color}`} />

                  <div className="p-5 flex flex-col flex-1 relative z-10">
                    {/* Header row */}
                    <div className="flex items-start justify-between mb-3">
                      <div className={`h-11 w-11 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex items-center gap-1.5">
                        {isVisited && (
                          <span className="flex items-center gap-1 px-2 py-1 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold">
                            <Eye className="w-3 h-3" /> Visited
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-bold text-foreground mb-1 group-hover:text-primary transition-colors line-clamp-1">
                      {course.title}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{course.description}</p>

                    {/* Visit info */}
                    {isVisited && visitInfo && (
                      <div className="flex items-center gap-3 text-[11px] text-muted-foreground mb-3">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {timeAgo(visitInfo.lastVisited)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" /> {visitInfo.visitCount} visit{visitInfo.visitCount > 1 ? 's' : ''}
                        </span>
                      </div>
                    )}

                    {/* Progress bar */}
                    {courseProgress > 0 && (
                      <div className="mb-3">
                        <div className="flex justify-between text-[11px] font-bold mb-1">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="text-primary">{courseProgress}%</span>
                        </div>
                        <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-primary rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${courseProgress}%` }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Meta */}
                    <div className="flex flex-wrap items-center gap-2 mt-auto">
                      <span className={`px-2 py-0.5 rounded-md border text-[10px] font-bold ${diffBadge[course.difficulty]}`}>
                        {course.difficulty}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-secondary/60 border border-border text-[10px] font-bold text-muted-foreground">
                        {course.topics.length} topics
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-secondary/60 border border-border text-[10px] font-bold text-muted-foreground">
                        {course.type === 'coding' ? '💻' : course.type === 'theory' ? '📖' : '🔀'} {course.type}
                      </span>
                    </div>

                    {/* CTA */}
                    <div className="mt-4 flex items-center gap-2 text-sm font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      {isVisited ? 'Continue Learning' : 'Start Course'} <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}

        {filteredCourses.length === 0 && (
          <div className="col-span-full py-16 text-center text-muted-foreground">
            <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="font-bold">No courses found</p>
            <p className="text-sm">Try a different search or filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
