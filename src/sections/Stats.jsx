import { motion } from 'framer-motion';
import useCountUp from '../hooks/useCountUp';
import { statsBig } from '../data/site';

/**
 * Estadística individual con contador animado.
 * El número se anima al entrar al viewport (useCountUp con IntersectionObserver).
 */
function StatItem({ data, index }) {
  const { ref, value } = useCountUp(data.value, { duration: 2000 });

  // Formato: respeta decimales si los hay (e.g. 5.0)
  const displayValue =
    typeof data.value === 'number' && data.value % 1 !== 0
      ? value.toFixed(1)
      : value.toLocaleString();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.9,
        delay: index * 0.1,
        ease: [0.6, 0.05, 0.05, 0.95],
      }}
      className="group relative flex flex-col items-start lg:items-center text-left lg:text-center"
    >
      {/* Glow detrás del número */}
      <span
        className="absolute -top-10 left-1/2 -translate-x-1/2 w-40 h-40 bg-flame-orange/15 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition duration-700 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative font-display tracking-cinema leading-none">
        <span className="text-gradient-fire text-shadow-fire text-6xl sm:text-7xl md:text-[8rem]">
          {displayValue}
        </span>
        <span className="text-flame-gold text-3xl sm:text-4xl md:text-5xl ml-1">
          {data.suffix}
        </span>
      </div>

      <div className="mt-5 font-display text-base sm:text-lg tracking-cinema text-white uppercase">
        {data.label}
      </div>
      <div className="mt-1.5 text-white/45 text-xs sm:text-sm">
        {data.hint}
      </div>
    </motion.div>
  );
}

export default function Stats() {
  return (
    <section
      id="stats"
      className="relative py-32 sm:py-40 px-6 sm:px-10 overflow-hidden bg-ink"
    >
      {/* Glow superior */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[80rem] h-[40rem] bg-fire-radial opacity-50 pointer-events-none" />
      {/* Hairline divisores */}
      <div className="absolute top-0 inset-x-10 h-px bg-gradient-to-r from-transparent via-flame-orange/40 to-transparent" />
      <div className="absolute bottom-0 inset-x-10 h-px bg-gradient-to-r from-transparent via-flame-orange/40 to-transparent" />

      <div className="relative max-w-7xl mx-auto">
        {/* Heading centrado */}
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
              Los números
            </span>
            <span className="h-px w-10 bg-fire-grad" />
          </div>
          <h2 className="font-display text-5xl sm:text-7xl md:text-[6rem] tracking-cinema leading-[0.9] text-white">
            Confianza<br />
            <span className="text-outline">construida</span>{' '}
            <span className="text-gradient-fire">a fuego lento.</span>
          </h2>
        </motion.div>

        {/* Grid de stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-8 lg:gap-4">
          {statsBig.map((s, i) => (
            <StatItem key={s.label} data={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
