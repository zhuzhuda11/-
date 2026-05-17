import { useRef } from 'react';
import { useScroll, useTransform, MotionValue } from 'framer-motion';

interface UseParallaxScrollOptions {
  /** Parallax intensity multiplier. Negative = opposite direction. Default 0.3 */
  speed?: number;
  /** Direction of parallax effect */
  direction?: 'y' | 'x' | 'scale' | 'rotate';
  /** Output range in pixels/degrees (for scale: 1 ± range). Default [-80, 80] */
  range?: [number, number];
}

/**
 * Returns a ref to attach to a container element and a MotionValue that
 * shifts based on the element's scroll position in the viewport.
 * The value goes from range[0] to range[1] as the element scrolls
 * from entering the viewport to leaving it.
 */
export function useParallaxScroll(options: UseParallaxScrollOptions = {}) {
  const { speed = 0.3, direction = 'y', range = [-80, 80] } = options;
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const effectiveRange: [number, number] =
    direction === 'scale'
      ? [1 - speed, 1 + speed]
      : [range[0] * speed, range[1] * speed];

  const motionValue: MotionValue<number> = useTransform(
    scrollYProgress,
    [0, 1],
    effectiveRange,
  );

  return { ref, motionValue, scrollYProgress };
}

/**
 * Simpler hook that returns a 0→1 progress value for a section's
 * scroll position through the viewport.
 */
export function useScrollProgress(
  offset: ('start end' | 'end start' | 'start start' | 'end end' | `start ${number}` | `end ${number}`)[] = ['start end', 'end start'],
) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: offset as any });
  return { ref, scrollYProgress };
}
