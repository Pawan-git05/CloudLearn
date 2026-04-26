'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Video, PlayCircle, CheckCircle, ArrowLeft } from 'lucide-react';
import { FloatingCard } from '@/components/dashboard/FloatingCard';
import Link from 'next/link';

export default function LecturesPage() {
  const [lectures, setLectures] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentVideo, setCurrentVideo] = useState<any>(null);

  useEffect(() => {
    fetch('/api/dashboard/lectures/123')
      .then(res => res.json())
      .then(data => {
        setLectures(data.lectures);
        setCurrentVideo(data.lectures[0]);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-8 flex justify-center"><div className="animate-spin h-8 w-8 border-4 border-red-500 border-t-transparent rounded-full" /></div>;

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 h-[calc(100vh-4rem)]">
      
      {/* Video Player Area */}
      <div className="flex-1 flex flex-col min-h-0">
         <div className="mb-4 shrink-0">
          <Link href="/dashboard/student" className="inline-flex items-center gap-1.5 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors mb-3">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
          <h1 className="text-3xl font-extrabold flex items-center gap-3">
            <Video className="text-red-500 h-8 w-8" />
            Lectures
          </h1>
        </div>

        {currentVideo ? (
          <div className="flex-1 flex flex-col bg-card rounded-2xl border border-border shadow-sm overflow-hidden min-h-0">
            {/* Dummy Video Player */}
            <div className="aspect-video bg-zinc-950 relative flex items-center justify-center shrink-0">
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent pointer-events-none z-10" />
               <PlayCircle className="w-16 h-16 text-white/50 z-20 cursor-pointer hover:text-white hover:scale-110 transition-all" />
               <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between text-white text-sm">
                  <span className="font-bold">{currentVideo.title}</span>
                  <span>0:00 / {currentVideo.duration}</span>
               </div>
            </div>
            
            <div className="p-6 overflow-y-auto">
              <h2 className="text-2xl font-bold text-foreground mb-2">{currentVideo.title}</h2>
              <p className="text-muted-foreground">{currentVideo.course}</p>
              
              <div className="mt-8">
                <h3 className="font-bold border-b border-border pb-2 mb-4">About this lecture</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-card rounded-2xl border border-border shrink-0 min-h-[400px]">
             <p className="text-muted-foreground">Select a lecture to play</p>
          </div>
        )}
      </div>

      {/* Playlist Sidebar */}
      <div className="w-full lg:w-80 flex flex-col min-h-0 shrink-0">
        <h3 className="font-bold text-lg mb-4 shrink-0">Playlist</h3>
        <div className="flex-1 overflow-y-auto space-y-3 pr-2">
          {lectures.map((lec, i) => (
            <motion.div
              key={lec.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setCurrentVideo(lec)}
            >
              <FloatingCard 
                gradientHover={false}
                className={`p-3 cursor-pointer transition-all border-l-4 ${
                  currentVideo?.id === lec.id ? 'border-red-500 bg-red-500/5' : 'border-transparent hover:bg-secondary/50'
                }`}
              >
                <div className="flex gap-3">
                  <div className="relative w-16 h-12 bg-zinc-800 rounded shrink-0 overflow-hidden flex items-center justify-center">
                    <PlayCircle className="w-6 h-6 text-white/50" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm text-foreground truncate">{lec.title}</h4>
                    <p className="text-[10px] text-muted-foreground mt-1 flex justify-between">
                      {lec.duration}
                      {lec.completed && <CheckCircle className="w-3 h-3 text-green-500" />}
                    </p>
                  </div>
                </div>
              </FloatingCard>
            </motion.div>
          ))}
        </div>
      </div>
      
    </div>
  );
}
