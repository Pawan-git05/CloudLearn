'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Award, Target, Zap, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { FloatingCard } from '@/components/dashboard/FloatingCard';

export default function ProgressPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/dashboard/progress/123')
      .then(res => res.json())
      .then(d => {
        setData(d);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-8 flex justify-center"><div className="animate-spin h-8 w-8 border-4 border-green-500 border-t-transparent rounded-full" /></div>;

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <Link href="/dashboard/student" className="inline-flex items-center gap-1.5 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors mb-3">
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
        <h1 className="text-3xl font-extrabold flex items-center gap-3">
          <TrendingUp className="text-green-500 h-8 w-8" />
          Progress & Analytics
        </h1>
        <p className="text-muted-foreground mt-2">Track your learning goals and performance history.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Completion Ring */}
        <FloatingCard className="flex flex-col items-center justify-center p-8 lg:col-span-1">
           <h3 className="text-lg font-bold w-full text-center mb-6">Overall Completion</h3>
           <div className="relative w-48 h-48">
             <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
               <circle cx="50" cy="50" r="40" fill="transparent" stroke="currentColor" strokeWidth="8" className="text-secondary" />
               <motion.circle 
                 cx="50" cy="50" r="40" 
                 fill="transparent" 
                 stroke="currentColor" 
                 strokeWidth="8" 
                 strokeLinecap="round"
                 className="text-green-500"
                 initial={{ strokeDasharray: "0 251.2" }}
                 animate={{ strokeDasharray: `${(data.completionRate * 251.2) / 100} 251.2` }}
                 transition={{ duration: 1.5, ease: "easeOut" }}
               />
             </svg>
             <div className="absolute inset-0 flex flex-col items-center justify-center">
               <span className="text-4xl font-black">{data.completionRate}%</span>
             </div>
           </div>
           
           <div className="flex gap-4 mt-8 w-full">
             <div className="flex-1 bg-secondary rounded-xl p-3 text-center">
               <Target className="w-5 h-5 mx-auto text-blue-500 mb-1" />
               <div className="text-xs text-muted-foreground">Goals Met</div>
               <div className="font-bold">8/10</div>
             </div>
             <div className="flex-1 bg-secondary rounded-xl p-3 text-center">
               <Zap className="w-5 h-5 mx-auto text-yellow-500 mb-1" />
               <div className="text-xs text-muted-foreground">Streak</div>
               <div className="font-bold">14 Days</div>
             </div>
           </div>
        </FloatingCard>

        {/* Weekly Chart Area */}
        <FloatingCard className="lg:col-span-2 p-6 flex flex-col">
          <h3 className="text-lg font-bold mb-6">Weekly Learning Hours</h3>
          
          <div className="flex-1 flex items-end justify-between gap-2 mt-auto pt-4 h-48">
            {data.weeklyActivity.map((day: any, i: number) => {
              const height = (day.hours / 6) * 100; // max 6 hrs assumed
              return (
                <div key={day.day} className="flex flex-col items-center gap-2 flex-1 group">
                  <div className="w-full bg-secondary rounded-t-sm rounded-b-sm relative flex justify-center h-full items-end">
                    {/* Tooltip on hover */}
                     <span className="absolute -top-7 opacity-0 group-hover:opacity-100 bg-background border border-border px-2 py-1 rounded text-[10px] font-bold transition-opacity">
                        {day.hours}h
                     </span>
                    <motion.div 
                      className="w-full bg-green-500 rounded-t-sm group-hover:bg-green-400 transition-colors"
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground font-medium">{day.day}</span>
                </div>
              );
            })}
          </div>
        </FloatingCard>

        {/* Skills Radar / Bars */}
        <FloatingCard className="lg:col-span-3 p-6">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Award className="w-5 h-5 text-purple-500" />
            Skill Mastery
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {data.skills.map((skill: any, i: number) => (
              <div key={skill.name}>
                <div className="flex justify-between font-bold text-sm mb-2">
                  <span>{skill.name}</span>
                  <span className="text-purple-500">{skill.value}%</span>
                </div>
                <div className="h-2-5 w-full bg-secondary rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.value}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </FloatingCard>

      </div>
    </div>
  );
}
