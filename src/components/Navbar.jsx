import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { brand, navLinks } from '../data/site';

/**
 * Navbar flotante con:
 * - blur dinámico al hacer scroll
 * - logo del brand
 * - links smooth-scroll (gestionados por Lenis)
 * - menú móvil animado fullscreen
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      role="banner"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.6, 0.05, 0.05, 0.95], delay: 0.2 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-6'
      }`}
    >
      <div
        className={`mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between rounded-full transition-all duration-500 ${
          scrolled
            ? 'glass shadow-ember py-2.5'
            : 'bg-transparent py-2.5'
        }`}
      >
        {/* Logo */}
        <a
          href="#inicio"
          aria-label={`${brand.name} — ir al inicio`}
          className="flex items-center gap-3 group"
        >
          <span className="relative inline-block">
            <img
              src={brand.logo}
              alt={brand.name}
              className="w-10 h-10 rounded-full object-cover ring-1 ring-white/15 group-hover:ring-flame-orange/70 transition"
            />
            <span className="absolute inset-0 rounded-full shadow-ember opacity-60 group-hover:opacity-100 transition" />
          </span>
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="font-display tracking-cinema text-white text-lg">
              {brand.name}
            </span>
            <span className="font-script text-flame-gold text-[11px] -mt-1">
              {brand.tagline}
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-9"
        >
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="relative text-[13px] uppercase tracking-wider2 text-white/70 hover:text-white transition-colors duration-300"
            >
              <span>{l.label}</span>
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-fire-grad transition-all duration-500 group-hover:w-full hover:w-full" />
            </a>
          ))}
        </nav>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contacto"
            className="hidden lg:inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs uppercase tracking-wider2 bg-fire-grad text-white shadow-ember hover:shadow-emberLg transition"
          >
            Reservar
          </a>
          <button
            aria-label="Abrir menú"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden w-10 h-10 grid place-items-center rounded-full glass text-white"
          >
            {open ? <HiX size={20} /> : <HiMenu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="lg:hidden mx-5 sm:mx-8 mt-3 rounded-3xl glass p-6"
          >
            <ul className="flex flex-col gap-4">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className="font-display text-2xl tracking-cinema text-white/85 hover:text-flame-orange transition"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
              <li className="pt-3">
                <a
                  href="#contacto"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs uppercase tracking-wider2 bg-fire-grad text-white shadow-ember"
                >
                  Reservar evento
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
