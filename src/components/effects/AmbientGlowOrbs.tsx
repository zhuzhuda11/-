import { useParallaxScroll } from '../../hooks/useParallaxScroll';
import { motion } from 'framer-motion';

interface Orb {
  color: string;
  size: number;
  x: string;
  y: string;
  speed: number;
  blur?: number;
}

interface AmbientGlowOrbsProps {
  orbs?: Orb[];
}

const defaultOrbs: Orb[] = [
  { color: 'rgba(70,139,88,0.25)', size: 500, x: '10%', y: '20%', speed: 0.4 },
  { color: 'rgba(110,190,239,0.2)', size: 400, x: '70%', y: '60%', speed: -0.3 },
  { color: 'rgba(242,155,125,0.18)', size: 450, x: '40%', y: '80%', speed: 0.25 },
  { color: 'rgba(72,187,120,0.15)', size: 350, x: '80%', y: '15%', speed: -0.35 },
];

export default function AmbientGlowOrbs({ orbs = defaultOrbs }: AmbientGlowOrbsProps) {
  const { ref, motionValue } = useParallaxScroll({ speed: 1, direction: 'y', range: [-60, 60] });

  return (
    <motion.div
      ref={ref}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden',
      }}
    >
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: orb.size,
            height: orb.size,
            borderRadius: '50%',
            background: orb.color,
            filter: `blur(${orb.blur ?? 120}px)`,
            left: orb.x,
            top: orb.y,
            y: motionValue,
          }}
          animate={{
            x: [0, 20, -15, 10, 0],
            y: [0, -15, 25, -10, 0],
          }}
          transition={{
            duration: 12 + i * 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </motion.div>
  );
}
