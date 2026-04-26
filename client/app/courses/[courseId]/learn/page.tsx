'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft, Play, FileText, Download, ExternalLink,
  X, BookOpen, CheckCircle, Sparkles,
  Blocks, Network, Cpu, Database, Box, Globe, Brain, Shield,
  Server, Cloud, FileCode, Link as LinkIcon, GitBranch, Binary,
  BarChart3, Settings
} from 'lucide-react';
import { getCourseById, type VideoResource } from '@/lib/coursesData';

const ICON_MAP: Record<string, any> = {
  Blocks, Network, Cpu, Database, Box, Globe, Brain, Shield,
  Server, Cloud, FileCode, Link: LinkIcon, GitBranch, Binary,
  BarChart3, Settings,
};

export default function CourseLearnPage() {
  const params = useParams<{ courseId: string }>();
  const course = getCourseById(params.courseId);

  const [activeTopic, setActiveTopic] = useState(0);
  const [videoModal, setVideoModal] = useState<{ video: VideoResource; playlistUrl?: string } | null>(null);
  const [completedTopics, setCompletedTopics] = useState<Set<number>>(new Set());

  if (!course) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Course not found</h1>
          <Link href="/courses" className="text-primary hover:underline">← Back to courses</Link>
        </div>
      </div>
    );
  }

  const Icon = ICON_MAP[course.icon] || BookOpen;
  const topic = course.topics[activeTopic];

  const toggleComplete = (idx: number) => {
    setCompletedTopics(prev => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  };

  const progress = Math.round((completedTopics.size / course.topics.length) * 100);

  return (
    <div className="flex h-screen flex-col bg-background overflow-hidden">
      {/* Top Navbar */}
      <nav className="h-14 border-b border-border flex items-center justify-between px-4 bg-zinc-950 text-white shrink-0">
        <div className="flex items-center gap-3">
          <Link href={`/courses/${course.id}`} className="text-zinc-400 hover:text-white transition-colors">
            <ChevronLeft className="h-5 w-5" />
          </Link>
          <div className="hidden sm:block border-l border-zinc-700 h-6 mr-1" />
          <div className={`h-7 w-7 rounded-lg bg-gradient-to-br ${course.color} flex items-center justify-center`}>
            <Icon className="w-3.5 h-3.5 text-white" />
          </div>
          <h1 className="font-semibold truncate max-w-[200px] sm:max-w-md text-sm">{course.title}</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2">
            <div className="w-24 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${progress}%` }} />
            </div>
            <span className="text-xs text-zinc-400 font-mono">{progress}%</span>
          </div>
        </div>
      </nav>

      <div className="flex flex-1 overflow-hidden">
        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          {topic ? (
            <div className="max-w-4xl mx-auto p-6 space-y-6">
              {/* Topic Header */}
              <div>
                <h2 className="text-2xl font-bold mb-2">{topic.title}</h2>
                <p className="text-muted-foreground">{topic.description}</p>
              </div>

              {/* Videos */}
              {topic.videos.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3 flex items-center gap-2">
                    <Play className="w-3.5 h-3.5 text-red-500" /> Video Lectures
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {topic.videos.map(video => (
                      <button
                        key={video.id}
                        onClick={() => setVideoModal({ video, playlistUrl: course.playlistUrl })}
                        className="group flex items-center gap-3 p-4 rounded-xl bg-white/60 dark:bg-zinc-900/60 border border-border hover:border-red-500/50 hover:shadow-lg transition-all text-left"
                      >
                        <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center shrink-0 group-hover:bg-red-500 transition-colors">
                          <Play className="w-5 h-5 text-red-500 group-hover:text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold truncate">{video.title}</p>
                          <p className="text-xs text-muted-foreground font-mono">{video.duration}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Notes */}
              {topic.notes.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3 flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-emerald-500" /> Notes
                  </h3>
                  <div className="space-y-2">
                    {topic.notes.map(note => (
                      <div key={note.id} className="flex items-center justify-between p-4 rounded-xl bg-white/60 dark:bg-zinc-900/60 border border-border">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                            <FileText className="w-5 h-5 text-emerald-500" />
                          </div>
                          <div>
                            <p className="text-sm font-bold">{note.title}</p>
                            <p className="text-xs text-muted-foreground">{note.type} • {note.size}</p>
                          </div>
                        </div>
                        <button className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 flex items-center gap-1">
                          <Download className="w-3 h-3" /> Download
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {topic.videos.length === 0 && topic.notes.length === 0 && (
                <div className="text-center py-16 text-muted-foreground">
                  <Sparkles className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p className="font-medium">Content coming soon for this topic.</p>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              Select a topic to start learning
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="w-72 lg:w-80 border-l border-border bg-white dark:bg-zinc-950 hidden md:flex flex-col shrink-0">
          <div className="p-4 border-b border-border font-bold text-sm bg-secondary/30">Topics</div>
          <div className="flex-1 overflow-y-auto">
            {course.topics.map((t, idx) => (
              <button
                key={t.id}
                onClick={() => setActiveTopic(idx)}
                className={`w-full text-left p-4 flex gap-3 border-b border-border/50 transition-colors ${activeTopic === idx ? 'bg-primary/5 border-l-4 border-l-primary' : 'border-l-4 border-l-transparent hover:bg-secondary/30'}`}
              >
                <button
                  onClick={(e) => { e.stopPropagation(); toggleComplete(idx); }}
                  className="shrink-0 mt-0.5"
                >
                  {completedTopics.has(idx) ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <div className={`w-5 h-5 rounded-full border-2 ${activeTopic === idx ? 'border-primary' : 'border-muted-foreground/30'}`} />
                  )}
                </button>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className={`text-sm font-medium truncate ${activeTopic === idx ? 'text-primary font-bold' : ''}`}>
                      {idx + 1}. {t.title}
                    </p>
                    <span className={`shrink-0 px-1.5 py-0.5 rounded text-[9px] font-bold border ${
                      t.level === 'Easy' ? 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/30' :
                      t.level === 'Medium' ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30' :
                      'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/30'
                    }`}>
                      {t.level}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {t.videos.length} videos • {t.notes.length} notes
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* YouTube Video Modal */}
      <AnimatePresence>
        {videoModal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm" onClick={() => setVideoModal(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[90vw] md:max-w-3xl z-[101] bg-white dark:bg-zinc-950 border border-border rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="flex items-center justify-between p-4 border-b border-border shrink-0">
                <h3 className="text-base font-bold truncate pr-4">{videoModal.video.title}</h3>
                <button onClick={() => setVideoModal(null)} className="w-8 h-8 rounded-lg bg-secondary hover:bg-secondary/80 flex items-center justify-center shrink-0">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${videoModal.video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="flex items-center justify-between p-4 border-t border-border shrink-0">
                <span className="text-sm text-muted-foreground font-mono">{videoModal.video.duration}</span>
                <div className="flex gap-2">
                  {videoModal.playlistUrl && (
                    <a href={videoModal.playlistUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg text-sm font-semibold bg-red-500/10 text-red-500 hover:bg-red-500/20 flex items-center gap-1.5">
                      <ExternalLink className="w-3.5 h-3.5" /> Playlist
                    </a>
                  )}
                  <a href={`https://www.youtube.com/watch?v=${videoModal.video.youtubeId}`} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg text-sm font-semibold bg-secondary hover:bg-secondary/80 flex items-center gap-1.5">
                    <ExternalLink className="w-3.5 h-3.5" /> YouTube
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
