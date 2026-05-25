import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Smooth scroll global con Lenis.
 *
 * Framer Motion (useScroll / useTransform) lee `window.scrollY` que Lenis
 * actualiza al hacer su smooth-scroll — no se requiere integración manual.
 * Por eso este hook ya no necesita GSAP ScrollTrigger: la sincronización
 * sucede de forma natural a través del DOM scroll position.
 *
 * Accesibilidad — `prefers-reduced-motion`:
 *  Si el usuario solicitó animaciones reducidas no se inicializa Lenis,
 *  evitando inercia visual que puede provocar mareo. El click en anclas
 *  hace `scrollIntoView` nativo manteniendo la navegación funcional.
 */
export default function useLenis() {
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lenis = null;
    let raf;

    if (!reduced) {
      lenis = new Lenis({
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        smoothTouch: false,
      });

      const animate = (time) => {
        lenis.raf(time);
        raf = requestAnimationFrame(animate);
      };
      raf = requestAnimationFrame(animate);
    }

    // Handler de anclas — funciona en ambos modos
    const handleAnchor = (e) => {
      const target = e.target.closest('a[href^="#"]');
      if (!target) return;
      const id = target.getAttribute('href');
      if (id.length <= 1) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();

      if (lenis) {
        lenis.scrollTo(el, { offset: -60 });
      } else {
        // Fallback nativo — instantáneo si reduced-motion, suave si no
        el.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth',
          block: 'start',
        });
        if (!reduced) window.scrollBy({ top: -60, behavior: 'smooth' });
      }
    };

    document.addEventListener('click', handleAnchor);

    return () => {
      document.removeEventListener('click', handleAnchor);
      if (raf) cancelAnimationFrame(raf);
      if (lenis) lenis.destroy();
    };
  }, []);
}
