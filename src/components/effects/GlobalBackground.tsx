import { useEffect, createContext, useContext } from 'react';
import { motion, useMotionValue, useSpring, MotionValue } from 'framer-motion';

// ── Mouse context ──────────────────────────────────────────────
interface MouseCtx { x: MotionValue<number>; y: MotionValue<number> }
const MouseCtx = createContext<MouseCtx>({ x: new MotionValue(0), y: new MotionValue(0) });

// ── Sub-components (each owns its hooks at top level) ─────────

function MouseOrb({ color, size, left, top, stiffness, damping, mass, blur }: {
  color: string; size: number; left: string; top: string;
  stiffness: number; damping: number; mass: number; blur: number;
}) {
  const { x: mx, y: my } = useContext(MouseCtx);
  const sx = useSpring(mx, { stiffness, damping, mass });
  const sy = useSpring(my, { stiffness, damping, mass });

  return (
    <motion.div
      style={{
        position: 'absolute',
        width: size, height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle at center, ${color}, transparent 70%)`,
        filter: `blur(${blur}px)`,
        left, top,
        x: sx, y: sy,
        translateX: '-50%', translateY: '-50%',
      }}
    />
  );
}

function MouseDot({ size, left, top, stiffness, damping, mass, delay }: {
  size: number; left: string; top: string; stiffness: number; damping: number; mass: number; delay: number;
}) {
  const { x: mx, y: my } = useContext(MouseCtx);
  const sx = useSpring(mx, { stiffness, damping, mass });
  const sy = useSpring(my, { stiffness, damping, mass });

  return (
    <motion.div
      style={{
        position: 'absolute',
        width: size, height: size,
        borderRadius: '50%',
        background: 'rgba(110,190,239,0.15)',
        left, top,
        x: sx, y: sy,
      }}
      animate={{ opacity: [0.3, 0.8, 0.3], scale: [1, 1.5, 1] }}
      transition={{ duration: 5, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}

// ── Main ───────────────────────────────────────────────────────

const orbDefs = [
  { color: 'rgba(70,139,88,0.07)', size: 800, left: '15%', top: '25%', stiffness: 15, damping: 30, mass: 1.0, blur: 140 },
  { color: 'rgba(110,190,239,0.06)', size: 700, left: '75%', top: '55%', stiffness: 20, damping: 30, mass: 1.3, blur: 130 },
  { color: 'rgba(242,155,125,0.05)', size: 650, left: '50%', top: '70%', stiffness: 18, damping: 30, mass: 1.1, blur: 120 },
  { color: 'rgba(72,187,120,0.04)', size: 900, left: '85%', top: '10%', stiffness: 12, damping: 30, mass: 1.6, blur: 150 },
];

const dotDefs = [
  { left: '20%', top: '40%', size: 4, delay: 0 },
  { left: '65%', top: '30%', size: 3, delay: 2 },
  { left: '35%', top: '75%', size: 5, delay: 4 },
  { left: '80%', top: '65%', size: 3, delay: 1 },
  { left: '55%', top: '15%', size: 4, delay: 3 },
];

export default function GlobalBackground() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      // Range: -1..1 mapped to ~-70..70 px of movement
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 140);
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 140);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  return (
    <MouseCtx.Provider value={{ x: mouseX, y: mouseY }}>
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9995, overflow: 'hidden',
      }}>
        {orbDefs.map((o, i) => <MouseOrb key={`orb-${i}`} {...o} />)}

        {dotDefs.map((d, i) => (
          <MouseDot key={`dot-${i}`} {...d} stiffness={20} damping={25} mass={0.8} />
        ))}
      </div>
    </MouseCtx.Provider>
  );
}
