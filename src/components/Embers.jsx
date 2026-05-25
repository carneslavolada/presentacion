import { useEffect, useRef } from 'react';

/**
 * Partículas ascendentes tipo brasas/chispas.
 * Implementado con canvas 2D para máxima eficiencia (vs DOM nodes).
 * - Cantidad adaptada al viewport para móvil.
 * - Respeta prefers-reduced-motion.
 */
export default function Embers({ density = 0.00018, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let rafId;

    const palette = [
      'rgba(255,176,46,', // dorado
      'rgba(255,106,19,', // naranja
      'rgba(224,33,11,',  // rojo
      'rgba(255,235,180,', // crema brillante
    ];

    function resize() {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = reduced ? 0 : Math.floor(w * h * density);
      particles = Array.from({ length: count }, () => spawn(true));
    }

    function spawn(initial = false) {
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : h + Math.random() * 40,
        r: 0.6 + Math.random() * 1.8,
        vy: -0.25 - Math.random() * 0.7,
        vx: (Math.random() - 0.5) * 0.3,
        life: 0,
        ttl: 240 + Math.random() * 360,
        color: palette[(Math.random() * palette.length) | 0],
        flicker: Math.random() * Math.PI * 2,
      };
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (const p of particles) {
        p.life++;
        p.x += p.vx + Math.sin((p.life + p.flicker) * 0.04) * 0.25;
        p.y += p.vy;
        const alpha =
          Math.max(0, 1 - p.life / p.ttl) *
          (0.55 + 0.45 * Math.sin(p.life * 0.12 + p.flicker));
        ctx.beginPath();
        ctx.fillStyle = p.color + alpha.toFixed(3) + ')';
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        if (p.life > p.ttl || p.y < -20) {
          Object.assign(p, spawn());
        }
      }
      rafId = requestAnimationFrame(tick);
    }

    resize();
    if (!reduced) rafId = requestAnimationFrame(tick);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [density]);

  return <canvas ref={ref} className={`ember-canvas ${className}`} aria-hidden="true" />;
}
