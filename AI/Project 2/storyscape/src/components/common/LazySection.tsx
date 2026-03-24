'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Box } from '@mui/material';

interface LazySectionProps {
  children: ReactNode;
  /** Min height of placeholder to avoid layout shift (e.g. '80vh', 600) */
  minHeight?: string | number;
  /** Root margin for IntersectionObserver: load when this far from viewport (default: 200px below) */
  rootMargin?: string;
  /** Disable lazy behavior and render immediately */
  eager?: boolean;
}

/**
 * Renders children only when the section is near the viewport.
 * Reduces initial DOM and JS work so the page feels snappier.
 */
export default function LazySection({
  children,
  minHeight = '50vh',
  rootMargin = '200px 0px 200px 0px',
  eager = false,
}: LazySectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(eager);

  useEffect(() => {
    if (eager) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { rootMargin, threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [eager, rootMargin]);

  const minHeightCss = typeof minHeight === 'number' ? `${minHeight}px` : minHeight;

  return (
    <Box
      ref={ref}
      component="section"
      aria-hidden={!inView}
      sx={{
        // Always keep minHeight so the layout never collapses when swapping placeholder → content.
        // That prevents document height from shrinking and the browser resetting scroll (e.g. on fast scroll).
        minHeight: minHeightCss,
        width: '100%',
      }}
    >
      {inView ? children : null}
    </Box>
  );
}
