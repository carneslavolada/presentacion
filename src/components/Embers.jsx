import { useEffect, useRef } from 'react';

/**
 * Partículas ascendentes tipo brasas/chispas.
 *
 * Modo global por defecto (`global={true}`): canvas en `position: fixed`
 * cubriendo el viewport completo. Las brasas flotan por toda la página
 * sin importar qué sección esté visible — atmósfera continua.
 *
 * Modo seccional (`global={false}`): canvas absolute dentro de su padre,
 * para usos puntuales donde quieras particles confinadas.
 *
 * Implementación:
 *  - Canvas 2D con composición "lighter" (additive) → brillo cálido.
 *  - Cantidad de partículas adaptada al área del canvas × `density`.
 *  - ResizeObserver para detectar cambios de tamaño post-mount sin
 *    depender únicamente de window.resize.
 *  - Respeta `prefers-reduced-motion`.
 */
export default function Embers({
  density = 0.00006,
  className = '',
  global = true,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let rafId;

    const palette = [
      'rgba(255,176,46,', // dorado
      'rgba(255,106,19,', // naranja
      'rgba(224,33,11,',  // rojo
      'rgba(255,235,180,', // crema brillante
    ];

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

    function resize() {
      // En modo global usamos viewport directamente para evitar errores
      // de medición si el canvas todavía no terminó de laidearse.
      const rect = canvas.getBoundingClientRect();
      const newW = global ? window.innerWidth : rect.width;
      const newH = global ? window.innerHeight : rect.height;
      if (newW === 0 || newH === 0) return;

      w = newW;
      h = newH;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = reduced ? 0 : Math.floor(w * h * density);
      // Ajusta el array sin descartar partículas existentes (suave)
      if (targetCount > particles.length) {
        for (let i = particles.length; i < targetCount; i++) {
          particles.push(spawn(true));
        }
      } else if (targetCount < particles.length) {
        particles.length = targetCount;
      }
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

    // ResizeObserver detecta cambios de layout post-mount (carga de
    // imágenes, fuentes, viewport units que se recalculan, etc.).
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [density, global]);

  // Posicionamiento via clase utilitaria de Tailwind — más explícito que
  // el class CSS .ember-canvas que dependía de un contexto absolute.
  const baseClass = global
    ? 'pointer-events-none fixed inset-0 z-[35] w-full h-full'
    : 'pointer-events-none absolute inset-0 z-[1] w-full h-full';

  return (
    <canvas
      ref={ref}
      className={`${baseClass} ${className}`}
      aria-hidden="true"
    />
  );
}
