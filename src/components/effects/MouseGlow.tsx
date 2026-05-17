import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface MouseGlowProps {
  children: ReactNode;
  color?: string;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function MouseGlow({
  children,
  color = 'rgba(110,190,239,0.15)',
  size = 300,
  className,
  style,
}: MouseGlowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(50);
  const rawY = useMotionValue(50);
  const isActive = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 80, damping: 25 });
  const y = useSpring(rawY, { stiffness: 80, damping: 25 });
  const opacity = useSpring(isActive, { stiffness: 150, damping: 20 });

  const left = useTransform(x, (v) => `${v}%`);
  const top = useTransform(y, (v) => `${v}%`);

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    rawX.set(((e.clientX - rect.left) / rect.width) * 100);
    rawY.set(((e.clientY - rect.top) / rect.height) * 100);
    isActive.set(1);
  };

  const handleMouseLeave = () => {
    isActive.set(0);
  };

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ position: 'relative', overflow: 'hidden', ...style }}
    >
      <motion.div
        style={{
          position: 'absolute',
          pointerEvents: 'none',
          zIndex: 2,
          width: size,
          height: size,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
          left,
          top,
          x: '-50%',
          y: '-50%',
          opacity,
        }}
      />
      {children}
    </div>
  );
}
