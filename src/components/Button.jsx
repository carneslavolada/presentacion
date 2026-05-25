import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Botón premium con dos variantes (primary fuego / ghost vidrio) y
 * efecto "magnético" — el botón se desplaza ligeramente hacia el cursor
 * cuando este pasa por encima, usando springs de framer-motion para
 * un retorno suave al centro.
 *
 *  - Magnetismo de ±0.18 (≈ 6px máximo) — premium, no exagerado.
 *  - Springs (stiffness 180 / damping 18) — responde sin sentir gomoso.
 *  - Se desactiva en táctil (no hay onMouseMove sostenido).
 *  - Sheen animado al hover.
 */
export default function Button({
  children,
  variant = 'primary',
  href,
  className = '',
  ...rest
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 180, damping: 18, mass: 0.4 });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    x.set((e.clientX - cx) * 0.18);
    y.set((e.clientY - cy) * 0.18);
  };
  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    'group relative inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-full font-medium tracking-wider2 text-sm uppercase overflow-hidden transition-shadow duration-700 ease-cinematic';
  const variants = {
    primary:
      'text-white bg-fire-grad shadow-emberLg hover:shadow-[0_0_70px_-5px_rgba(255,106,19,0.85)]',
    ghost:
      'text-white/90 border border-white/15 backdrop-blur-md bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/30',
  };

  const Comp = href ? motion.a : motion.button;
  const props = href ? { href } : {};

  return (
    <Comp
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
      {...rest}
    >
      {/* Sheen — barrido brillante en hover */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-[900ms] ease-cinematic group-hover:translate-x-full" />
      {/* Glow inferior interno (sólo primary) — bloom volumétrico cálido */}
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{
            background:
              'radial-gradient(50% 80% at 50% 100%, rgba(255,255,255,0.35), transparent 60%)',
          }}
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-3">
        {children}
      </span>
    </Comp>
  );
}
