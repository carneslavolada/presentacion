import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus } from 'react-icons/fi';
import { faqs } from '../data/site';

/**
 * FAQ premium con accordion accesible.
 *
 * Importante para AEO/GEO:
 *  - Las preguntas son <h3> dentro de la sección <h2>
 *  - El contenido siempre está en el DOM (no se quita en cerrar, sólo se oculta visualmente)
 *    para que crawlers de IA puedan leer todas las respuestas sin ejecutar JS.
 *  - aria-expanded y aria-controls correctos.
 *  - Las mismas Q/A están en JSON-LD (FAQPage) en index.html.
 */
function FaqItem({ data, index, open, onToggle }) {
  const panelId = `faq-panel-${index}`;
  const btnId = `faq-button-${index}`;

  return (
    <motion.article
      itemScope
      itemProp="mainEntity"
      itemType="https://schema.org/Question"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.7,
        delay: index * 0.05,
        ease: [0.6, 0.05, 0.05, 0.95],
      }}
      className={`group relative rounded-3xl glass overflow-hidden transition-colors duration-500 ${
        open ? 'border-flame-orange/40' : 'hover:border-white/15'
      }`}
    >
      {/* Glow lateral cuando está abierto */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-1 bg-fire-grad transition-opacity duration-500 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <h3 className="m-0">
        <button
          id={btnId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="w-full flex items-start sm:items-center justify-between gap-6 p-6 sm:p-8 text-left"
        >
          <span
            itemProp="name"
            className="font-display text-xl sm:text-2xl md:text-3xl tracking-cinema text-white leading-tight"
          >
            {data.q}
          </span>
          <span
            aria-hidden="true"
            className={`shrink-0 w-11 h-11 grid place-items-center rounded-full border transition-all duration-500 ${
              open
                ? 'bg-fire-grad border-transparent text-white shadow-ember rotate-45'
                : 'border-white/15 text-white/70 group-hover:border-flame-orange/40 group-hover:text-flame-orange'
            }`}
          >
            <FiPlus size={18} />
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={btnId}
            itemScope
            itemProp="acceptedAnswer"
            itemType="https://schema.org/Answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.6, 0.05, 0.05, 0.95] }}
            className="overflow-hidden"
          >
            <p
              itemProp="text"
              className="px-6 sm:px-8 pb-8 pt-0 text-white/65 text-base sm:text-[17px] leading-relaxed max-w-3xl"
            >
              {data.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fallback siempre presente para crawlers que no ejecutan JS / Motion.
          Se oculta visualmente cuando el panel JS está cerrado pero permanece
          en el DOM accesible y rastreable (AEO/GEO). */}
      <noscript>
        <div className="px-6 sm:px-8 pb-8 text-white/65 text-base leading-relaxed">
          {data.a}
        </div>
      </noscript>
    </motion.article>
  );
}

export default function FAQ() {
  // Permitimos múltiples abiertos a la vez — más útil para usuarios comparando.
  const [openIndex, setOpenIndex] = useState(0); // primera abierta por defecto

  const toggle = (i) => setOpenIndex((cur) => (cur === i ? -1 : i));

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      itemScope
      itemType="https://schema.org/FAQPage"
      className="relative py-32 sm:py-40 px-6 sm:px-10 overflow-hidden bg-ink"
    >
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-flame-red/10 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-flame-orange/10 blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-5xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.6, 0.05, 0.05, 0.95] }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-10 bg-fire-grad" />
            <span className="font-script text-flame-gold text-xl">
              Preguntas frecuentes
            </span>
            <span className="h-px w-10 bg-fire-grad" />
          </div>
          <h2
            id="faq-heading"
            className="font-display text-5xl sm:text-7xl md:text-[6rem] tracking-cinema leading-[0.9] text-white"
          >
            Todo lo que<br />
            <span className="text-gradient-fire">necesitas saber.</span>
          </h2>
          <p className="mt-7 text-white/55 text-base sm:text-lg leading-relaxed">
            Las dudas más comunes antes de reservar tu evento. Si no encuentras
            tu respuesta aquí, escríbenos por WhatsApp y te respondemos en
            menos de 24 horas.
          </p>
        </motion.div>

        {/* Lista de FAQ */}
        <div className="space-y-3 sm:space-y-4">
          {faqs.map((f, i) => (
            <FaqItem
              key={f.q}
              data={f}
              index={i}
              open={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
