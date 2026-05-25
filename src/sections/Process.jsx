import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { processSteps } from '../data/site';

/**
 * Timeline vertical con:
 *  - Línea central que se "rellena" con el scroll
 *  - Nodos circulares con glow ember
 *  - Tarjetas alternadas izquierda/derecha (desktop)
 *  - Mobile: todo a la derecha del nodo, línea pegada a la izquierda
 */
function StepNode({ index }) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: '-150px' }}
      transition={{
        duration: 0.6,
        delay: 0.1,
        type: 'spring',
        stiffness: 200,
        damping: 18,
      }}
      className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full grid place-items-center bg-ink-900 border border-flame-orange/40 shadow-ember"
    >
      <span className="absolute inset-0 rounded-full bg-fire-radial opacity-60 animate-pulse" />
      <span className="relative font-display text-flame-gold text-lg sm:text-xl tracking-cinema">
        {String(index + 1).padStart(2, '0')}
      </span>
    </motion.div>
  );
}

function StepCard({ data, alignRight = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: alignRight ? -40 : 40, y: 20 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{
        duration: 0.9,
        delay: 0.15,
        ease: [0.6, 0.05, 0.05, 0.95],
      }}
      className={`relative p-6 sm:p-8 rounded-3xl glass max-w-md ${
        alignRight ? 'lg:ml-auto lg:text-right' : ''
      }`}
    >
      <div
        className={`flex items-center gap-3 mb-3 text-flame-gold ${
          alignRight ? 'lg:justify-end' : ''
        }`}
      >
        <span className="font-script text-base">Paso {data.n}</span>
        <span className="h-px w-8 bg-flame-orange/60" />
      </div>
      <h3 className="font-display text-3xl sm:text-4xl tracking-cinema text-white leading-tight mb-3">
        {data.title}
      </h3>
      <p className="text-white/55 text-sm sm:text-[15px] leading-relaxed">
        {data.body}
      </p>
    </motion.div>
  );
}

export default function Process() {
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 70%', 'end 50%'],
  });
  const fillScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="proceso"
      className="relative py-32 sm:py-40 px-6 sm:px-10 overflow-hidden bg-ink-900"
    >
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-flame-orange/10 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 -left-32 w-96 h-96 bg-flame-red/10 blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.6, 0.05, 0.05, 0.95] }}
          className="text-center mb-24 max-w-3xl mx-auto"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-10 bg-fire-grad" />
            <span className="font-script text-flame-gold text-xl">
              Cómo funciona
            </span>
            <span className="h-px w-10 bg-fire-grad" />
          </div>
          <h2 className="font-display text-5xl sm:text-7xl md:text-[6.5rem] tracking-cinema leading-[0.9] text-white">
            Del primer mensaje<br />
            <span className="text-gradient-fire">al último plato.</span>
          </h2>
          <p className="mt-7 text-white/55 text-base sm:text-lg leading-relaxed">
            Cinco pasos cuidadosamente coreografiados para que todo fluya sin
            que tengas que preocuparte por nada.
          </p>
        </motion.div>

        {/* Track */}
        <div ref={trackRef} className="relative">
          {/* Línea base: pegada a la izquierda en mobile, centrada en desktop */}
          <div className="absolute left-6 sm:left-7 lg:left-1/2 lg:-translate-x-1/2 top-0 bottom-0 w-px bg-white/10" />
          {/* Línea de progreso */}
          <motion.div
            style={{ scaleY: fillScale }}
            className="absolute left-6 sm:left-7 lg:left-1/2 lg:-translate-x-1/2 top-0 bottom-0 w-px origin-top bg-gradient-to-b from-flame-gold via-flame-orange to-flame-red shadow-[0_0_12px_rgba(255,106,19,0.7)]"
          />

          <ol className="space-y-14 sm:space-y-20">
            {processSteps.map((step, i) => {
              const cardOnRight = i % 2 === 0; // alterna lado
              return (
                <li key={step.n} className="relative">
                  {/* Mobile: layout simple [nodo | tarjeta] */}
                  <div className="grid grid-cols-[3rem_1fr] sm:grid-cols-[3.5rem_1fr] gap-5 items-start lg:hidden">
                    <div className="flex justify-center">
                      <StepNode index={i} />
                    </div>
                    <StepCard data={step} />
                  </div>

                  {/* Desktop: 3 columnas con nodo en el centro */}
                  <div className="hidden lg:grid grid-cols-[1fr_4rem_1fr] gap-10 items-center">
                    <div>
                      {!cardOnRight && (
                        <StepCard data={step} alignRight={true} />
                      )}
                    </div>
                    <div className="flex justify-center">
                      <StepNode index={i} />
                    </div>
                    <div>
                      {cardOnRight && <StepCard data={step} />}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
