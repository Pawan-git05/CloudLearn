'use client';

interface StickyNoteProps {
  children: React.ReactNode;
  color?: string;
  rotation?: number;
  className?: string;
}

const NOTE_COLORS = {
  yellow: { bg: '#fef9c3', border: '#fde68a', top: '#fbbf24' },
  green:  { bg: '#dcfce7', border: '#a7f3d0', top: '#34d399' },
  blue:   { bg: '#dbeafe', border: '#bfdbfe', top: '#60a5fa' },
  pink:   { bg: '#fce7f3', border: '#fbcfe8', top: '#f472b6' },
  orange: { bg: '#ffedd5', border: '#fed7aa', top: '#fb923c' },
  purple: { bg: '#ede9fe', border: '#ddd6fe', top: '#a78bfa' },
};

export default function StickyNote({
  children,
  color = 'yellow',
  rotation = 0,
  className = '',
}: StickyNoteProps) {
  const palette = NOTE_COLORS[color as keyof typeof NOTE_COLORS] ?? NOTE_COLORS.yellow;

  return (
    <div
      className={`relative inline-block ${className}`}
      style={{
        transform: `rotate(${rotation}deg)`,
        background: palette.bg,
        border: `1px solid ${palette.border}`,
        borderRadius: '2px',
        boxShadow: '3px 3px 6px rgba(0,0,0,0.12), 0 8px 16px rgba(0,0,0,0.07)',
        padding: '12px 14px 16px',
        minWidth: '120px',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      }}
    >
      {/* Top tape strip */}
      <div
        className="absolute top-0 left-0 right-0 h-1 rounded-t-sm"
        style={{ background: palette.top, opacity: 0.7 }}
      />
      {/* Paper fold bottom-right */}
      <div
        className="absolute bottom-0 right-0 w-5 h-5"
        style={{
          background: `linear-gradient(225deg, rgba(0,0,0,0.08) 50%, ${palette.bg} 50%)`,
          borderRadius: '0 0 2px 0',
        }}
      />
      {children}
    </div>
  );
}
