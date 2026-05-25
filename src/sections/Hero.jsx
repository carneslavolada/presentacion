import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowRight, FiPlay, FiStar } from 'react-icons/fi';
import Button from '../components/Button';
import useMouseParallax from '../hooks/useMouseParallax';
import {
  brand,
  heroImage,
  heroAccent,
  heroBadges,
  stats,
} from '../data/site';

// Variants para el reveal palabra-por-palabra (Framer Motion).
//  - stagger 0.11s para que cada palabra "respire"
//  - skewY 6° → 0° + yPercent 110 → 0
//  - ease cinematográfico, duración 1.3s
const titleContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.4 } },
};
const titleWord = {
  hidden: { yPercent: 110, opacity: 0, skewY: 6 },
  show: {
    yPercent: 0,
    opacity: 1,
    skewY: 0,
    transition: { duration: 1.3, ease: [0.16, 1, 0.3, 1] }, // ≈ expo.out
  },
};

/**
 * Hero cinematográfico premium.
 *
 * Composición en capas:
 *  0) Imagen base con parallax de scroll (translateY) + scale-in inicial
 *  1) Gradiente fuego radial pulsante
 *  2) Glow inferior masivo
 *  3) Imagen flotante de acento (parallax con mouse)
 *  4) Partículas brasas (canvas)
 *  5) Contenido editorial: eyebrow + badges + headline + CTAs + meta
 */
export default function Hero() {
  const sectionRef = useRef(null);
  const heroImgRef = useRef(null);

  // Parallax con mouse en capas decorativas
  useMouseParallax(sectionRef);

  // Parallax basado en scroll para el hero (framer-motion).
  // Todos los transforms derivados de un único scrollYProgress — un solo
  // observer y cálculos compartidos.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  // Parallax adicional del titular — se mueve más rápido que el contenido
  // global para crear sensación de profundidad entre capas.
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '-22%']);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      aria-labelledby="hero-title"
      className="relative min-h-[100svh] w-full overflow-hidden grain vignette flex items-center"
    >
      {/* ============ CAPA 0 — Imagen base con breathing ============ */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0"
      >
        {/* Wrapper con breath infinite — ilusión de cámara viva (18s, ease in/out) */}
        <div className="absolute inset-0 animate-breath origin-center will-change-transform">
          <motion.img
            ref={heroImgRef}
            src={heroImage}
            alt=""
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.55 }}
            transition={{ duration: 2.4, ease: [0.6, 0.05, 0.05, 0.95] }}
            className="w-full h-full object-cover"
          />
        </div>
        {/* Capas de oscurecimiento direccional — refuerzan composición editorial */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/70 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/40 to-transparent" />
      </motion.div>

      {/* ============ CAPA 1 — Glow radial ============ */}
      <div
        className="absolute inset-0 z-0 bg-fire-radial opacity-90 animate-pulse-slow"
        aria-hidden="true"
      />

      {/* ============ CAPA 2 — Glow inferior gigante ============ */}
      <div
        data-parallax="0.15"
        className="absolute -bottom-1/2 left-1/2 -translate-x-1/2 w-[140vw] h-[140vw] rounded-full bg-fire-grad opacity-[0.10] blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* ============ CAPA 3 — Imagen de acento flotante (parallax mouse) ============ */}
      <div
        data-parallax="0.6"
        className="hidden lg:block absolute right-[6%] top-[14%] z-[2] w-[28vw] max-w-[420px] aspect-[4/5] pointer-events-none"
      >
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, delay: 1.1, ease: [0.6, 0.05, 0.05, 0.95] }}
          className="relative w-full h-full rounded-[2rem] overflow-hidden border-fire glow-ring"
        >
          <img
            src={heroAccent}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
          {/* Tag flotante sobre la imagen */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider2 px-2.5 py-1 rounded-full glass-strong text-white/90">
              Signature
            </span>
            <span className="flex items-center gap-1 text-flame-gold text-xs">
              <FiStar fill="currentColor" /> 5.0
            </span>
          </div>
        </motion.div>
      </div>

      {/* Las partículas brasas viven en App.jsx como capa global fixed
          — flotan por todo el sitio en lugar de confinarse al hero. */}

      {/* ============ CAPA 4 — Haze cinematográfico inferior ============
          Bloom cálido screen-blend en la base. Da sensación de "humo
          iluminado" y conecta la sección con la siguiente sin corte. */}
      <div className="haze-bottom z-[3]" aria-hidden="true" />

      {/* ============ CAPA 5 — Contenido ============ */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 pt-32 pb-24"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex items-center gap-3 mb-7"
        >
          <span className="h-px w-12 bg-flame-orange" />
          <span className="font-script text-flame-gold text-2xl leading-none">
            {brand.tagline}
          </span>
        </motion.div>

        {/* Headline — la única <h1> del documento (SEO).
            Tamaño fluido vía clamp() para escalado continuo sin saltos.
            Reveal palabra-por-palabra con Framer Motion variants
            (sin GSAP). Parallax adicional vía useTransform → titleY. */}
        <motion.h1
          id="hero-title"
          variants={titleContainer}
          initial="hidden"
          animate="show"
          style={{
            fontSize: 'clamp(3.75rem, 13vw, 13.5rem)',
            lineHeight: '0.86',
            y: titleY,
          }}
          className="font-display tracking-cinema text-white"
        >
          <span className="block overflow-hidden pb-[0.05em]">
            <motion.span variants={titleWord} className="inline-block">
              Sabor
            </motion.span>{' '}
            <motion.span
              variants={titleWord}
              className="inline-block text-gradient-fire text-shadow-fire"
            >
              forjado
            </motion.span>
          </span>
          <span className="block overflow-hidden -mt-1 sm:-mt-3 pb-[0.05em]">
            <motion.span
              variants={titleWord}
              className="inline-block text-outline"
            >
              al
            </motion.span>{' '}
            <motion.span variants={titleWord} className="inline-block">
              fuego.
            </motion.span>
          </span>
        </motion.h1>

        {/* Badges row */}
        <motion.ul
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08, delayChildren: 1.4 } },
          }}
          className="mt-10 flex flex-wrap items-center gap-2.5 max-w-2xl"
        >
          {heroBadges.map((b) => (
            <motion.li
              key={b}
              variants={{
                hidden: { opacity: 0, y: 12 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="text-[11px] uppercase tracking-wider2 px-3 py-1.5 rounded-full glass text-white/80"
            >
              {b}
            </motion.li>
          ))}
        </motion.ul>

        {/* Subtítulo */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.55 }}
          className="mt-7 max-w-xl text-white/65 text-base sm:text-lg leading-relaxed"
        >
          {brand.claim}
          <br className="hidden sm:block" />
          Diseñamos un banquete que se vuelve el recuerdo central de tu
          celebración.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.75 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <Button href="#contacto">
            Cotizar mi evento
            <FiArrowRight />
          </Button>
          <Button href="#experiencia" variant="ghost">
            <FiPlay /> Ver la experiencia
          </Button>
        </motion.div>

        {/* Stats inferiores */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 2.05 }}
          className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl"
        >
          {stats.map((s) => (
            <div key={s.label} className="border-l border-white/10 pl-4">
              <div className="font-display text-3xl text-white tracking-wider">
                {s.value}
              </div>
              <div className="text-[11px] uppercase tracking-wider2 text-white/45">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.3, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-white/40"
      >
        <span className="text-[10px] uppercase tracking-wider2">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="block w-px h-12 bg-gradient-to-b from-white/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
