import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { menu } from '../data/site';

/**
 * Menú signature: lista vertical estilo "carta" con divisores y tags.
 */
export default function Menu() {
  return (
    <section
      id="menu"
      className="relative py-32 px-6 sm:px-10 bg-ink-900 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-30 bg-fire-radial" />
      <div className="relative max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Nuestra carta"
          title="Cortes que cuentan historias"
          description="Cada pieza es seleccionada y cocinada con técnica artesanal: brasas vivas, sales minerales y tiempos largos."
          align="left"
        />

        <ul className="divide-y divide-white/10 border-y border-white/10">
          {menu.map((item, i) => (
            <motion.li
              key={item.name}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
                ease: [0.6, 0.05, 0.05, 0.95],
              }}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-7 hover:px-4 transition-all duration-500"
            >
              <div className="flex items-baseline gap-5 min-w-0">
                <span className="font-display text-flame-orange/70 text-xl w-8 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-3xl tracking-cinema text-white group-hover:text-gradient-fire transition">
                    {item.name}
                  </h3>
                  <p className="text-sm text-white/55 mt-1.5">{item.detail}</p>
                </div>
              </div>
              <span className="self-start sm:self-auto shrink-0 text-[10px] uppercase tracking-wider2 px-3 py-1.5 rounded-full border border-flame-orange/40 text-flame-gold bg-flame-red/10">
                {item.tag}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
