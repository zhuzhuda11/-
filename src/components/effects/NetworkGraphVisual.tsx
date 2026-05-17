import { useRef, useEffect } from 'react';

interface Node {
  x: number; y: number; vx: number; vy: number; r: number;
  hue: number; pulse: number;
}

export default function NetworkGraphVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 520, h = 390;
    let nodes: Node[] = [];
    let raf: number;

    function init() {
      const count = 28;
      nodes = [];
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          r: 2.5 + Math.random() * 3.5,
          hue: 195 + Math.random() * 40,
          pulse: Math.random() * Math.PI * 2,
        });
      }
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      w = rect.width; h = rect.height;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      init();
    }

    resize();
    window.addEventListener('resize', resize);

    function draw() {
      ctx!.clearRect(0, 0, w, h);

      // Update and draw connections
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        a.pulse += 0.02;

        // Bounce edges
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        // Draw connections
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 120;

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.35;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.strokeStyle = `hsla(${(a.hue + b.hue) / 2}, 45%, 65%, ${alpha})`;
            ctx!.lineWidth = 0.6;
            ctx!.stroke();
          }
        }
      }

      // Draw nodes
      for (const a of nodes) {
        const pulseR = a.r + Math.sin(a.pulse) * 1.2;
        ctx!.beginPath();
        ctx!.arc(a.x, a.y, pulseR, 0, Math.PI * 2);
        const grad = ctx!.createRadialGradient(a.x, a.y, 0, a.x, a.y, pulseR * 2);
        grad.addColorStop(0, `hsla(${a.hue}, 50%, 60%, 0.9)`);
        grad.addColorStop(0.5, `hsla(${a.hue}, 50%, 60%, 0.3)`);
        grad.addColorStop(1, `hsla(${a.hue}, 50%, 60%, 0)`);
        ctx!.fillStyle = grad;
        ctx!.fill();
      }

      raf = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
  );
}
