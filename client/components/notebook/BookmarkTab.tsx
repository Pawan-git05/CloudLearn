'use client';

import { motion } from 'framer-motion';

interface BookmarkTabProps {
  label: string;
  color: string;
  textColor?: string;
  active?: boolean;
  onClick?: () => void;
  position?: number; // vertical offset in px
}

export default function BookmarkTab({
  label,
  color,
  textColor = '#fff',
  active = false,
  onClick,
  position = 0,
}: BookmarkTabProps) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ x: active ? 0 : -6, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="absolute right-0 flex items-center justify-center cursor-pointer select-none"
      style={{
        top: `${position}px`,
        width: active ? '54px' : '44px',
        height: '100px',
        zIndex: active ? 20 : 10,
        transformOrigin: 'right center',
      }}
      aria-label={`Switch to ${label}`}
      aria-pressed={active}
    >
      {/* Tab body */}
      <div
        className="w-full h-full flex items-center justify-center relative overflow-hidden"
        style={{
          background: active
            ? `linear-gradient(135deg, ${color}, ${color}cc)`
            : `linear-gradient(135deg, ${color}99, ${color}77)`,
          borderRadius: '6px 0 0 6px',
          boxShadow: active
            ? `-3px 0 12px rgba(0,0,0,0.3), inset 1px 0 0 rgba(255,255,255,0.2)`
            : `-2px 0 6px rgba(0,0,0,0.15)`,
          transition: 'all 0.2s ease',
        }}
      >
        {/* Label — rotated */}
        <span
          className="font-handwritten text-xs font-semibold tracking-wide whitespace-nowrap"
          style={{
            color: textColor,
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
            textShadow: '0 1px 2px rgba(0,0,0,0.3)',
            letterSpacing: '0.08em',
          }}
        >
          {label}
        </span>

        {/* Active indicator dot */}
        {active && (
          <motion.div
            layoutId="bookmark-dot"
            className="absolute top-2 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
            style={{ background: 'rgba(255,255,255,0.9)' }}
          />
        )}

        {/* Shine overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.5) 0%, transparent 60%)',
          }}
        />
      </div>
    </motion.button>
  );
}
