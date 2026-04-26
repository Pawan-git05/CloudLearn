'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import React from 'react';

interface FloatingCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  gradientHover?: boolean;
}

export function FloatingCard({ 
  children, 
  className, 
  delay = 0,
  gradientHover = true,
  ...props 
}: FloatingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className={cn(
        "relative rounded-3xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl",
        "border border-slate-200/50 dark:border-white/10 shadow-sm",
        "hover:border-red-500/50 hover:shadow-[0_10px_40px_-10px_rgba(239,68,68,0.4)] hover:-translate-y-1 hover:scale-[1.02] transition-all duration-500",
        "overflow-hidden group cursor-pointer",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 dark:via-white/10 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 z-20 pointer-events-none" />
      
      <div className="relative z-10 p-6 h-full flex flex-col">
        {children}
      </div>
      
      {/* Hover glow effect */}
      {gradientHover && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-red-500/10 to-rose-500/10 z-0 pointer-events-none" />
      )}
    </motion.div>
  );
}
