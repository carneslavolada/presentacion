import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { gallery } from '../data/site';

/**
 * Galería tipo mosaico con efectos de hover (zoom + overlay fuego).
 * Lazy loading nativo en cada imagen.
 */
export default function Gallery() {
  return (
    <section
      id="galeria"
      className="relative py-32 px-6 sm:px-10 bg-ink-900 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Galería"
          title="El fuego, en imágenes"
          description="Una mirada al ritual: humo, brasas y cortes premium en cada evento."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {gallery.map((src, i) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.8,
                delay: i * 0.07,
                ease: [0.6, 0.05, 0.05, 0.95],
              }}
              className={`group relative overflow-hidden rounded-2xl ${
                // Mosaico: imágenes 1 y 4 más altas
                i === 0 || i === 4 ? 'row-span-2 aspect-[3/5]' : 'aspect-[4/5]'
              }`}
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.6s] ease-cinematic group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent opacity-80 group-hover:opacity-100 transition" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-fire-radial mix-blend-overlay" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
