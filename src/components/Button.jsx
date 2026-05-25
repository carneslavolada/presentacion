import { motion } from 'framer-motion';

/**
 * Botón premium con dos variantes: primario (fuego) y ghost (vidrio).
 * Incluye hover con glow animado.
 */
export default function Button({
  children,
  variant = 'primary',
  href,
  className = '',
  ...rest
}) {
  const base =
    'group relative inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-full font-medium tracking-wider2 text-sm uppercase overflow-hidden transition-all duration-500 ease-cinematic';
  const variants = {
    primary:
      'text-white bg-fire-grad shadow-emberLg hover:shadow-[0_0_60px_-5px_rgba(255,106,19,0.85)]',
    ghost:
      'text-white/90 border border-white/15 backdrop-blur-md bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/30',
  };

  const Comp = href ? motion.a : motion.button;
  const props = href ? { href } : {};

  return (
    <Comp
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
      {...rest}
    >
      {/* Sheen animado al hover */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-cinematic group-hover:translate-x-full" />
      <span className="relative z-10">{children}</span>
    </Comp>
  );
}
