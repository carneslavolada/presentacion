import { useEffect, useRef } from 'react';

/**
 * IntersectionObserver ligero para revelar elementos en scroll.
 * Añade la clase `is-visible` cuando el elemento entra en viewport.
 * Más eficiente que registrar animaciones individuales en Framer Motion
 * para listas grandes.
 */
export default function useReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          io.unobserve(el);
        }
      },
      { threshold: 0.15, ...options },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return ref;
}
