import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { gallery } from '../data/site';

/**
 * Galería bento-masonry: tamaños asimétricos curados manualmente
 * para sensación editorial. Imágenes con lazy loading y hover zoom
 * suave + overlay fuego en hover.
 */
const layout = [
  { col: 'col-span-12 sm:col-span-6 lg:col-span-5', aspect: 'aspect-[4/5]' },
  { col: 'col-span-6 sm:col-span-3 lg:col-span-3', aspect: 'aspect-square' },
  { col: 'col-span-6 sm:col-span-3 lg:col-span-4', aspect: 'aspect-square' },
  { col: 'col-span-12 sm:col-span-4 lg:col-span-4', aspect: 'aspect-[4/5]' },
  { col: 'col-span-6 sm:col-span-4 lg:col-span-4', aspect: 'aspect-[4/5]' },
  { col: 'col-span-6 sm:col-span-4 lg:col-span-4', aspect: 'aspect-[4/5]' },
  { col: 'col-span-6 sm:col-span-6 lg:col-span-7', aspect: 'aspect-[16/10]' },
  { col: 'col-span-6 sm:col-span-6 lg:col-span-5', aspect: 'aspect-[16/10]' },
];

const labels = [
  'Tomahawk',
  'Brasas',
  'Corte en vivo',
  'Buffet',
  'Cordero',
  'Costilla',
  'Servicio',
  'Brisket',
];

export default function Gallery() {
  return (
    <section
      id="galeria"
      className="relative py-32 px-6 sm:px-10 bg-ink-900 overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60rem] h-[60rem] bg-flame-red/5 blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.6, 0.05, 0.05, 0.95] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14"
        >
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-fire-grad" />
              <span className="font-script text-flame-gold text-xl">
                Galería visual
              </span>
            </div>
            <h2 className="font-display text-5xl sm:text-7xl md:text-[6.5rem] tracking-cinema leading-[0.9] text-white">
              El fuego, <br />
              <span className="text-outline">en imágenes.</span>
            </h2>
          </div>
          <a
            href="#contacto"
            className="group inline-flex items-center gap-2 text-white/60 hover:text-flame-orange transition self-start sm:self-end"
          >
            <span className="text-[11px] uppercase tracking-wider2">
              Ver evento completo
            </span>
            <FiArrowUpRight className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-12 gap-3 sm:gap-4">
          {gallery.map((src, i) => {
            const cfg = layout[i % layout.length];
            return (
              <motion.div
                key={src}
                initial={{ opacity: 0, scale: 0.94, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.9,
                  delay: i * 0.07,
                  ease: [0.6, 0.05, 0.05, 0.95],
                }}
                className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl ${cfg.col} ${cfg.aspect}`}
              >
                <img
                  src={src}
                  alt={labels[i % labels.length]}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.8s] ease-cinematic group-hover:scale-110"
                />
                {/* Capas oscuras editoriales */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-fire-radial mix-blend-overlay" />

                {/* Etiqueta animada */}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between">
                  <span className="text-[10px] uppercase tracking-wider2 text-white/85 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition duration-500">
                    {labels[i % labels.length]}
                  </span>
                  <span className="w-8 h-8 rounded-full grid place-items-center glass-strong text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition duration-500">
                    <FiArrowUpRight size={14} />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
