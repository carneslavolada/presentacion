import { useRef } from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiArrowUpRight } from 'react-icons/fi';
import { packages } from '../data/site';

/**
 * Tarjeta premium con:
 *  - Borde conic-gradient animado (clase .border-fire)
 *  - Glassmorphism interior
 *  - Imagen con zoom suave en hover
 *  - Spotlight que sigue al cursor (mask radial)
 *  - Featured tag para el plan signature
 */
function PackageCard({ data, index }) {
  const cardRef = useRef(null);

  // Spotlight: actualiza variables CSS con la posición del mouse
  const onMove = (e) => {
    const r = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--mx', `${e.clientX - r.left}px`);
    cardRef.current.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: 1,
        delay: index * 0.15,
        ease: [0.6, 0.05, 0.05, 0.95],
      }}
      className={`group relative rounded-[2rem] overflow-hidden glass-strong border-fire ${
        data.featured ? 'lg:scale-[1.02]' : ''
      }`}
    >
      {/* Spotlight cursor */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500"
        style={{
          background:
            'radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(255,106,19,0.18), transparent 65%)',
        }}
        aria-hidden="true"
      />

      {/* Header con imagen */}
      <div className="relative h-72 sm:h-80 overflow-hidden">
        <motion.img
          src={data.img}
          alt={data.title}
          loading="lazy"
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 1.6, ease: [0.6, 0.05, 0.05, 0.95] }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />

        {/* Badges flotantes */}
        <div className="absolute top-5 left-5 right-5 flex items-start justify-between gap-2">
          <span className="text-[10px] uppercase tracking-wider2 px-3 py-1.5 rounded-full glass-strong text-white/90">
            {data.badge}
          </span>
          {data.featured && (
            <span className="text-[10px] uppercase tracking-wider2 px-3 py-1.5 rounded-full bg-fire-grad text-white shadow-ember font-medium">
              Más elegida
            </span>
          )}
        </div>

        {/* Título sobre imagen */}
        <div className="absolute bottom-6 left-6 right-6">
          <p className="font-script text-flame-gold text-xl leading-none mb-1">
            {data.subtitle}
          </p>
          <h3 className="font-display text-5xl sm:text-6xl tracking-cinema text-white leading-none">
            {data.title}
          </h3>
        </div>
      </div>

      {/* Body */}
      <div className="relative p-8 sm:p-10">
        <p className="text-white/65 leading-relaxed mb-8 max-w-md">
          {data.description}
        </p>

        <ul className="space-y-3.5 mb-10">
          {data.items.map((it, i) => (
            <motion.li
              key={it}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.06, duration: 0.5 }}
              className="flex items-start gap-3 text-white/80 text-sm"
            >
              <span className="mt-0.5 w-5 h-5 rounded-full grid place-items-center bg-flame-orange/15 text-flame-orange shrink-0">
                <FiCheck size={12} />
              </span>
              <span>{it}</span>
            </motion.li>
          ))}
        </ul>

        {/* Footer card */}
        <div className="flex items-center justify-between gap-4 pt-6 border-t border-white/10">
          <div>
            <div className="text-[10px] uppercase tracking-wider2 text-white/40">
              Inversión
            </div>
            <div className="font-display text-xl tracking-cinema text-white">
              {data.price}
            </div>
          </div>
          <a
            href="#contacto"
            className={`group/btn inline-flex items-center gap-2 px-5 py-3 rounded-full text-[11px] uppercase tracking-wider2 transition-all duration-500 ${
              data.featured
                ? 'bg-fire-grad text-white shadow-ember hover:shadow-emberLg'
                : 'border border-white/15 text-white/90 hover:border-flame-orange/60 hover:text-white'
            }`}
          >
            Cotizar
            <FiArrowUpRight className="transition-transform duration-500 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Packages() {
  return (
    <section
      id="eventos"
      className="relative py-32 px-6 sm:px-10 overflow-hidden bg-ink"
    >
      {/* Ambientación */}
      <div className="absolute inset-0 bg-fire-radial opacity-40" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-flame-red/10 blur-3xl rounded-full" />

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
                Nuestros buffets
              </span>
            </div>
            <h2 className="font-display text-5xl sm:text-7xl md:text-[7rem] tracking-cinema leading-[0.9] text-white">
              Dos experiencias.<br />
              <span className="text-gradient-fire">Cero atajos.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-12">
            <p className="text-white/55 text-base sm:text-lg leading-relaxed">
              Curadas para celebraciones íntimas o eventos donde el banquete
              debe ser el protagonista absoluto. Personalizamos cada montaje
              según invitados, espacio y momento.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {packages.map((p, i) => (
            <PackageCard key={p.title} data={p} index={i} />
          ))}
        </div>

        {/* Nota inferior */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-center mt-12 text-white/40 text-sm"
        >
          ¿Necesitas algo a la medida?{' '}
          <a
            href="#contacto"
            className="text-flame-gold underline-offset-4 hover:underline transition"
          >
            Diseñamos un menú exclusivo para tu evento.
          </a>
        </motion.p>
      </div>
    </section>
  );
}
