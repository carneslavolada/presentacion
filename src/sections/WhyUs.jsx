import { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  FiZap,
  FiAward,
  FiHeart,
  FiTruck,
  FiStar,
  FiUsers,
} from 'react-icons/fi';
import { differentiators } from '../data/site';

// Mapeo nombre → componente de icono. Centralizado para fácil intercambio.
const ICONS = {
  flame: FiZap,
  leaf: FiAward,
  plate: FiHeart,
  service: FiTruck,
  sparkle: FiStar,
  star: FiUsers,
};

/**
 * Tarjeta de diferencial:
 *  - Glassmorphism ligero
 *  - Glow ember en hover
 *  - Spotlight que sigue al cursor (CSS vars)
 *  - Icono con fondo gradient sutil + glow
 */
function Card({ data, index }) {
  const ref = useRef(null);
  const Icon = ICONS[data.icon] || FiStar;

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.8,
        delay: index * 0.08,
        ease: [0.6, 0.05, 0.05, 0.95],
      }}
      whileHover={{ y: -6 }}
      className="group relative p-8 sm:p-10 rounded-3xl glass overflow-hidden hover:border-flame-orange/30 transition-colors duration-500"
    >
      {/* Spotlight cursor */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500"
        style={{
          background:
            'radial-gradient(380px circle at var(--mx,50%) var(--my,50%), rgba(255,106,19,0.14), transparent 65%)',
        }}
        aria-hidden="true"
      />
      {/* Hairline gradient en el borde superior */}
      <span className="pointer-events-none absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-flame-orange/60 to-transparent opacity-50 group-hover:opacity-100 transition duration-700" />

      {/* Icono */}
      <div className="relative w-14 h-14 mb-7 rounded-2xl bg-fire-grad/15 grid place-items-center border border-flame-orange/25 shadow-ember group-hover:shadow-emberLg transition duration-500">
        <span className="absolute inset-0 rounded-2xl bg-fire-radial opacity-50" />
        <Icon className="relative text-flame-gold" size={22} />
      </div>

      <h3 className="font-display text-2xl sm:text-3xl tracking-cinema text-white leading-none mb-4">
        {data.title}
      </h3>
      <p className="text-white/55 text-sm sm:text-[15px] leading-relaxed">
        {data.body}
      </p>

      {/* Número outline al fondo */}
      <span
        aria-hidden="true"
        className="absolute -bottom-6 -right-2 font-display text-[7rem] leading-none text-outline opacity-[0.08] select-none"
      >
        {String(index + 1).padStart(2, '0')}
      </span>
    </motion.article>
  );
}

export default function WhyUs() {
  return (
    <section
      id="por-que"
      className="relative py-32 sm:py-40 px-6 sm:px-10 overflow-hidden bg-ink"
    >
      {/* Ambientación */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[60rem] h-[60rem] bg-flame-red/[0.08] blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Heading editorial split */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.6, 0.05, 0.05, 0.95] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-fire-grad" />
              <span className="font-script text-flame-gold text-xl">
                Por qué elegirnos
              </span>
            </div>
            <h2 className="font-display text-5xl sm:text-7xl md:text-[7rem] tracking-cinema leading-[0.9] text-white">
              Lo que nos hace<br />
              <span className="text-outline">imposibles</span>{' '}
              <span className="text-gradient-fire">de copiar.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-12">
            <p className="text-white/55 text-base sm:text-lg leading-relaxed">
              Seis decisiones que tomamos diferente. Cada una suma capas a una
              experiencia que tus invitados van a recordar mucho después de que
              la última brasa se apague.
            </p>
          </div>
        </motion.div>

        {/* Grid de cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {differentiators.map((d, i) => (
            <Card key={d.title} data={d} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
