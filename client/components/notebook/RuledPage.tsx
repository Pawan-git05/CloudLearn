'use client';

import { forwardRef } from 'react';
import { motion } from 'framer-motion';

interface RuledPageProps {
  side?: 'left' | 'right' | 'center';
  children?: React.ReactNode;
  className?: string;
  withMargin?: boolean;
  onClick?: () => void;
  interactive?: boolean;
  style?: React.CSSProperties;
}

const RuledPage = forwardRef<HTMLDivElement, RuledPageProps>(
  ({ side = 'right', children, className = '', withMargin = true, onClick, interactive = false, style }, ref) => {
    const curlClass = side === 'left' ? 'page-curl-left' : 'page-curl-right';
    const radiusClass =
      side === 'left'
        ? 'rounded-l-sm rounded-r-none'
        : side === 'right'
        ? 'rounded-r-sm rounded-l-none'
        : 'rounded-sm';

    return (
      <motion.div
        ref={ref}
        onClick={onClick}
        className={`
          relative paper-texture overflow-hidden
          ${withMargin ? 'ruled-lines' : 'ruled-lines-simple'}
          ${curlClass}
          ${radiusClass}
          ${interactive ? 'cursor-pointer' : ''}
          ${className}
        `}
        style={{
          backgroundColor: '#faf6ef',
          minHeight: '100%',
          ...style,
        }}
        whileHover={
          interactive
            ? {
                y: -3,
                boxShadow:
                  side === 'left'
                    ? '4px 0 8px rgba(0,0,0,0.1), -6px 12px 30px rgba(0,0,0,0.18), 0 30px 70px rgba(0,0,0,0.22)'
                    : '-4px 0 8px rgba(0,0,0,0.1), 6px 12px 30px rgba(0,0,0,0.18), 0 30px 70px rgba(0,0,0,0.22)',
              }
            : undefined
        }
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        {/* Page number hole punches on binding side */}
        {side === 'left' && (
          <div className="absolute right-0 top-0 bottom-0 w-8 flex flex-col items-center justify-around py-12 pointer-events-none">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-4 h-4 rounded-full border border-gray-300"
                style={{ background: 'rgba(0,0,0,0.06)' }}
              />
            ))}
          </div>
        )}
        {side === 'right' && (
          <div className="absolute left-0 top-0 bottom-0 w-8 flex flex-col items-center justify-around py-12 pointer-events-none">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-4 h-4 rounded-full border border-gray-300"
                style={{ background: 'rgba(0,0,0,0.06)' }}
              />
            ))}
          </div>
        )}

        {/* Content */}
        <div className="relative h-full">{children}</div>
      </motion.div>
    );
  }
);

RuledPage.displayName = 'RuledPage';
export default RuledPage;
