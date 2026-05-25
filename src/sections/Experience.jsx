import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { story } from '../data/site';

/**
 * Sección editorial asimétrica con storytelling emocional.
 * Cada capítulo:
 *  - Alterna lado izquierdo/derecho (par/impar)
 *  - Tiene parallax sutil sobre la imagen (scroll-linked)
 *  - Texto entra con clip-reveal y stagger
 *  - Número gigante "01/02/03" como acento outline
 */
function Chapter({ data, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  // Parallax: la imagen se mueve a contracorriente del scroll
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const numY = useTransform(scrollYProgress, [0, 1], ['20%', '-20%']);

  const isOdd = index % 2 === 1;

  return (
    <article
      ref={ref}
      className="relative grid grid-cols-12 gap-6 lg:gap-12 items-center min-h-[80vh] py-16"
    >
      {/* Número outline gigante de fondo */}
      <motion.span
        style={{ y: numY }}
        aria-hidden="true"
        className={`absolute pointer-events-none font-display text-outline text-[26rem] sm:text-[34rem] leading-none tracking-cinema select-none opacity-[0.08] ${
          isOdd ? 'right-[-3rem] top-[5%]' : 'left-[-3rem] top-[5%]'
        }`}
      >
        {data.chapter}
      </motion.span>

      {/* Imagen */}
      <div
        className={`col-span-12 lg:col-span-7 relative ${
          isOdd ? 'lg:order-2' : ''
        }`}
      >
        <motion.div
          style={{ y: imgY }}
          className="relative aspect-[4/3] sm:aspect-[16/10] rounded-[2rem] overflow-hidden glow-ring"
        >
          <motion.img
            src={data.image}
            alt={data.title}
            loading="lazy"
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.6, ease: [0.6, 0.05, 0.05, 0.95] }}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-ink/80 via-ink/10 to-transparent" />
          {/* Chapter tag */}
          <div className="absolute top-5 left-5 flex items-center gap-2 px-3 py-1.5 rounded-full glass-strong text-[10px] uppercase tracking-wider2 text-white/85">
            <span className="w-1.5 h-1.5 rounded-full bg-flame-orange animate-pulse" />
            Capítulo {data.chapter}
          </div>
        </motion.div>
      </div>

      {/* Texto */}
      <div
        className={`col-span-12 lg:col-span-5 relative ${
          isOdd ? 'lg:order-1 lg:pr-10' : 'lg:pl-6'
        }`}
      >
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-120px' }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12 } },
          }}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
            }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="h-px w-8 bg-flame-orange" />
            <span className="font-script text-flame-gold text-xl">
              {data.eyebrow}
            </span>
          </motion.div>

          <motion.h3
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.9, ease: [0.6, 0.05, 0.05, 0.95] },
              },
            }}
            className="font-display text-4xl sm:text-5xl md:text-6xl tracking-cinema leading-[0.95] text-white"
          >
            {data.title}
          </motion.h3>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
            }}
            className="mt-6 text-white/60 text-base sm:text-lg leading-relaxed"
          >
            {data.body}
          </motion.p>
        </motion.div>
      </div>
    </article>
  );
}

export default function Experience() {
  return (
    <section
      id="experiencia"
      className="relative py-32 px-6 sm:px-10 overflow-hidden"
    >
      {/* Ambientación */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink-800 to-ink" />
      <div className="absolute -top-40 -left-40 w-[40rem] h-[40rem] bg-flame-red/10 blur-3xl rounded-full" />
      <div className="absolute -bottom-40 -right-40 w-[40rem] h-[40rem] bg-flame-orange/10 blur-3xl rounded-full" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header editorial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.6, 0.05, 0.05, 0.95] }}
          className="max-w-4xl mb-24"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-fire-grad" />
            <span className="font-script text-flame-gold text-xl">
              La experiencia
            </span>
          </div>
          <h2 className="font-display text-5xl sm:text-7xl md:text-[8rem] tracking-cinema leading-[0.9] text-white">
            No servimos cena.<br />
            <span className="text-gradient-fire">Servimos</span>{' '}
            <span className="text-outline">memoria.</span>
          </h2>
          <p className="mt-8 text-white/55 text-lg max-w-2xl leading-relaxed">
            Diseñamos un ritual sensorial — fuego, humo, sabor y servicio — que
            convierte tu evento en algo que tus invitados van a recordar.
          </p>
        </motion.div>

        {/* Capítulos */}
        <div className="space-y-12 sm:space-y-20">
          {story.map((s, i) => (
            <Chapter key={s.chapter} data={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
