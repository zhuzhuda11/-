import { useEffect, useRef } from 'react';
import { useScrollProgress } from '../../hooks/useParallaxScroll';

interface BioDataFlowProps {
  opacity?: number;
  color?: string;
  lineCount?: number;
}

interface FlowLine {
  y: number;
  points: { x: number; y: number }[];
  speed: number;
  hue: number;
}

export default function BioDataFlow({
  opacity = 0.12,
  color = '#6ebeef',
  lineCount = 8,
}: BioDataFlowProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { ref: containerRef, scrollYProgress } = useScrollProgress();
  const animRef = useRef<number>(0);
  const linesRef = useRef<FlowLine[]>([]);
  const progressRef = useRef(0);

  // Subscribe to scroll progress without re-renders
  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => {
      progressRef.current = v;
    });
    return unsub;
  }, [scrollYProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.offsetWidth;
      canvas.height = parent.offsetHeight;
      initLines();
    };

    const initLines = () => {
      linesRef.current = Array.from({ length: lineCount }, (_, i) => {
        const y = (canvas.height / (lineCount + 1)) * (i + 1);
        const pts: { x: number; y: number }[] = [];
        const segments = 12;
        for (let j = 0; j <= segments; j++) {
          pts.push({
            x: (canvas.width / segments) * j,
            y: y + (Math.random() - 0.5) * 40,
          });
        }
        return {
          y,
          points: pts,
          speed: 0.3 + Math.random() * 0.7,
          hue: 160 + i * 15,
        };
      });
    };

    resize();
    window.addEventListener('resize', resize);

    const animate = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const progress = progressRef.current;
      const baseAlpha = opacity * (0.5 + progress * 0.5);

      linesRef.current.forEach((line) => {
        const hue = color === '#6ebeef' ? 195 : line.hue;
        ctx.beginPath();
        ctx.moveTo(line.points[0].x, line.points[0].y);

        for (let i = 1; i < line.points.length; i++) {
          const cp1x = line.points[i - 1].x + (line.points[i].x - line.points[i - 1].x) / 3;
          const cp1y = line.points[i - 1].y + Math.sin(Date.now() * 0.0005 * line.speed + i) * 8 * progress;
          const cp2x = line.points[i].x - (line.points[i].x - line.points[i - 1].x) / 3;
          const cp2y = line.points[i].y + Math.cos(Date.now() * 0.0005 * line.speed + i) * 8 * progress;
          ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, line.points[i].x, line.points[i].y);
        }

        ctx.strokeStyle = `hsla(${hue}, 45%, 60%, ${baseAlpha})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // Data packet dots
        line.points.forEach((_pt, i) => {
          const dotPhase = (Date.now() * 0.001 * line.speed + i * 0.8) % (line.points.length * 0.8);
          if (dotPhase < 1) {
            const t = dotPhase;
            const idx = Math.floor(t);
            const frac = t - idx;
            if (idx < line.points.length - 1) {
              const dx = line.points[idx + 1].x - line.points[idx].x;
              const dy = line.points[idx + 1].y - line.points[idx].y;
              const dotX = line.points[idx].x + dx * frac;
              const dotY = line.points[idx].y + dy * frac;
              ctx.beginPath();
              ctx.arc(dotX, dotY, 2.5, 0, Math.PI * 2);
              ctx.fillStyle = `hsla(${hue}, 70%, 75%, ${baseAlpha * 1.5})`;
              ctx.fill();
              // Glow
              ctx.beginPath();
              ctx.arc(dotX, dotY, 6, 0, Math.PI * 2);
              ctx.fillStyle = `hsla(${hue}, 70%, 75%, ${baseAlpha * 0.3})`;
              ctx.fill();
            }
          }
        });
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animRef.current);
    };
  }, [color, lineCount, opacity]);

  return (
    <div ref={containerRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
    </div>
  );
}
