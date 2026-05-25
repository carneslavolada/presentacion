import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { packages } from '../data/site';

/**
 * Sección "Eventos" / Paquetes con dos tarjetas grandes e imágenes.
 */
export default function Packages() {
  return (
    <section
      id="eventos"
      className="relative py-32 px-6 sm:px-10 overflow-hidden bg-ink"
    >
      <div className="absolute inset-0 bg-fire-radial opacity-40" />
      <div className="relative max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Paquetes"
          title="Diseñados para cada celebración"
          description="Dos experiencias firmemente curadas. Cantidad de invitados flexible — personalizamos cada montaje."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {packages.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{
                duration: 0.9,
                delay: i * 0.15,
                ease: [0.6, 0.05, 0.05, 0.95],
              }}
              className="group relative rounded-[2rem] overflow-hidden glass"
            >
              <div className="relative h-72 overflow-hidden">
                <motion.img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 1.6, ease: [0.6, 0.05, 0.05, 0.95] }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <span className="absolute top-5 left-5 text-[10px] uppercase tracking-wider2 px-3 py-1.5 rounded-full bg-fire-grad text-white shadow-ember">
                  {p.badge}
                </span>
              </div>
              <div className="p-8">
                <h3 className="font-display text-4xl tracking-cinema text-white mb-6">
                  {p.title}
                </h3>
                <ul className="space-y-3 mb-8">
                  {p.items.map((it) => (
                    <li
                      key={it}
                      className="flex items-start gap-3 text-white/70 text-sm"
                    >
                      <span className="mt-0.5 w-5 h-5 rounded-full grid place-items-center bg-flame-orange/15 text-flame-orange">
                        <FiCheck size={12} />
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>
                <Button href="#contacto" variant={i === 1 ? 'primary' : 'ghost'}>
                  Cotizar {p.title.toLowerCase()}
                </Button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
