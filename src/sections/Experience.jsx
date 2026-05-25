import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { experiences } from '../data/site';

/**
 * Sección "Experiencia": cuatro tarjetas con stagger reveal y hover glow.
 */
export default function Experience() {
  return (
    <section
      id="experiencia"
      className="relative py-32 px-6 sm:px-10 overflow-hidden"
    >
      {/* Fondo ambiental */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink-800 to-ink" />
      <div className="absolute -top-40 -left-40 w-[40rem] h-[40rem] bg-flame-red/10 blur-3xl rounded-full" />
      <div className="absolute -bottom-40 -right-40 w-[40rem] h-[40rem] bg-flame-orange/10 blur-3xl rounded-full" />

      <div className="relative max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="La experiencia"
          title="Un banquete que se vuelve memoria"
          description="No solo cocinamos. Diseñamos un momento sensorial completo: el aroma del carbón, el corte en vivo, el servicio impecable y el detalle que tus invitados recordarán."
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12 } },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {experiences.map((e) => (
            <motion.article
              key={e.title}
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease: [0.6, 0.05, 0.05, 0.95] },
                },
              }}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 250, damping: 22 }}
              className="group relative p-7 rounded-3xl glass overflow-hidden cursor-default"
            >
              {/* Glow hover */}
              <span className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition duration-700 rounded-3xl bg-fire-radial" />
              <div className="relative">
                <div className="font-display text-flame-orange text-5xl tracking-cinema mb-6">
                  {e.icon}
                </div>
                <h3 className="font-display text-2xl tracking-cinema text-white mb-3">
                  {e.title}
                </h3>
                <p className="text-sm text-white/55 leading-relaxed">
                  {e.desc}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
