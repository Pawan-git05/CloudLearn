'use client';

interface SpineProps {
  color?: string;
  height?: string;
}

export default function NotebookSpine({ color = '#7c5c3b', height = '100%' }: SpineProps) {
  return (
    <div
      className="relative flex-shrink-0 z-10"
      style={{
        width: '28px',
        height,
        background: `linear-gradient(
          90deg,
          ${color}dd 0%,
          #a07848 20%,
          #c8956a 35%,
          #b07040 50%,
          #a07848 65%,
          #8a6035 80%,
          ${color}ee 100%
        )`,
        boxShadow:
          '-3px 0 8px rgba(0,0,0,0.25), 3px 0 8px rgba(0,0,0,0.25), 0 0 2px rgba(0,0,0,0.15) inset',
      }}
    >
      {/* Ring holes / spiral binding effect */}
      <div className="absolute inset-0 flex flex-col items-center justify-around py-8">
        {[...Array(14)].map((_, i) => (
          <div
            key={i}
            className="w-5 h-3 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 50% 30%, rgba(255,255,255,0.25), rgba(0,0,0,0.4))',
              boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.5)',
              border: '1px solid rgba(0,0,0,0.3)',
            }}
          />
        ))}
      </div>

      {/* Subtle vertical texture lines */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.3) 3px, rgba(0,0,0,0.3) 4px)',
        }}
      />
    </div>
  );
}
