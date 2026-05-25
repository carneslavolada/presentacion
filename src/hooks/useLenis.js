import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Smooth scroll global con Lenis + sincronización con GSAP ScrollTrigger.
 *
 * Accesibilidad — `prefers-reduced-motion`:
 *  Si el usuario solicitó animaciones reducidas:
 *    - No se inicializa Lenis (evita aceleración/inercia visual).
 *    - El click en anclas hace un scroll instantáneo nativo
 *      (`scrollIntoView`) para mantener navegación funcional.
 *    - ScrollTrigger sigue activo pero leerá el scroll nativo del browser.
 *
 *  Esto es importante para usuarios con trastornos vestibulares: el smooth
 *  scroll de inercia puede ser desagradable o incluso provocar mareo.
 */
export default function useLenis() {
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Handler de anclas — funciona en ambos modos
    const handleAnchor = (e) => {
      const target = e.target.closest('a[href^="#"]');
      if (!target) return;
      const id = target.getAttribute('href');
      if (id.length <= 1) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();

      if (reduced || !lenis) {
        // Fallback nativo: salto instantáneo o "smooth" del navegador
        // si el usuario tiene preferencia distinta a reduce.
        el.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth',
          block: 'start',
        });
        // Ajuste para el navbar fijo (–60px)
        if (!reduced) {
          window.scrollBy({ top: -60, behavior: 'smooth' });
        }
      } else {
        lenis.scrollTo(el, { offset: -60 });
      }
    };

    let lenis = null;

    if (!reduced) {
      lenis = new Lenis({
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        smoothTouch: false,
      });

      // Sincroniza ScrollTrigger con cada frame de Lenis
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    document.addEventListener('click', handleAnchor);

    return () => {
      document.removeEventListener('click', handleAnchor);
      if (lenis) {
        gsap.ticker.remove(lenis.raf);
        lenis.destroy();
      }
    };
  }, []);
}
