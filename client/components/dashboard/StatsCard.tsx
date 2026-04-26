'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { FloatingCard } from './FloatingCard';

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  delay?: number;
  trend?: {
    value: number;
    isUp: boolean;
  };
  colorTheme?: 'blue' | 'green' | 'purple' | 'orange' | 'red';
}

export function StatsCard({ 
  title, 
  value, 
  icon: Icon, 
  delay = 0, 
  trend,
  colorTheme = 'blue'
}: StatsCardProps) {
  // Animated counter
  const [count, setCount] = useState(typeof value === 'number' ? 0 : value);

  useEffect(() => {
    if (typeof value === 'number') {
      let start = 0;
      const end = value;
      if (start === end) return;
      let totalDuration = 1000;
      let incrementTime = (totalDuration / end) * 2;
      
      let timer = setInterval(() => {
        start += 1;
        setCount(String(start));
        if (start === end) clearInterval(timer);
      }, incrementTime);
      return () => clearInterval(timer);
    }
  }, [value]);

  const themeColors = {
    blue: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
    green: 'text-green-500 bg-green-500/10 border-green-500/20',
    purple: 'text-purple-500 bg-purple-500/10 border-purple-500/20',
    orange: 'text-orange-500 bg-orange-500/10 border-orange-500/20',
    red: 'text-red-500 bg-red-500/10 border-red-500/20',
  };

  return (
    <FloatingCard delay={delay} className="p-0">
      <div className="flex items-center gap-4">
        <div className={cn("h-12 w-12 rounded-xl flex items-center justify-center border", themeColors[colorTheme])}>
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">
            {title}
          </p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-black text-foreground font-mono">
              {count}
            </h3>
            {trend && (
              <span className={cn(
                "text-xs font-bold px-1.5 py-0.5 rounded-full",
                trend.isUp ? "text-green-600 bg-green-100 dark:bg-green-900/30" : "text-red-600 bg-red-100 dark:bg-red-900/30"
              )}>
                {trend.isUp ? '↑' : '↓'} {trend.value}%
              </span>
            )}
          </div>
        </div>
      </div>
    </FloatingCard>
  );
}
