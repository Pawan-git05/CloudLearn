'use client';

import { useState, useRef, useEffect } from 'react';
import { Search, Bell, Menu, LogOut, X } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';

interface TopbarProps {
  toggleSidebar: () => void;
}

// Sample notifications (in production, fetch from API)
const SAMPLE_NOTIFICATIONS = [
  { id: 1, title: 'New Assignment Posted', desc: 'Data Structures - Assignment 3 is now live', time: '2 min ago', unread: true },
  { id: 2, title: 'Course Update', desc: 'Machine Learning module 5 has been updated', time: '1 hour ago', unread: true },
  { id: 3, title: 'Achievement Unlocked! 🏆', desc: 'You completed your 7-day streak!', time: '3 hours ago', unread: false },
  { id: 4, title: 'Feedback Received', desc: 'Your instructor left feedback on Assignment 2', time: 'Yesterday', unread: false },
];

export function DashboardTopbar({ toggleSidebar }: TopbarProps) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [showNotifications, setShowNotifications] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  
  // Format pathname to a readable title
  const title = pathname === '/dashboard/student' 
    ? 'Overview' 
    : pathname.split('/').pop()?.charAt(0).toUpperCase() + pathname.split('/').pop()?.slice(1);

  const unreadCount = SAMPLE_NOTIFICATIONS.filter(n => n.unread).length;

  // Close notifications dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="h-16 border-b border-border bg-background/50 backdrop-blur-xl sticky top-0 z-40 flex items-center justify-between px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-bold text-foreground hidden sm:block">{title}</h1>
      </div>

      <div className="flex items-center gap-4 flex-1 justify-end">
        {/* Search Bar */}
        <div className="hidden md:flex relative max-w-sm w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search courses, notes..." 
            className="w-full bg-secondary/50 border border-border rounded-full pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-all text-foreground placeholder:text-muted-foreground"
          />
        </div>

        {/* Notifications Bell */}
        <div className="relative" ref={notifRef}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-full hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-red-500 border-2 border-background text-[10px] font-bold text-white flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notification Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 top-12 w-80 sm:w-96 bg-white dark:bg-zinc-900 border border-border rounded-2xl shadow-2xl overflow-hidden z-50 animate-in slide-in-from-top-2 duration-200">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-gray-50 dark:bg-zinc-800">
                <h3 className="font-bold text-sm">Notifications</h3>
                <button 
                  onClick={() => setShowNotifications(false)}
                  className="p-1 rounded-full hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {SAMPLE_NOTIFICATIONS.map((notif) => (
                  <div 
                    key={notif.id} 
                    className={`px-4 py-3 border-b border-border/50 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer ${notif.unread ? 'bg-red-50 dark:bg-red-950/40' : ''}`}
                  >
                    <div className="flex items-start gap-3">
                      {notif.unread && (
                        <span className="mt-1.5 h-2 w-2 rounded-full bg-red-500 shrink-0" />
                      )}
                      <div className={notif.unread ? '' : 'ml-5'}>
                        <p className="text-sm font-bold text-foreground">{notif.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{notif.desc}</p>
                        <p className="text-[11px] text-muted-foreground/70 mt-1">{notif.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2.5 border-t border-border bg-gray-50 dark:bg-zinc-800">
                <button className="text-xs font-bold text-red-500 hover:underline w-full text-center">
                  Mark all as read
                </button>
              </div>
            </div>
          )}
        </div>
        
        <ThemeToggle />

        {/* Logout Button */}
        <button
          onClick={() => signOut({ callbackUrl: '/login' })}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-red-500 hover:bg-red-500/10 border border-red-500/20 hover:border-red-500/40 transition-all duration-200"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Log Out</span>
        </button>
      </div>
    </header>
  );
}
