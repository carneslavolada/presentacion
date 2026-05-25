import { motion } from 'framer-motion';

/**
 * Encabezado reutilizable para secciones con eyebrow + título + descripción.
 * Animaciones de reveal con stagger.
 */
export default function SectionHeading({ eyebrow, title, description, align = 'center' }) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease: [0.6, 0.05, 0.05, 0.95] }}
      className={`max-w-3xl mb-14 ${isCenter ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow && (
        <div
          className={`flex items-center gap-3 mb-5 ${
            isCenter ? 'justify-center' : ''
          }`}
        >
          <span className="h-px w-10 bg-fire-grad" />
          <span className="font-script text-flame-gold text-xl">{eyebrow}</span>
          <span className="h-px w-10 bg-fire-grad" />
        </div>
      )}
      <h2 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-cinema leading-[0.95] text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-6 text-white/60 text-base sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
