import { motion } from 'framer-motion';
import {
  FiInstagram,
  FiFacebook,
  FiMail,
  FiPhone,
  FiMapPin,
  FiArrowUpRight,
  FiClock,
} from 'react-icons/fi';
import { FaWhatsapp, FaTiktok } from 'react-icons/fa';
import { brand, navLinks } from '../data/site';

/**
 * Footer cinematográfico premium:
 *  - Wordmark gigante outline como cierre de marca
 *  - CTA WhatsApp destacado
 *  - Bloques de información organizada con iconos
 *  - Glow ember en la parte superior
 */
export default function Footer() {
  const waUrl = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
    'Hola, me interesa cotizar un evento con Carnes La Volada.',
  )}`;

  return (
    <footer className="relative overflow-hidden bg-ink-900 border-t border-white/5">
      {/* Glow superior */}
      <div className="absolute -top-px left-0 right-0 h-px bg-fire-grad opacity-60" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[60rem] h-[40rem] bg-fire-radial opacity-40 pointer-events-none" />

      {/* CTA WhatsApp banner */}
      <div className="relative px-6 sm:px-10 pt-20 pb-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: [0.6, 0.05, 0.05, 0.95] }}
          className="max-w-7xl mx-auto rounded-3xl glass-strong border-fire overflow-hidden p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-3 text-flame-gold">
              <FaWhatsapp className="text-2xl" />
              <span className="font-script text-xl">Respuesta inmediata</span>
            </div>
            <h3 className="font-display text-3xl sm:text-5xl tracking-cinema text-white leading-tight">
              ¿Listo para cotizar?<br />
              <span className="text-gradient-fire">Escríbenos por WhatsApp.</span>
            </h3>
          </div>
          <motion.a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group relative inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#25D366] text-white font-medium text-sm uppercase tracking-wider2 shadow-emberLg overflow-hidden shrink-0"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-cinematic group-hover:translate-x-full" />
            <FaWhatsapp size={20} className="relative" />
            <span className="relative">Iniciar conversación</span>
            <FiArrowUpRight className="relative transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </motion.div>
      </div>

      {/* Cuerpo del footer */}
      <div className="relative px-6 sm:px-10 pb-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5 lg:col-span-4">
            <a href="#inicio" className="inline-flex items-center gap-3 group">
              <span className="relative inline-block">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="w-12 h-12 rounded-full object-cover ring-1 ring-flame-orange/30"
                />
                <span className="absolute inset-0 rounded-full shadow-ember opacity-70 group-hover:opacity-100 transition" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-display tracking-cinema text-white text-2xl">
                  {brand.name}
                </span>
                <span className="font-script text-flame-gold text-base -mt-1">
                  {brand.tagline}
                </span>
              </span>
            </a>
            <p className="mt-6 text-white/45 text-sm leading-relaxed max-w-sm">
              Buffet gourmet de carnes asadas para celebraciones inolvidables.
              Diseñamos experiencias gastronómicas que tus invitados van a
              recordar.
            </p>

            {/* Social */}
            <div className="mt-7 flex gap-3">
              {[
                { Icon: FiInstagram, url: brand.social.instagram, label: 'Instagram' },
                { Icon: FiFacebook, url: brand.social.facebook, label: 'Facebook' },
                { Icon: FaTiktok, url: brand.social.tiktok, label: 'TikTok' },
              ].map(({ Icon, url, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-11 h-11 grid place-items-center rounded-full glass text-white/75 hover:text-flame-orange hover:border-flame-orange/40 transition"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Navegación */}
          <div className="md:col-span-3 lg:col-span-3">
            <div className="text-[10px] uppercase tracking-wider2 text-flame-orange mb-5">
              Navegación
            </div>
            <nav className="grid grid-cols-2 gap-y-3 gap-x-4">
              {navLinks.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  className="text-white/65 text-sm hover:text-white transition tracking-wide"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contacto */}
          <div className="md:col-span-4 lg:col-span-5">
            <div className="text-[10px] uppercase tracking-wider2 text-flame-orange mb-5">
              Contacto
            </div>
            <ul className="space-y-3.5">
              {[
                { Icon: FiPhone, label: brand.phone, href: `tel:${brand.phone}` },
                { Icon: FiMail, label: brand.email, href: `mailto:${brand.email}` },
                { Icon: FiMapPin, label: brand.address },
                { Icon: FiClock, label: brand.hours },
              ].map(({ Icon, label, href }) => {
                const Wrap = href ? 'a' : 'div';
                return (
                  <li key={label}>
                    <Wrap
                      href={href}
                      className="flex items-center gap-3 text-white/65 text-sm group"
                    >
                      <span className="w-8 h-8 grid place-items-center rounded-lg glass text-flame-orange shrink-0 group-hover:bg-flame-orange/10 transition">
                        <Icon size={13} />
                      </span>
                      <span className={href ? 'group-hover:text-white transition' : ''}>
                        {label}
                      </span>
                    </Wrap>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Wordmark gigante outline */}
        <div className="max-w-7xl mx-auto mt-20 mb-8 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.2, ease: [0.6, 0.05, 0.05, 0.95] }}
            aria-hidden="true"
            className="font-display tracking-cinema text-outline text-[18vw] sm:text-[14vw] leading-[0.85] select-none whitespace-nowrap text-center"
          >
            La Volada
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="max-w-7xl mx-auto pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/35">
          <span>
            © {new Date().getFullYear()} {brand.name}. Todos los derechos
            reservados.
          </span>
          <span className="font-script text-flame-gold text-base">
            Cocinado con fuego · {brand.city}
          </span>
        </div>
      </div>
    </footer>
  );
}
