import { useReducedMotion, useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { useRef, type ReactNode } from 'react';

const ease = [0.22, 1, 0.36, 1] as const;

/** Fade and rise when entering the viewport. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </m.div>
  );
}

/**
 * Curtain-like reveal for images. The viewport is watched on the outer box,
 * because a fully clipped element never counts as visible.
 */
export function ImageReveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={`overflow-hidden ${className}`}>{children}</div>;
  return (
    <m.div className={`overflow-hidden ${className}`} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.15 }}>
      <m.div
        className="size-full"
        variants={{
          hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
          shown: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.1, ease } },
        }}
      >
        {children}
      </m.div>
    </m.div>
  );
}

/** Content drifts slower than the page. The child is taller than its frame to leave room. */
export function Parallax({ children, className = '' }: { children: ReactNode; className?: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);
  return (
    <div ref={frame} className={`overflow-hidden ${className}`}>
      <m.div className="relative -top-[8%] h-[116%]" style={{ y: reduced ? 0 : y }}>
        {children}
      </m.div>
    </div>
  );
}
