import { useScrollProgress } from '../../hooks/useParallaxScroll';
import { motion } from 'framer-motion';

interface EcgWaveDecorationProps {
  position?: 'top' | 'bottom';
  color?: string;
  opacity?: number;
}

export default function EcgWaveDecoration({
  position = 'bottom',
  color = '#468b58',
  opacity = 0.08,
}: EcgWaveDecorationProps) {
  const { ref, scrollYProgress } = useScrollProgress();

  // Classic ECG waveform pattern
  const ecgPath =
    'M0,40 L20,40 L24,40 L26,10 L28,70 L30,40 L34,40 L36,10 L38,70 L40,40 L60,40 L64,40 L66,10 L68,70 L70,40 L74,40 L76,10 L78,70 L80,40 L100,40 L104,40 L106,10 L108,70 L110,40 L114,40 L116,10 L118,70 L120,40 L140,40';

  return (
    <motion.div
      ref={ref}
      style={{
        position: 'absolute',
        [position]: 0,
        left: 0,
        right: 0,
        height: 80,
        pointerEvents: 'none',
        zIndex: 0,
        opacity,
        overflow: 'hidden',
      }}
    >
      <svg
        width="100%"
        height="80"
        viewBox="0 0 140 80"
        preserveAspectRatio="none"
        style={{ width: '100%', height: '100%' }}
      >
        <defs>
          <linearGradient id={`ecgGrad-${position}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={color} stopOpacity="0" />
            <stop offset="20%" stopColor={color} stopOpacity="1" />
            <stop offset="80%" stopColor={color} stopOpacity="1" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d={ecgPath}
          stroke={`url(#ecgGrad-${position})`}
          strokeWidth="1.5"
          fill="none"
          style={{
            pathLength: 1,
            strokeDasharray: 1,
            strokeDashoffset: scrollYProgress,
          }}
        />
        <motion.path
          d={ecgPath}
          stroke={`url(#ecgGrad-${position})`}
          strokeWidth="4"
          fill="none"
          style={{
            pathLength: 1,
            strokeDasharray: 1,
            strokeDashoffset: scrollYProgress,
            filter: 'blur(3px)',
          }}
        />
      </svg>
    </motion.div>
  );
}
