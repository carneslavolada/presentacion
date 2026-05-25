import { FiInstagram, FiFacebook } from 'react-icons/fi';
import { brand, navLinks } from '../data/site';

export default function Footer() {
  return (
    <footer className="relative bg-ink-900 border-t border-white/5 px-6 sm:px-10 py-16 overflow-hidden">
      <div className="absolute -top-px left-0 right-0 h-px bg-fire-grad opacity-50" />
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img
              src={brand.logo}
              alt={brand.name}
              className="w-11 h-11 rounded-full object-cover ring-1 ring-white/10"
            />
            <div className="leading-tight">
              <div className="font-display tracking-cinema text-white text-xl">
                {brand.name}
              </div>
              <div className="font-script text-flame-gold text-sm -mt-1">
                {brand.tagline}
              </div>
            </div>
          </div>
          <p className="text-white/45 text-sm leading-relaxed max-w-sm">
            Buffet gourmet de carnes asadas para celebraciones inolvidables.
          </p>
        </div>

        <nav className="grid grid-cols-2 gap-2">
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="text-white/60 text-sm tracking-wider2 uppercase hover:text-flame-orange transition"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex md:justify-end gap-3">
          <a
            href="#"
            aria-label="Instagram"
            className="w-11 h-11 grid place-items-center rounded-full glass text-white/80 hover:text-flame-orange hover:border-flame-orange/40 transition"
          >
            <FiInstagram />
          </a>
          <a
            href="#"
            aria-label="Facebook"
            className="w-11 h-11 grid place-items-center rounded-full glass text-white/80 hover:text-flame-orange hover:border-flame-orange/40 transition"
          >
            <FiFacebook />
          </a>
        </div>
      </div>

      <div className="mt-14 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/35 max-w-7xl mx-auto">
        <span>© {new Date().getFullYear()} {brand.name}. Todos los derechos reservados.</span>
        <span className="font-script text-flame-gold text-base">Cocinado con fuego ·</span>
      </div>
    </footer>
  );
}
