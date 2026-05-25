import { useEffect } from 'react';

/**
 * Aplica un parallax sutil basado en la posición del mouse a elementos
 * marcados con [data-parallax] dentro del contenedor recibido.
 *
 * Cada elemento puede declarar su intensidad con `data-parallax="0.4"`
 * (multiplicador, default 0.3). Usa requestAnimationFrame para evitar
 * actualizaciones excesivas y suaviza con interpolación lineal (lerp).
 */
export default function useMouseParallax(containerRef) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Desactivamos en táctiles para ahorrar batería
    if (window.matchMedia('(hover: none)').matches) return;

    const items = Array.from(container.querySelectorAll('[data-parallax]')).map(
      (el) => ({
        el,
        strength: parseFloat(el.dataset.parallax) || 0.3,
        x: 0,
        y: 0,
        tx: 0,
        ty: 0,
      }),
    );

    let mx = 0;
    let my = 0;
    let raf;

    const onMove = (e) => {
      const r = container.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width - 0.5;
      my = (e.clientY - r.top) / r.height - 0.5;
    };

    const loop = () => {
      for (const it of items) {
        it.tx = mx * 40 * it.strength;
        it.ty = my * 40 * it.strength;
        it.x += (it.tx - it.x) * 0.08;
        it.y += (it.ty - it.y) * 0.08;
        it.el.style.transform = `translate3d(${it.x.toFixed(2)}px, ${it.y.toFixed(2)}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };

    container.addEventListener('mousemove', onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      container.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [containerRef]);
}
