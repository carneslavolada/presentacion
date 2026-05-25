import { useEffect, useRef, useState } from 'react';

/**
 * Cuenta progresiva con easing cuando el elemento entra en viewport.
 * Devuelve { ref, value } — ref se pone en el contenedor para detectar
 * intersección. Una sola ejecución (no se reinicia al salir).
 */
export default function useCountUp(target, { duration = 1800, decimals = 0 } = {}) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setValue(target);
      return;
    }

    const start = (ts) => {
      let begin = ts;
      const easeOut = (t) => 1 - Math.pow(1 - t, 3);
      const tick = (now) => {
        const p = Math.min(1, (now - begin) / duration);
        const v = target * easeOut(p);
        setValue(decimals ? parseFloat(v.toFixed(decimals)) : Math.floor(v));
        if (p < 1) requestAnimationFrame(tick);
        else setValue(target);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          requestAnimationFrame(start);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target, duration, decimals]);

  return { ref, value };
}
