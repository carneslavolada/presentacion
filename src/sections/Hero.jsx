import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { FiArrowDown, FiPlay } from 'react-icons/fi';
import Embers from '../components/Embers';
import Button from '../components/Button';
import { brand, heroImage } from '../data/site';

/**
 * Hero fullscreen cinematográfico.
 * Capas:
 *  1) Imagen base con scale + vignette
 *  2) Gradiente animado fuego
 *  3) Partículas (Embers canvas)
 *  4) Texto con reveal por palabras
 */
export default function Hero() {
  const titleRef = useRef(null);

  useEffect(() => {
    if (!titleRef.current) return;
    // Anima cada palabra con stagger usando GSAP
    const words = titleRef.current.querySelectorAll('.word');
    gsap.fromTo(
      words,
      { y: '110%', opacity: 0, rotate: 4 },
      {
        y: '0%',
        opacity: 1,
        rotate: 0,
        duration: 1.1,
        ease: 'power4.out',
        stagger: 0.09,
        delay: 0.3,
      },
    );
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-screen w-full overflow-hidden grain vignette flex items-center"
    >
      {/* Capa: Imagen de fondo */}
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: [0.6, 0.05, 0.05, 0.95] }}
        className="absolute inset-0 z-0"
      >
        <img
          src={heroImage}
          alt=""
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/70 to-ink" />
      </motion.div>

      {/* Capa: Gradiente animado fuego radial */}
      <div
        className="absolute inset-0 z-0 bg-fire-radial opacity-90 animate-pulse-slow"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-1/2 left-1/2 -translate-x-1/2 w-[120vw] h-[120vw] rounded-full bg-fire-grad opacity-[0.08] blur-3xl"
        aria-hidden="true"
      />

      {/* Partículas brasas */}
      <Embers />

      {/* Contenido */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 pt-32 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="h-px w-12 bg-flame-orange" />
          <span className="font-script text-flame-gold text-xl">
            {brand.tagline}
          </span>
        </motion.div>

        <h1
          ref={titleRef}
          className="font-display tracking-cinema text-white leading-[0.88] text-[16vw] sm:text-[11vw] md:text-[9rem] lg:text-[11rem]"
        >
          <div className="overflow-hidden">
            <span className="word inline-block">Sabor</span>{' '}
            <span className="word inline-block text-gradient-fire text-shadow-fire">
              forjado
            </span>
          </div>
          <div className="overflow-hidden">
            <span className="word inline-block">al</span>{' '}
            <span className="word inline-block">fuego.</span>
          </div>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="mt-8 max-w-xl text-white/70 text-lg leading-relaxed"
        >
          {brand.claim} Buffet gourmet de carnes asadas para bodas, cumpleaños y
          eventos privados donde el banquete se convierte en el recuerdo.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.55 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <Button href="#contacto">
            Reservar mi evento
            <FiArrowDown className="rotate-[-45deg]" />
          </Button>
          <Button href="#experiencia" variant="ghost">
            <FiPlay /> Ver la experiencia
          </Button>
        </motion.div>

        {/* Mini-stats inferiores */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.9 }}
          className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl"
        >
          {[
            ['+250', 'Eventos'],
            ['12 hrs', 'Cocción'],
            ['100%', 'Carbón natural'],
            ['5.0★', 'Calificación'],
          ].map(([v, l]) => (
            <div key={l} className="border-l border-white/10 pl-4">
              <div className="font-display text-3xl text-white tracking-wider">
                {v}
              </div>
              <div className="text-[11px] uppercase tracking-wider2 text-white/45">
                {l}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-white/40"
      >
        <span className="text-[10px] uppercase tracking-wider2">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="block w-px h-12 bg-gradient-to-b from-white/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
