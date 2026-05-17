import { useParallaxScroll } from '../../hooks/useParallaxScroll';
import { motion } from 'framer-motion';

interface DnaHelixProps {
  side?: 'left' | 'right';
  opacity?: number;
  width?: number;
  height?: number;
  color?: string;
}

export default function DnaHelixDecoration({
  side = 'right',
  opacity = 0.06,
  width = 300,
  height = 700,
  color = '#468b58',
}: DnaHelixProps) {
  const { ref, motionValue } = useParallaxScroll({ speed: 0.5, direction: 'rotate', range: [-15, 15] });

  return (
    <motion.div
      ref={ref}
      style={{
        position: 'absolute',
        [side]: side === 'right' ? -40 : 'auto',
        [side === 'right' ? 'left' : 'right']: side === 'right' ? 'auto' : -40,
        top: '50%',
        transform: 'translateY(-50%)',
        rotate: motionValue,
        width,
        height,
        pointerEvents: 'none',
        zIndex: 0,
        opacity,
      }}
    >
      <svg viewBox={`0 0 ${width} ${height}`} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`dnaGrad-${side}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0" />
            <stop offset="15%" stopColor={color} stopOpacity="0.8" />
            <stop offset="50%" stopColor="#6ebeef" stopOpacity="1" />
            <stop offset="85%" stopColor={color} stopOpacity="0.8" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Strand 1 */}
        <path
          d={`M${width * 0.2} 20 C${width * 0.8} ${height * 0.15}, ${width * 0.8} ${height * 0.25}, ${width * 0.5} ${height * 0.35} C${width * 0.2} ${height * 0.45}, ${width * 0.2} ${height * 0.55}, ${width * 0.5} ${height * 0.65} C${width * 0.8} ${height * 0.75}, ${width * 0.8} ${height * 0.85}, ${width * 0.2} ${height - 20}`}
          stroke={`url(#dnaGrad-${side})`}
          strokeWidth="1.5"
          fill="none"
        />
        {/* Strand 2 */}
        <path
          d={`M${width * 0.8} 20 C${width * 0.2} ${height * 0.15}, ${width * 0.2} ${height * 0.25}, ${width * 0.5} ${height * 0.35} C${width * 0.8} ${height * 0.45}, ${width * 0.8} ${height * 0.55}, ${width * 0.5} ${height * 0.65} C${width * 0.2} ${height * 0.75}, ${width * 0.2} ${height * 0.85}, ${width * 0.8} ${height - 20}`}
          stroke={`url(#dnaGrad-${side})`}
          strokeWidth="1"
          fill="none"
          opacity="0.6"
        />
        {/* Base pair lines */}
        {Array.from({ length: 14 }, (_, i) => {
          const y = 40 + (i / 13) * (height - 80);
          const t = i / 13;
          const x1 = width * (0.25 + 0.5 * Math.abs(Math.sin(t * Math.PI)));
          const x2 = width * (0.25 + 0.5 * Math.abs(Math.sin(t * Math.PI + Math.PI)));
          return (
            <line
              key={i}
              x1={Math.min(x1, x2)}
              y1={y}
              x2={Math.max(x1, x2)}
              y2={y}
              stroke={color}
              strokeWidth="0.5"
              opacity={0.3 + 0.4 * (1 - Math.abs(t - 0.5) * 2)}
            />
          );
        })}
        {/* Nucleotide dots at strand intersections */}
        {Array.from({ length: 14 }, (_, i) => {
          const t = i / 13;
          const y = 40 + t * (height - 80);
          return (
            <circle key={`a-${i}`} cx={width * 0.35} cy={y} r="2.5" fill={color} opacity={0.2 + 0.3 * (1 - Math.abs(t - 0.5) * 2)} />
          );
        })}
        {Array.from({ length: 14 }, (_, i) => {
          const t = i / 13;
          const y = 40 + t * (height - 80);
          return (
            <circle key={`b-${i}`} cx={width * 0.65} cy={y} r="2" fill="#6ebeef" opacity={0.15 + 0.25 * (1 - Math.abs(t - 0.5) * 2)} />
          );
        })}
      </svg>
    </motion.div>
  );
}
