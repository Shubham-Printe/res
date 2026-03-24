'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { Box } from '@mui/material';
import { useTheme as useCustomTheme } from '@/contexts/ThemeContext';

/** Lightweight scroll progress bar. No springs, no infinite animations, static gradient. */
export default function EnhancedScrollProgress() {
  const { mode } = useCustomTheme();
  const { scrollYProgress } = useScroll();
  // Direct transform: no spring, minimal work per frame
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 4,
        zIndex: 9999,
        background: mode === 'dark'
          ? 'rgba(255, 255, 255, 0.1)'
          : 'rgba(0, 0, 0, 0.1)',
      }}
    >
      <motion.div
        style={{
          height: '100%',
          background: 'linear-gradient(90deg, #8B5CF6 0%, #EC4899 100%)',
          scaleX,
          transformOrigin: '0%',
        }}
      />
    </Box>
  );
}

// Circular scroll progress — uses useTransform only (no spring, no infinite animation)
export function CircularScrollProgress() {
  const { mode } = useCustomTheme();
  const { scrollYProgress } = useScroll();
  const conicBackground = useTransform(scrollYProgress, (v) =>
    `conic-gradient(from 0deg, #8B5CF6 ${v * 100}%, transparent ${v * 100}%)`
  );

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 9999,
      }}
    >
      <motion.div
        style={{
          width: 60,
          height: 60,
          borderRadius: '50%',
          background: mode === 'dark'
            ? 'rgba(255, 255, 255, 0.1)'
            : 'rgba(0, 0, 0, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: `2px solid ${mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)'}`,
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <motion.div
          style={{
            width: 50,
            height: 50,
            borderRadius: '50%',
            background: conicBackground,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        />
      </motion.div>
    </Box>
  );
}
