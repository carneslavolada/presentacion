import { useRef } from 'react';
import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';
import { testimonials } from '../data/site';

/**
 * Tarjeta de testimonio con:
 *  - Comilla decorativa gigante de fondo
 *  - Glassmorphism + spotlight cursor
 *  - Avatar circular con anillo gradient fuego
 *  - Hover glow + ligera elevación
 */
function TestimonialCard({ data, index }) {
  const ref = useRef(null);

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
        duration: 0.9,
        delay: index * 0.12,
        ease: [0.6, 0.05, 0.05, 0.95],
      }}
      whileHover={{ y: -6 }}
      className="group relative p-8 sm:p-10 rounded-3xl glass overflow-hidden hover:border-flame-orange/30 transition-colors duration-500 flex flex-col"
    >
      {/* Spotlight cursor */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500"
        style={{
          background:
            'radial-gradient(380px circle at var(--mx,50%) var(--my,50%), rgba(255,106,19,0.13), transparent 65%)',
        }}
        aria-hidden="true"
      />

      {/* Comilla decorativa */}
      <span
        aria-hidden="true"
        className="absolute -top-4 right-4 font-display text-[10rem] leading-none text-flame-orange/10 select-none"
      >
        ”
      </span>

      {/* Estrellas */}
      <div className="relative flex items-center gap-1 mb-6 text-flame-gold">
        {Array.from({ length: data.rating }).map((_, i) => (
          <FiStar key={i} fill="currentColor" size={16} />
        ))}
      </div>

      {/* Quote */}
      <blockquote className="relative text-white/85 text-base sm:text-lg leading-relaxed flex-1 font-light">
        “{data.quote}”
      </blockquote>

      {/* Autor */}
      <div className="relative mt-8 pt-6 border-t border-white/10 flex items-center gap-4">
        <div className="relative w-12 h-12 shrink-0">
          {/* Anillo gradient fuego */}
          <span className="absolute inset-0 rounded-full bg-fire-grad" />
          <img
            src={data.avatar}
            alt={data.name}
            loading="lazy"
            className="absolute inset-0.5 rounded-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <div className="font-display text-lg tracking-cinema text-white leading-tight truncate">
            {data.name}
          </div>
          <div className="text-xs text-white/45 tracking-wider2 uppercase mt-0.5">
            {data.role}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonios"
      className="relative py-32 sm:py-40 px-6 sm:px-10 overflow-hidden bg-ink-900"
    >
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[60rem] h-[60rem] bg-flame-red/[0.05] blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Heading split */}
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
                Lo que dicen
              </span>
            </div>
            <h2 className="font-display text-5xl sm:text-7xl md:text-[7rem] tracking-cinema leading-[0.9] text-white">
              Reseñas con<br />
              <span className="text-gradient-fire">sabor a humo.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-12">
            <p className="text-white/55 text-base sm:text-lg leading-relaxed">
              Historias reales de quienes confiaron su evento a Carnes La Volada.
              Cada testimonio es una invitación a vivir lo mismo.
            </p>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} data={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
