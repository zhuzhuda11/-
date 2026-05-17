import { useRef, useEffect } from 'react';

interface Atom {
  x: number; y: number; baseX: number; baseY: number;
  r: number; hue: number; phase: number;
}

export default function MoleculeVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 520, h = 390;
    let atoms: Atom[] = [];
    let bonds: [number, number][] = [];
    let raf: number;
    let time = 0;

    function init() {
      const cx = w / 2, cy = h / 2;
      // Build a hexagonal molecular structure
      const hexR = 72;
      atoms = [];

      // Center atom
      atoms.push({ x: cx, y: cy, baseX: cx, baseY: cy, r: 6, hue: 195, phase: 0 });

      // Inner hex ring
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        const px = cx + Math.cos(angle) * hexR;
        const py = cy + Math.sin(angle) * hexR;
        atoms.push({ x: px, y: py, baseX: px, baseY: py, r: 4.5, hue: 160, phase: i * 0.6 });
      }

      // Outer atoms
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        const px = cx + Math.cos(angle) * hexR * 1.7;
        const py = cy + Math.sin(angle) * hexR * 1.7;
        atoms.push({ x: px, y: py, baseX: px, baseY: py, r: 3.5, hue: 35, phase: i * 0.4 + 1 });
      }

      // Extra outer atoms
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i + Math.PI / 6;
        const px = cx + Math.cos(angle) * hexR * 1.35;
        const py = cy + Math.sin(angle) * hexR * 1.35;
        atoms.push({ x: px, y: py, baseX: px, baseY: py, r: 3.5, hue: 25, phase: i * 0.5 + 2 });
      }

      // Build bonds
      bonds = [];
      // Center to inner hex
      for (let i = 1; i <= 6; i++) bonds.push([0, i]);
      // Inner hex ring
      for (let i = 1; i <= 6; i++) bonds.push([i, i === 6 ? 1 : i + 1]);
      // Inner to outer
      for (let i = 1; i <= 6; i++) bonds.push([i, i + 6]);
      // Inner to extra outer
      for (let i = 7; i <= 12; i++) bonds.push([i - 6, i + 6]);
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
      time += 0.008;

      // Update atoms with subtle float
      for (const a of atoms) {
        a.x = a.baseX + Math.sin(time * 1.3 + a.phase) * 5;
        a.y = a.baseY + Math.cos(time * 1.1 + a.phase) * 5;
      }

      // Draw bonds
      for (const [i, j] of bonds) {
        const a = atoms[i], b = atoms[j];
        ctx!.beginPath();
        ctx!.moveTo(a.x, a.y);
        ctx!.lineTo(b.x, b.y);
        ctx!.strokeStyle = 'rgba(148,163,184,0.4)';
        ctx!.lineWidth = 1.2;
        ctx!.stroke();
      }

      // Draw atoms
      for (const a of atoms) {
        const floatR = a.r + Math.sin(time * 2 + a.phase) * 0.6;
        ctx!.beginPath();
        ctx!.arc(a.x, a.y, floatR, 0, Math.PI * 2);
        const grad = ctx!.createRadialGradient(a.x, a.y, 0, a.x, a.y, floatR * 2.5);
        grad.addColorStop(0, `hsla(${a.hue}, 55%, 58%, 0.95)`);
        grad.addColorStop(0.4, `hsla(${a.hue}, 55%, 58%, 0.35)`);
        grad.addColorStop(1, `hsla(${a.hue}, 55%, 58%, 0)`);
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
