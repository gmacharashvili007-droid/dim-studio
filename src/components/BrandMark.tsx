import React from 'react';
import { motion } from 'framer-motion';

export function BrandMark({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const fontSize = size === 'sm' ? '14px' : size === 'lg' ? '26px' : '16px';
  const dotSize = size === 'sm' ? '5px' : size === 'lg' ? '8px' : '6px';

  return (
    <span
      className="inline-flex items-center gap-2 select-none whitespace-nowrap"
      style={{
        fontFamily: "'Parkinsans', sans-serif",
        fontWeight: 600,
        fontSize,
        letterSpacing: '0.08em',
        color: '#FEFEFF',
        lineHeight: 1.1,
      }}
    >
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [1, 0.25, 1] }}
        transition={{ duration: 1.25, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          width: dotSize,
          height: dotSize,
          borderRadius: '50%',
          backgroundColor: '#ff3232',
          boxShadow: '0 0 8px #ff3232',
          flexShrink: 0,
        }}
      />
      <span>
        DIM <span style={{ fontWeight: 400, opacity: 0.85 }}>Studio</span>
      </span>
    </span>
  );
}
