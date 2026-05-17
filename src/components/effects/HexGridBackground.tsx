import { useParallaxScroll } from '../../hooks/useParallaxScroll';
import { motion } from 'framer-motion';

interface HexGridBackgroundProps {
  opacity?: number;
  color?: string;
  cellSize?: number;
}

export default function HexGridBackground({
  opacity = 0.04,
  color = '#6ebeef',
  cellSize = 60,
}: HexGridBackgroundProps) {
  const { ref, motionValue } = useParallaxScroll({ speed: 0.15, direction: 'y', range: [-20, 20] });

  const hexSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${cellSize}" height="${cellSize * 0.87}">
    <polygon points="${cellSize / 2},0 ${cellSize},${cellSize * 0.25} ${cellSize},${cellSize * 0.75} ${cellSize / 2},${cellSize * 0.87} 0,${cellSize * 0.75} 0,${cellSize * 0.25}"
    fill="none" stroke="${color.replace('#', '%23')}" stroke-width="0.5"/>
  </svg>`;

  return (
    <motion.div
      ref={ref}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        opacity,
        backgroundImage: `url("data:image/svg+xml,${hexSvg}")`,
        backgroundSize: `${cellSize * 1.5}px ${cellSize * 1.3}px`,
        y: motionValue,
      }}
    />
  );
}
