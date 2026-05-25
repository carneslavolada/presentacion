import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiArrowUpRight,
  FiCheck,
  FiAlertCircle,
  FiLoader,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { brand } from '../data/site';

/**
 * Sección de contacto con formulario funcional.
 *
 * Backend: Formspree (https://formspree.io).
 * Configuración: copiar `.env.example` a `.env.local` y poner el ID
 * del formulario en `VITE_FORMSPREE_ID`. Sin ID configurado, el form
 * advierte en consola y muestra estado de error en submit.
 *
 * Protección anti-spam:
 *  - Campo honeypot `_gotcha` oculto (estándar Formspree).
 *  - `autoComplete="off"` en el honeypot para evitar autofill.
 *
 * Estados UI: idle | submitting | success | error.
 * Accesibilidad: labels asociados, aria-required, aria-live en estados.
 */

const EVENT_TYPES = [
  'Boda',
  'Cumpleaños',
  'Bautizo',
  'Evento corporativo',
  'Reunión privada',
  'Otro',
];

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID || '';
const FORMSPREE_URL = FORMSPREE_ID
  ? `https://formspree.io/f/${FORMSPREE_ID}`
  : null;

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!FORMSPREE_URL) {
      console.warn(
        '[Contact] VITE_FORMSPREE_ID no configurado. Ver .env.example.',
      );
      setErrorMsg(
        'El formulario aún no está configurado. Escríbenos por WhatsApp mientras tanto.',
      );
      setStatus('error');
      return;
    }

    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus('submitting');
    setErrorMsg('');

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(
          json?.errors?.[0]?.message || 'No se pudo enviar el formulario.',
        );
      }
      setStatus('success');
      form.reset();
    } catch (err) {
      setErrorMsg(err.message || 'Error al enviar. Inténtalo de nuevo.');
      setStatus('error');
    }
  }

  const waUrl = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
    'Hola, me interesa cotizar un evento con Carnes La Volada.',
  )}`;

  const inputClass =
    'w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-white/35 focus:outline-none focus:border-flame-orange/60 focus:bg-white/[0.06] focus:shadow-[0_0_0_3px_rgba(255,106,19,0.15)] transition-all duration-300';
  const labelClass =
    'block text-[11px] uppercase tracking-wider2 text-white/55 mb-2';

  return (
    <section
      id="contacto"
      className="relative py-32 px-6 sm:px-10 overflow-hidden bg-ink"
    >
      <div className="absolute inset-0 bg-fire-radial opacity-60" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[60rem] h-[60rem] rounded-full bg-fire-grad opacity-10 blur-3xl" />

      <div className="relative max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Cotiza tu evento"
          title="Llevemos el fuego a tu evento"
          description="Cuéntanos sobre tu celebración y te enviamos una propuesta personalizada en menos de 24 horas."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* ============ FORMULARIO ============ */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.6, 0.05, 0.05, 0.95] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="relative p-7 sm:p-9 rounded-3xl glass-strong overflow-hidden"
            >
              {/* Glow decorativo */}
              <div className="absolute -top-20 -right-20 w-72 h-72 bg-flame-orange/20 blur-3xl rounded-full pointer-events-none" />

              {/* Honeypot anti-spam — invisible y fuera del flujo */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute opacity-0 -left-[9999px] -top-[9999px]"
              />
              {/* Asunto del email recibido por Formspree */}
              <input
                type="hidden"
                name="_subject"
                value="Nueva cotización — Carnes La Volada"
              />

              <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Nombre */}
                <div className="sm:col-span-2">
                  <label htmlFor="contact-name" className={labelClass}>
                    Nombre completo *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    aria-required="true"
                    placeholder="Tu nombre"
                    className={inputClass}
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    Correo *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    aria-required="true"
                    placeholder="tu@correo.com"
                    className={inputClass}
                  />
                </div>

                {/* Teléfono */}
                <div>
                  <label htmlFor="contact-phone" className={labelClass}>
                    Teléfono / WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="+52 ..."
                    className={inputClass}
                  />
                </div>

                {/* Tipo de evento */}
                <div>
                  <label htmlFor="contact-eventType" className={labelClass}>
                    Tipo de evento *
                  </label>
                  <select
                    id="contact-eventType"
                    name="eventType"
                    required
                    aria-required="true"
                    defaultValue=""
                    className={`${inputClass} appearance-none cursor-pointer`}
                  >
                    <option value="" disabled>
                      Selecciona…
                    </option>
                    {EVENT_TYPES.map((t) => (
                      <option key={t} value={t} className="bg-ink">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Invitados */}
                <div>
                  <label htmlFor="contact-guests" className={labelClass}>
                    Invitados aprox.
                  </label>
                  <input
                    id="contact-guests"
                    name="guests"
                    type="number"
                    min="1"
                    placeholder="80"
                    className={inputClass}
                  />
                </div>

                {/* Fecha */}
                <div className="sm:col-span-2">
                  <label htmlFor="contact-date" className={labelClass}>
                    Fecha tentativa
                  </label>
                  <input
                    id="contact-date"
                    name="eventDate"
                    type="date"
                    className={`${inputClass} [color-scheme:dark]`}
                  />
                </div>

                {/* Mensaje */}
                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className={labelClass}>
                    Cuéntanos más (opcional)
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Locación, momento del día, estilo del evento, dudas…"
                    className={`${inputClass} resize-y`}
                  />
                </div>
              </div>

              {/* Submit + estado */}
              <div className="relative mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <Button type="submit" disabled={status === 'submitting'}>
                  {status === 'submitting' ? (
                    <>
                      <FiLoader className="animate-spin" /> Enviando…
                    </>
                  ) : (
                    <>
                      Enviar cotización <FiArrowUpRight />
                    </>
                  )}
                </Button>

                {/* Mensajes de estado (aria-live para lectores de pantalla) */}
                <div aria-live="polite" className="text-sm">
                  {status === 'success' && (
                    <motion.span
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="inline-flex items-center gap-2 text-flame-gold"
                    >
                      <FiCheck /> ¡Listo! Te respondemos en menos de 24 h.
                    </motion.span>
                  )}
                  {status === 'error' && (
                    <motion.span
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="inline-flex items-center gap-2 text-red-300"
                    >
                      <FiAlertCircle /> {errorMsg}
                    </motion.span>
                  )}
                </div>
              </div>

              <p className="relative mt-5 text-[11px] text-white/35 leading-relaxed">
                Al enviar aceptas que usaremos tus datos únicamente para
                responder tu solicitud.
              </p>
            </form>
          </motion.div>

          {/* ============ INFO LATERAL ============ */}
          <motion.aside
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{
              duration: 0.9,
              delay: 0.15,
              ease: [0.6, 0.05, 0.05, 0.95],
            }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            {/* WhatsApp card destacada */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-6 rounded-2xl glass overflow-hidden hover:border-flame-orange/40 transition"
            >
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#25D366]/15 blur-3xl rounded-full pointer-events-none" />
              <div className="relative flex items-center gap-4">
                <span className="w-12 h-12 grid place-items-center rounded-xl bg-[#25D366] text-white shrink-0 shadow-ember">
                  <FaWhatsapp size={22} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] uppercase tracking-wider2 text-white/40">
                    Respuesta rápida
                  </div>
                  <div className="font-display text-xl tracking-cinema text-white">
                    Escribir por WhatsApp
                  </div>
                </div>
                <FiArrowUpRight className="text-white/60 group-hover:text-flame-orange transition" />
              </div>
            </a>

            {[
              { icon: FiPhone, label: 'Teléfono', value: brand.phone, href: `tel:${brand.phone}` },
              { icon: FiMail, label: 'Correo', value: brand.email, href: `mailto:${brand.email}` },
              { icon: FiMapPin, label: 'Cobertura', value: `${brand.city} y zona metropolitana` },
            ].map(({ icon: Icon, label, value, href }) => {
              const Wrap = href ? 'a' : 'div';
              return (
                <Wrap
                  key={label}
                  href={href}
                  className="flex items-center gap-4 p-5 rounded-2xl glass hover:border-flame-orange/30 transition"
                >
                  <span className="w-11 h-11 grid place-items-center rounded-xl bg-fire-grad text-white shrink-0 shadow-ember">
                    <Icon size={18} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider2 text-white/40">
                      {label}
                    </div>
                    <div className="font-display text-lg tracking-cinema text-white truncate">
                      {value}
                    </div>
                  </div>
                </Wrap>
              );
            })}
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
