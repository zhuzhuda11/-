import { useRef, useEffect } from 'react';

export default function RadarVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 520, h = 390;
    let raf: number;
    let time = 0;

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      w = rect.width; h = rect.height;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener('resize', resize);

    // Radar data points (fixed angles, varying radii that pulse)
    const points = [
      { angle: -Math.PI / 2, r: 0.75, hue: 15 },
      { angle: -Math.PI / 6, r: 0.60, hue: 25 },
      { angle: Math.PI / 6, r: 0.90, hue: 35 },
      { angle: Math.PI / 2, r: 0.55, hue: 20 },
      { angle: 5 * Math.PI / 6, r: 0.80, hue: 30 },
      { angle: 7 * Math.PI / 6, r: 0.65, hue: 22 },
    ];

    function draw() {
      ctx!.clearRect(0, 0, w, h);
      time += 0.01;

      const cx = w / 2, cy = h / 2;
      const maxR = Math.min(w, h) * 0.38;

      // Concentric circles
      for (let i = 1; i <= 5; i++) {
        const r = (maxR / 5) * i;
        ctx!.beginPath();
        ctx!.arc(cx, cy, r, 0, Math.PI * 2);
        ctx!.strokeStyle = `rgba(163,115,86,${0.08 + i * 0.03})`;
        ctx!.lineWidth = i === 5 ? 1 : 0.5;
        ctx!.stroke();
      }

      // Radial axis lines
      for (const p of points) {
        ctx!.beginPath();
        ctx!.moveTo(cx, cy);
        ctx!.lineTo(cx + Math.cos(p.angle) * maxR, cy + Math.sin(p.angle) * maxR);
        ctx!.strokeStyle = 'rgba(163,115,86,0.12)';
        ctx!.lineWidth = 0.5;
        ctx!.stroke();
      }

      // Data polygon
      ctx!.beginPath();
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const pulse = 1 + Math.sin(time * 1.5 + i) * 0.08;
        const r = p.r * maxR * pulse;
        const x = cx + Math.cos(p.angle) * r;
        const y = cy + Math.sin(p.angle) * r;
        if (i === 0) ctx!.moveTo(x, y);
        else ctx!.lineTo(x, y);
      }
      ctx!.closePath();
      ctx!.fillStyle = 'rgba(163,115,86,0.1)';
      ctx!.fill();
      ctx!.strokeStyle = 'rgba(163,115,86,0.35)';
      ctx!.lineWidth = 1.5;
      ctx!.stroke();

      // Data points
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const pulse = 1 + Math.sin(time * 1.5 + i) * 0.08;
        const r = p.r * maxR * pulse;
        const x = cx + Math.cos(p.angle) * r;
        const y = cy + Math.sin(p.angle) * r;

        ctx!.beginPath();
        ctx!.arc(x, y, 4, 0, Math.PI * 2);
        const grad = ctx!.createRadialGradient(x, y, 0, x, y, 10);
        grad.addColorStop(0, `hsla(${p.hue}, 50%, 48%, 0.9)`);
        grad.addColorStop(0.5, `hsla(${p.hue}, 50%, 48%, 0.3)`);
        grad.addColorStop(1, `hsla(${p.hue}, 50%, 48%, 0)`);
        ctx!.fillStyle = grad;
        ctx!.fill();
      }

      // Scanning line
      const scanAngle = time * 0.6 % (Math.PI * 2);
      const scanGrad = ctx!.createConicGradient(scanAngle, cx, cy);
      scanGrad.addColorStop(0, 'rgba(163,115,86,0.25)');
      scanGrad.addColorStop(0.03, 'rgba(163,115,86,0.08)');
      scanGrad.addColorStop(0.06, 'rgba(163,115,86,0)');
      scanGrad.addColorStop(1, 'rgba(163,115,86,0)');

      ctx!.beginPath();
      ctx!.arc(cx, cy, maxR, 0, Math.PI * 2);
      ctx!.fillStyle = scanGrad;
      ctx!.fill();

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
