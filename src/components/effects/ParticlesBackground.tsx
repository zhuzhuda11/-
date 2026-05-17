import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

interface Particle {
  x: number;
  y: number; // page-space Y coordinate
  vx: number;
  vy: number;
  r: number;
  opacity: number;
  color: string;
}

const COLORS = [
  'rgba(110, 190, 239, VAR)',
  'rgba(72, 187, 120, VAR)',
  'rgba(242, 155, 125, VAR)',
  'rgba(79, 140, 190, VAR)',
];

export default function ParticlesBackground({ className, global: isGlobal }: { className?: string; global?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const location = useLocation();

  // Per-page settings
  const isHome = isGlobal && location.pathname === '/';
  const isLowOpacity = isGlobal && (location.pathname === '/news-publications' || location.pathname === '/about-careers');
  const particleCount = isGlobal ? (isHome ? 140 : 90) : 50;
  const opacityMul = isGlobal ? (isLowOpacity ? 0.45 : 1) : 1;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let particles: Particle[] = [];
    const connectionDist = 150;
    const pageHeightRef = { current: window.innerHeight };
    const count = particleCount;
    const oMul = opacityMul;

    function getPageHeight(): number {
      if (!isGlobal) return canvas!.height;
      return Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight,
        window.innerHeight,
      );
    }

    function resize() {
      if (isGlobal) {
        canvas!.width = window.innerWidth;
        canvas!.height = window.innerHeight;
        pageHeightRef.current = getPageHeight();
      } else {
        const parent = canvas!.parentElement;
        if (parent) {
          canvas!.width = parent.clientWidth;
          canvas!.height = parent.clientHeight;
        }
      }
    }

    function createParticles() {
      const w = canvas!.width;
      const h = isGlobal ? pageHeightRef.current : canvas!.height;
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          r: isGlobal ? Math.random() * 3 + 1.5 : Math.random() * 2.5 + 1.5,
          opacity: (isGlobal ? Math.random() * 0.45 + 0.15 : Math.random() * 0.35 + 0.12) * oMul,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        });
      }
    }

    function handleMouseMove(e: MouseEvent) {
      mouseRef.current = {
        x: e.clientX,
        y: e.clientY + window.scrollY, // page-space
        active: true,
      };
    }

    function handleMouseLeave() {
      mouseRef.current.active = false;
    }

    if (isGlobal) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseleave', handleMouseLeave);
    } else {
      canvas.addEventListener('mousemove', (e: MouseEvent) => {
        const rect = canvas!.getBoundingClientRect();
        mouseRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        };
      });
      canvas.addEventListener('mouseleave', handleMouseLeave);
    }

    function draw() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      const mouse = mouseRef.current;
      const scrollY = isGlobal ? window.scrollY : 0;
      const viewW = canvas!.width;
      const viewH = canvas!.height;

      // Connection lines
      for (let i = 0; i < particles.length; i++) {
        const piScreenY = particles[i].y - scrollY;
        if (piScreenY < -80 || piScreenY > viewH + 80) continue;

        for (let j = i + 1; j < particles.length; j++) {
          const pjScreenY = particles[j].y - scrollY;
          if (pjScreenY < -80 || pjScreenY > viewH + 80) continue;

          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDist) {
            const alpha = (1 - dist / connectionDist) * 0.12;
            ctx!.beginPath();
            ctx!.moveTo(particles[i].x, piScreenY);
            ctx!.lineTo(particles[j].x, pjScreenY);
            ctx!.strokeStyle = `rgba(110, 190, 239, ${alpha})`;
            ctx!.lineWidth = 0.5;
            ctx!.stroke();
          }
        }
      }

      // Update and draw particles
      for (const p of particles) {
        // Mouse attraction (page-space)
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 200 && dist > 0) {
            const force = (1 - dist / 200) * 0.04;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        p.vx *= 0.999;
        p.vy *= 0.999;

        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (speed > 0.6) {
          p.vx = (p.vx / speed) * 0.6;
          p.vy = (p.vy / speed) * 0.6;
        }

        p.x += p.vx;
        p.y += p.vy;

        const pageH = isGlobal ? pageHeightRef.current : canvas!.height;
        if (p.x < 0 || p.x > viewW) p.vx *= -1;
        if (p.y < 0 || p.y > pageH) p.vy *= -1;
        p.x = Math.max(0, Math.min(viewW, p.x));
        p.y = Math.max(0, Math.min(pageH, p.y));

        // Draw at screen-space Y
        const screenY = isGlobal ? p.y - scrollY : p.y;
        if (isGlobal && (screenY < -50 || screenY > viewH + 50)) continue;

        ctx!.beginPath();
        ctx!.arc(p.x, screenY, p.r, 0, Math.PI * 2);

        const gradient = ctx!.createRadialGradient(p.x, screenY, 0, p.x, screenY, p.r * 3);
        gradient.addColorStop(0, p.color.replace('VAR', String(p.opacity)));
        gradient.addColorStop(1, p.color.replace('VAR', '0'));
        ctx!.fillStyle = gradient;
        ctx!.fill();
      }

      animId = requestAnimationFrame(draw);
    }

    resize();
    createParticles();
    draw();

    const onResize = () => {
      pageHeightRef.current = getPageHeight();
      resize();
      createParticles();
    };
    window.addEventListener('resize', onResize);

    // Periodically update page height for dynamic content
    const heightCheck = isGlobal ? setInterval(() => {
      const newH = getPageHeight();
      if (Math.abs(newH - pageHeightRef.current) > 150) {
        pageHeightRef.current = newH;
        createParticles();
      }
    }, 2000) : null;

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      if (heightCheck) clearInterval(heightCheck);
      if (isGlobal) {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [isGlobal, particleCount, opacityMul]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={isGlobal ? {
        position: 'fixed',
        inset: 0,
        zIndex: 9994,
        pointerEvents: 'none',
      } : {
        position: 'absolute',
        inset: 0,
        zIndex: 1,
      }}
    />
  );
}
