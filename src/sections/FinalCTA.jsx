import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import Embers from '../components/Embers';
import Button from '../components/Button';
import { brand } from '../data/site';

/**
 * CTA final cinematográfico:
 *  - Tipografía gigante con outline contrastando con relleno fuego
 *  - Fondo radial cálido + partículas brasas
 *  - Parallax suave en el headline al hacer scroll
 *  - Footer de contacto compacto
 */
export default function FinalCTA() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']);
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.1, 0.9]);

  return (
    <section
      ref={ref}
      className="relative py-40 px-6 sm:px-10 overflow-hidden grain"
    >
      {/* Glow gigante animado */}
      <motion.div
        style={{ scale: glowScale }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[140vw] h-[140vw] rounded-full bg-fire-radial opacity-60 pointer-events-none"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink pointer-events-none" />

      {/* Partículas brasas (densidad menor — ya hay mucho glow) */}
      <Embers density={0.0001} />

      <div className="relative max-w-6xl mx-auto text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <span className="h-px w-12 bg-fire-grad" />
          <span className="font-script text-flame-gold text-2xl leading-none">
            Reserva privada
          </span>
          <span className="h-px w-12 bg-fire-grad" />
        </motion.div>

        {/* Headline gigante */}
        <motion.h2
          style={{ y: titleY }}
          className="font-display tracking-cinema leading-[0.85] text-white text-[20vw] sm:text-[14vw] md:text-[12rem] lg:text-[15rem]"
        >
          <motion.span
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.6, 0.05, 0.05, 0.95] }}
            className="block"
          >
            Llevemos el
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{
              duration: 1,
              delay: 0.15,
              ease: [0.6, 0.05, 0.05, 0.95],
            }}
            className="block text-gradient-fire text-shadow-fire"
          >
            fuego
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{
              duration: 1,
              delay: 0.3,
              ease: [0.6, 0.05, 0.05, 0.95],
            }}
            className="block"
          >
            a tu <span className="text-outline">evento.</span>
          </motion.span>
        </motion.h2>

        {/* Subtítulo */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-10 max-w-xl mx-auto text-white/65 text-lg leading-relaxed"
        >
          Cuéntanos sobre tu celebración. Diseñamos un menú a la medida y te
          enviamos una propuesta en menos de 24 horas.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button href="#contacto">
            Cotizar mi evento <FiArrowUpRight />
          </Button>
          <a
            href={`mailto:${brand.email}`}
            className="text-white/55 hover:text-flame-orange transition text-sm tracking-wider2 uppercase"
          >
            o escríbenos directo
          </a>
        </motion.div>

        {/* Mini línea de confianza */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.85 }}
          className="mt-16 flex flex-wrap justify-center items-center gap-x-8 gap-y-3 text-[11px] uppercase tracking-wider2 text-white/35"
        >
          <span>+250 eventos servidos</span>
          <span className="w-1 h-1 rounded-full bg-flame-orange" />
          <span>Cobertura {brand.city}</span>
          <span className="w-1 h-1 rounded-full bg-flame-orange" />
          <span>Calificación 5.0★</span>
        </motion.div>
      </div>
    </section>
  );
}
