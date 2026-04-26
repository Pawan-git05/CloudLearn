'use client';

import React, { useState, use } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight, ChevronDown, Play, FileText, Download, ExternalLink,
  BookOpen, X, Share2, Code2, BrainCircuit, ArrowLeft,
  Blocks, Network, Cpu, Database, Box, Globe, Brain, Shield,
  Server, Cloud, FileCode, Link as LinkIcon, GitBranch, Binary,
  BarChart3, Settings, Sparkles, ClipboardList
} from 'lucide-react';
import { getCourseById, TOPIC_LEVELS, type Topic, type TopicLevel, type VideoResource } from '@/lib/coursesData';

const levelBadgeColor: Record<string, string> = {
  Easy: 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/30',
  Medium: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
  Hard: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/30',
};

const levelDot: Record<string, string> = {
  Easy: 'bg-green-500',
  Medium: 'bg-amber-500',
  Hard: 'bg-red-500',
};

const ICON_MAP: Record<string, any> = {
  Blocks, Network, Cpu, Database, Box, Globe, Brain, Shield,
  Server, Cloud, FileCode, Link: LinkIcon, GitBranch, Binary,
  BarChart3, Settings,
};

const diffColor: Record<string, string> = {
  Beginner: 'text-green-500',
  Intermediate: 'text-amber-500',
  Advanced: 'text-red-500',
};

export default function CourseDetailPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params);
  const course = getCourseById(courseId);

  const [expandedTopic, setExpandedTopic] = useState<string | null>(course?.topics[0]?.id || null);
  const [videoModal, setVideoModal] = useState<{ video: VideoResource; playlistUrl?: string } | null>(null);
  const [shareToast, setShareToast] = useState(false);
  const [levelFilter, setLevelFilter] = useState<TopicLevel | 'All'>('All');

  if (!course) {
    return (
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <div className="relative bg-background/60 backdrop-blur-2xl z-50"><Navbar /></div>
        <div className="flex-1 flex items-center justify-center flex-col gap-4">
          <h1 className="text-3xl font-bold">Course not found</h1>
          <Link href="/courses" className="text-primary font-semibold hover:underline">← Back to courses</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const Icon = ICON_MAP[course.icon] || BookOpen;
  const totalVideos = course.topics.reduce((s, t) => s + t.videos.length, 0);
  const totalNotes = course.topics.reduce((s, t) => s + t.notes.length, 0);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShareToast(true);
    setTimeout(() => setShareToast(false), 2000);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground overflow-x-hidden selection:bg-red-500/30">
      <div className="fixed top-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-red-500/8 blur-[130px] pointer-events-none z-0" />

      <div className="relative bg-background/60 backdrop-blur-2xl z-50">
        <Navbar />
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-300 dark:via-white/10 to-transparent opacity-80" />
      </div>

      <main className="flex-1 relative z-10 pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Breadcrumb */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-sm font-semibold text-muted-foreground mb-8">
          <Link href="/courses" className="hover:text-primary transition-colors flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" /> Courses
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-primary">{course.shortTitle}</span>
        </motion.div>

        {/* Hero Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-4">
                <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${course.color} flex items-center justify-center shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">{course.title}</h1>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className={`text-sm font-bold ${diffColor[course.difficulty]}`}>{course.difficulty}</span>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground font-medium">{course.category}</span>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground font-medium">{course.type === 'coding' ? '💻 Coding' : course.type === 'theory' ? '📖 Theory' : '🔀 Mixed'}</span>
                  </div>
                </div>
              </div>

              <p className="text-lg text-muted-foreground max-w-2xl mb-6">{course.description}</p>

              {/* Stats */}
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md border border-border rounded-xl px-4 py-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-primary" />
                  <span className="text-sm font-bold">{course.topics.length} Topics</span>
                </div>
                <div className="bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md border border-border rounded-xl px-4 py-3 flex items-center gap-2">
                  <Play className="w-4 h-4 text-blue-500" />
                  <span className="text-sm font-bold">{totalVideos} Videos</span>
                </div>
                <div className="bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md border border-border rounded-xl px-4 py-3 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-500" />
                  <span className="text-sm font-bold">{totalNotes} Notes</span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-3">
                <Link href={`/courses/${course.id}/practice`}>
                  <button className="relative overflow-hidden group h-12 px-6 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold transition-all hover:shadow-[0_0_30px_rgba(225,29,72,0.4)] flex items-center gap-2 shadow-lg shadow-primary/20">
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 z-0" />
                    <span className="relative z-10 flex items-center gap-2">
                      {course.type === 'coding' ? <Code2 className="w-5 h-5" /> : <BrainCircuit className="w-5 h-5" />}
                      Practice Now
                    </span>
                  </button>
                </Link>
                <button onClick={handleShare} className="h-12 px-5 rounded-xl border border-border bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md hover:border-primary/50 font-semibold text-sm flex items-center gap-2 transition-all">
                  <Share2 className="w-4 h-4" /> Share
                </button>
                {course.playlistUrl && (
                  <a href={course.playlistUrl} target="_blank" rel="noopener noreferrer" className="h-12 px-5 rounded-xl border border-border bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md hover:border-red-500/50 font-semibold text-sm flex items-center gap-2 transition-all">
                    <ExternalLink className="w-4 h-4 text-red-500" /> YouTube Playlist
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Topics Accordion */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <ClipboardList className="w-6 h-6 text-primary" /> Course Content
            </h2>

            {/* Level Filter */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest mr-1">Level:</span>
              {['All', ...TOPIC_LEVELS].map(lvl => (
                <button
                  key={lvl}
                  onClick={() => setLevelFilter(lvl as TopicLevel | 'All')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all flex items-center gap-1.5 ${
                    levelFilter === lvl
                      ? 'bg-primary text-primary-foreground border-primary shadow-md shadow-primary/20'
                      : 'bg-secondary/50 border-border hover:border-primary/50'
                  }`}
                >
                  {lvl !== 'All' && <span className={`w-2 h-2 rounded-full ${levelDot[lvl]}`} />}
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {course.topics
              .filter(t => levelFilter === 'All' || t.level === levelFilter)
              .map((topic, topicIdx) => {
              const isOpen = expandedTopic === topic.id;
              const originalIdx = course.topics.indexOf(topic);
              return (
                <div key={topic.id} className="bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden transition-all hover:border-primary/30">
                  {/* Topic Header */}
                  <button
                    onClick={() => setExpandedTopic(isOpen ? null : topic.id)}
                    className="w-full flex items-center justify-between p-5 text-left group"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center text-white text-sm font-bold shrink-0 group-hover:scale-110 transition-transform`}>
                        {originalIdx + 1}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-bold text-foreground">{topic.title}</h3>
                          <span className={`px-2 py-0.5 rounded-md border text-[10px] font-bold ${levelBadgeColor[topic.level]}`}>
                            {topic.level}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{topic.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 ml-4">
                      <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground font-medium">
                        {topic.videos.length > 0 && <span>{topic.videos.length} videos</span>}
                        {topic.notes.length > 0 && <span>• {topic.notes.length} notes</span>}
                      </div>
                      <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </div>
                  </button>

                  {/* Expanded Content */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 space-y-4 border-t border-border/50 pt-4">
                          {/* Videos */}
                          {topic.videos.length > 0 && (
                            <div>
                              <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3 flex items-center gap-2">
                                <Play className="w-3.5 h-3.5 text-red-500" /> Video Lectures
                              </h4>
                              <div className="space-y-2">
                                {topic.videos.map(video => (
                                  <button
                                    key={video.id}
                                    onClick={() => setVideoModal({ video, playlistUrl: course.playlistUrl })}
                                    className="w-full flex items-center justify-between p-3 rounded-xl bg-secondary/30 hover:bg-red-500/5 border border-transparent hover:border-red-500/20 transition-all group/v text-left"
                                  >
                                    <div className="flex items-center gap-3">
                                      <div className="w-9 h-9 rounded-lg bg-red-500/10 flex items-center justify-center shrink-0 group-hover/v:bg-red-500 group-hover/v:text-white transition-colors">
                                        <Play className="w-4 h-4 text-red-500 group-hover/v:text-white" />
                                      </div>
                                      <span className="text-sm font-medium text-foreground">{video.title}</span>
                                    </div>
                                    <span className="text-xs text-muted-foreground font-mono">{video.duration}</span>
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Notes */}
                          {topic.notes.length > 0 && (
                            <div>
                              <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3 flex items-center gap-2">
                                <FileText className="w-3.5 h-3.5 text-emerald-500" /> Notes & Resources
                              </h4>
                              <div className="space-y-2">
                                {topic.notes.map(note => (
                                  <div key={note.id} className="flex items-center justify-between p-3 rounded-xl bg-secondary/30 border border-transparent">
                                    <div className="flex items-center gap-3">
                                      <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0">
                                        <FileText className="w-4 h-4 text-emerald-500" />
                                      </div>
                                      <div>
                                        <p className="text-sm font-medium text-foreground">{note.title}</p>
                                        <p className="text-xs text-muted-foreground">{note.type} • {note.size}</p>
                                      </div>
                                    </div>
                                    <div className="flex gap-2">
                                      <button className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-secondary hover:bg-secondary/80 transition-colors">View</button>
                                      <button className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 transition-colors flex items-center gap-1">
                                        <Download className="w-3 h-3" /> PDF
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* PYQs */}
                          {topic.pyqs.length > 0 && (
                            <div>
                              <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3 flex items-center gap-2">
                                <ClipboardList className="w-3.5 h-3.5 text-amber-500" /> Previous Year Questions
                              </h4>
                              <div className="space-y-2">
                                {topic.pyqs.map(pyq => (
                                  <div key={pyq.id} className="flex items-center justify-between p-3 rounded-xl bg-secondary/30 border border-transparent">
                                    <div className="flex items-center gap-3">
                                      <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
                                        <ClipboardList className="w-4 h-4 text-amber-500" />
                                      </div>
                                      <div>
                                        <p className="text-sm font-medium text-foreground">{pyq.title}</p>
                                        <p className="text-xs text-muted-foreground">Year: {pyq.year}</p>
                                      </div>
                                    </div>
                                    <div className="flex gap-2">
                                      <button className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-secondary hover:bg-secondary/80 transition-colors">View</button>
                                      <button className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20 transition-colors flex items-center gap-1">
                                        <Download className="w-3 h-3" /> PDF
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Empty state */}
                          {topic.videos.length === 0 && topic.notes.length === 0 && topic.pyqs.length === 0 && (
                            <div className="text-center py-8 text-muted-foreground">
                              <Sparkles className="w-8 h-8 mx-auto mb-2 opacity-30" />
                              <p className="text-sm font-medium">Content coming soon for this topic.</p>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>
      </main>

      <div className="relative z-50 bg-background border-t border-border">
        <Footer />
      </div>

      {/* YouTube Video Modal */}
      <AnimatePresence>
        {videoModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm"
              onClick={() => setVideoModal(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[90vw] md:max-w-3xl z-[101] bg-white dark:bg-zinc-950 border border-border rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 border-b border-border shrink-0">
                <h3 className="text-base font-bold text-foreground truncate pr-4">{videoModal.video.title}</h3>
                <button onClick={() => setVideoModal(null)} className="w-8 h-8 rounded-lg bg-secondary hover:bg-secondary/80 flex items-center justify-center shrink-0 transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* YouTube Embed */}
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${videoModal.video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={videoModal.video.title}
                />
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-between p-4 border-t border-border shrink-0">
                <span className="text-sm text-muted-foreground font-mono">Duration: {videoModal.video.duration}</span>
                <div className="flex gap-2">
                  {videoModal.playlistUrl && (
                    <a href={videoModal.playlistUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg text-sm font-semibold bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-colors flex items-center gap-1.5">
                      <ExternalLink className="w-3.5 h-3.5" /> Full Playlist
                    </a>
                  )}
                  <a href={`https://www.youtube.com/watch?v=${videoModal.video.youtubeId}`} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg text-sm font-semibold bg-secondary hover:bg-secondary/80 transition-colors flex items-center gap-1.5">
                    <ExternalLink className="w-3.5 h-3.5" /> Open in YouTube
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Share Toast */}
      <AnimatePresence>
        {shareToast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-[200] bg-foreground text-background px-5 py-3 rounded-xl text-sm font-bold shadow-xl"
          >
            ✅ Link copied to clipboard!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
