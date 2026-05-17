import { type ReactNode } from 'react';
import { motion, type Variants } from 'framer-motion';

interface StaggerRevealProps {
  children: ReactNode;
  direction?: 'up' | 'left' | 'right' | 'none';
  staggerDelay?: number;
  threshold?: number;
  once?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
const spring = { type: 'spring' as const, stiffness: 120, damping: 18, mass: 0.6 };

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
      ...spring,
    },
  },
};

const itemVariants: Variants = {
  hidden: (d: string) => ({
    opacity: 0,
    y: d === 'up' || d === 'none' ? 50 : 0,
    x: d === 'left' ? -40 : d === 'right' ? 40 : 0,
  }),
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    transition: spring,
  },
};

export default function StaggerReveal({
  children,
  direction = 'up',
  staggerDelay,
  threshold = 0.15,
  once = true,
  className,
  style,
}: StaggerRevealProps) {
  void staggerDelay; // consumed by container variant staggerChildren
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: threshold, margin: '-40px 0px' }}
      custom={direction}
      className={className}
      style={style}
    >
      {Array.isArray(children)
        ? children.map((child, i) => (
            <motion.div key={i} variants={itemVariants} custom={direction}>
              {child}
            </motion.div>
          ))
        : children}
    </motion.div>
  );
}

/** Simple spring-reveal wrapper for single elements */
export function SpringReveal({
  children,
  direction = 'up',
  delay = 0,
  className,
  style,
}: {
  children: ReactNode;
  direction?: 'up' | 'left' | 'right' | 'none';
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: direction === 'up' ? 40 : 0, x: direction === 'left' ? -30 : direction === 'right' ? 30 : 0 }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.15, margin: '-40px 0px' }}
      transition={{ ...spring, delay }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/** Character-by-character reveal — left to right */
export function CharReveal({
  text,
  as: Tag = 'span',
  delay = 0,
  staggerDelay = 0.035,
  className,
  style,
}: {
  text: string;
  as?: 'h2' | 'span';
  delay?: number;
  staggerDelay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <Tag className={className} style={style}>
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4, margin: '-40px 0px' }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: staggerDelay, delayChildren: delay } },
        }}
        style={{ display: 'inline' }}
      >
        {text.split('').map((ch, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: { opacity: 0, y: 24, filter: 'blur(4px)' },
              visible: {
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                transition: { type: 'spring', stiffness: 100, damping: 18, mass: 0.8 },
              },
            }}
            style={{
              display: 'inline-block',
              whiteSpace: ch === ' ' ? 'pre' : 'normal',
              willChange: 'transform, opacity, filter',
            }}
          >
            {ch}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  );
}
