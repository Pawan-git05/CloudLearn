'use client';

import React, { useState, useMemo } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, SlidersHorizontal, ChevronDown, X, ArrowUpDown,
  Blocks, Network, Cpu, Database, Box, Globe, Brain, Shield,
  Server, Cloud, FileCode, Link as LinkIcon, GitBranch, Binary,
  BarChart3, Settings, BookOpen, Sparkles, GraduationCap
} from 'lucide-react';
import { COURSES, CATEGORIES, DIFFICULTIES, type Course, type Category, type Difficulty } from '@/lib/coursesData';

// Icon mapping for dynamic rendering
const ICON_MAP: Record<string, any> = {
  Blocks, Network, Cpu, Database, Box, Globe, Brain, Shield,
  Server, Cloud, FileCode, Link: LinkIcon, GitBranch, Binary,
  BarChart3, Settings,
};

type SortOption = 'az' | 'za' | 'popular' | 'difficulty';

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'popular', label: 'Popular First' },
  { value: 'az', label: 'A → Z' },
  { value: 'za', label: 'Z → A' },
  { value: 'difficulty', label: 'Difficulty' },
];

const DIFF_ORDER: Record<string, number> = { Beginner: 0, Intermediate: 1, Advanced: 2 };

const diffBadgeColor: Record<string, string> = {
  Beginner: 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20',
  Intermediate: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
  Advanced: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20',
};

const typeBadge: Record<string, string> = {
  coding: '💻 Coding',
  theory: '📖 Theory',
  mixed: '🔀 Mixed',
};

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [activeDifficulty, setActiveDifficulty] = useState<Difficulty | 'All'>('All');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [showFilters, setShowFilters] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...COURSES];

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(c =>
        c.title.toLowerCase().includes(q) ||
        c.shortTitle.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (activeCategory !== 'All') {
      list = list.filter(c => c.category === activeCategory);
    }

    // Difficulty filter
    if (activeDifficulty !== 'All') {
      list = list.filter(c => c.difficulty === activeDifficulty);
    }

    // Sort
    switch (sortBy) {
      case 'az': list.sort((a, b) => a.title.localeCompare(b.title)); break;
      case 'za': list.sort((a, b) => b.title.localeCompare(a.title)); break;
      case 'popular': list.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0)); break;
      case 'difficulty': list.sort((a, b) => DIFF_ORDER[a.difficulty] - DIFF_ORDER[b.difficulty]); break;
    }

    return list;
  }, [searchQuery, activeCategory, activeDifficulty, sortBy]);

  const activeFiltersCount = (activeCategory !== 'All' ? 1 : 0) + (activeDifficulty !== 'All' ? 1 : 0);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground overflow-x-hidden selection:bg-red-500/30">
      {/* Ambient glow */}
      <div className="fixed top-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-red-500/8 blur-[130px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] left-[-5%] w-[30%] h-[30%] rounded-full bg-blue-500/5 blur-[100px] pointer-events-none z-0" />

      <div className="relative bg-background/60 backdrop-blur-2xl z-50">
        <Navbar />
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-300 dark:via-white/10 to-transparent opacity-80" />
      </div>

      <main className="flex-1 relative z-10 pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-primary" />
            </div>
            <span className="text-sm font-bold text-primary uppercase tracking-widest">Course Catalog</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-3 text-foreground">
            Explore <span className="text-primary">Courses</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Master any CS subject — from DSA to AI/ML. All courses unified in one place, no degree restrictions.
          </p>
        </motion.div>

        {/* Search + Controls Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-3 mb-6"
        >
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search courses — DSA, Web Dev, AI..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md border border-border rounded-xl pl-12 pr-10 py-3.5 hover:border-primary/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-5 py-3.5 rounded-xl border font-semibold text-sm transition-all ${showFilters ? 'bg-primary text-primary-foreground border-primary' : 'bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md border-border hover:border-primary/50'}`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            {activeFiltersCount > 0 && (
              <span className="ml-1 w-5 h-5 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </button>

          {/* Sort */}
          <div className="relative">
            <button
              onClick={() => setSortOpen(!sortOpen)}
              className="flex items-center gap-2 px-5 py-3.5 rounded-xl border border-border bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md hover:border-primary/50 font-semibold text-sm transition-all whitespace-nowrap"
            >
              <ArrowUpDown className="w-4 h-4" />
              {SORT_OPTIONS.find(s => s.value === sortBy)?.label}
              <ChevronDown className={`w-4 h-4 transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {sortOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="absolute right-0 top-full mt-2 bg-white dark:bg-zinc-900 border border-border rounded-xl shadow-xl z-50 overflow-hidden min-w-[180px]"
                >
                  {SORT_OPTIONS.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => { setSortBy(opt.value); setSortOpen(false); }}
                      className={`w-full text-left px-4 py-3 text-sm font-medium hover:bg-secondary/80 transition-colors ${sortBy === opt.value ? 'text-primary bg-primary/5' : 'text-foreground'}`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Filter Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-8"
            >
              <div className="bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md border border-border rounded-2xl p-6 space-y-5">
                {/* Categories */}
                <div>
                  <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">Category</h3>
                  <div className="flex flex-wrap gap-2">
                    {['All', ...CATEGORIES].map(cat => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat as Category | 'All')}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-all ${activeCategory === cat ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20' : 'bg-secondary/50 border-border hover:border-primary/50 hover:bg-primary/5'}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Difficulty */}
                <div>
                  <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">Difficulty</h3>
                  <div className="flex flex-wrap gap-2">
                    {['All', ...DIFFICULTIES].map(d => (
                      <button
                        key={d}
                        onClick={() => setActiveDifficulty(d as Difficulty | 'All')}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-all ${activeDifficulty === d ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20' : 'bg-secondary/50 border-border hover:border-primary/50 hover:bg-primary/5'}`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                {activeFiltersCount > 0 && (
                  <button
                    onClick={() => { setActiveCategory('All'); setActiveDifficulty('All'); }}
                    className="text-sm text-primary font-semibold hover:underline flex items-center gap-1"
                  >
                    <X className="w-3 h-3" /> Clear all filters
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted-foreground font-medium">
            Showing <span className="text-foreground font-bold">{filtered.length}</span> of {COURSES.length} courses
          </p>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((course, idx) => {
              const Icon = ICON_MAP[course.icon] || BookOpen;
              return (
                <motion.div
                  key={course.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: idx * 0.03 }}
                >
                  <Link href={`/courses/${course.id}`}>
                    <div className="group relative h-full bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md border border-slate-200 dark:border-white/10 rounded-2xl p-6 hover:border-red-500/50 hover:-translate-y-1 hover:shadow-[0_15px_40px_-10px_rgba(225,29,72,0.25)] transition-all duration-300 flex flex-col cursor-pointer overflow-hidden">
                      {/* Shine effect */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 dark:via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-0" />

                      {/* Popular badge */}
                      {course.popular && (
                        <div className="absolute top-3 right-3 z-10">
                          <span className="flex items-center gap-1 px-2 py-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-[10px] font-bold uppercase tracking-wider">
                            <Sparkles className="w-3 h-3" /> Popular
                          </span>
                        </div>
                      )}

                      {/* Icon */}
                      <div className="relative z-10">
                        <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="relative z-10 text-lg font-bold text-foreground mb-1.5 line-clamp-2 group-hover:text-primary transition-colors">
                        {course.title}
                      </h3>

                      {/* Description */}
                      <p className="relative z-10 text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
                        {course.description}
                      </p>

                      {/* Meta badges */}
                      <div className="relative z-10 flex flex-wrap items-center gap-2 mt-auto">
                        <span className={`px-2.5 py-1 rounded-md border text-[11px] font-bold ${diffBadgeColor[course.difficulty]}`}>
                          {course.difficulty}
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-secondary/60 border border-border text-[11px] font-bold text-muted-foreground">
                          {typeBadge[course.type]}
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-secondary/60 border border-border text-[11px] font-bold text-muted-foreground">
                          {course.topics.length} topics
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-20 text-center"
            >
              <Search className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-lg font-bold text-muted-foreground mb-2">No courses found</p>
              <p className="text-sm text-muted-foreground">Try adjusting your search or filters.</p>
            </motion.div>
          )}
        </div>
      </main>

      <div className="relative z-50 bg-background border-t border-border">
        <Footer />
      </div>

      {/* Click-outside for sort dropdown */}
      {sortOpen && <div className="fixed inset-0 z-40" onClick={() => setSortOpen(false)} />}
    </div>
  );
}
