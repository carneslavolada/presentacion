import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiArrowUpRight } from 'react-icons/fi';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { brand } from '../data/site';

/**
 * Sección de contacto con un CTA grande y una columna de info.
 */
export default function Contact() {
  return (
    <section
      id="contacto"
      className="relative py-32 px-6 sm:px-10 overflow-hidden bg-ink"
    >
      <div className="absolute inset-0 bg-fire-radial opacity-60" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[60rem] h-[60rem] rounded-full bg-fire-grad opacity-10 blur-3xl" />

      <div className="relative max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Hablemos"
          title="Llevemos el fuego a tu evento"
          description="Cuéntanos sobre tu celebración. Diseñamos un menú a la medida en menos de 24 horas."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* CTA bloque grande */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.6, 0.05, 0.05, 0.95] }}
            className="relative p-10 rounded-3xl glass overflow-hidden"
          >
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-flame-orange/30 blur-3xl rounded-full" />
            <p className="font-script text-flame-gold text-2xl mb-3">
              Reserva privada
            </p>
            <h3 className="font-display text-5xl text-white tracking-cinema leading-none mb-6">
              Agenda <br />
              <span className="text-gradient-fire">una cata</span>
            </h3>
            <p className="text-white/65 leading-relaxed mb-8">
              Te invitamos a probar nuestros cortes signature antes de decidir.
              Un encuentro privado donde diseñamos tu evento juntos.
            </p>
            <Button href={`mailto:${brand.email}`}>
              Solicitar cata <FiArrowUpRight />
            </Button>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{
              duration: 0.9,
              delay: 0.15,
              ease: [0.6, 0.05, 0.05, 0.95],
            }}
            className="flex flex-col justify-between gap-6"
          >
            {[
              { icon: FiPhone, label: 'Teléfono', value: brand.phone },
              { icon: FiMail, label: 'Correo', value: brand.email },
              { icon: FiMapPin, label: 'Servicio', value: `${brand.city} y zona metropolitana` },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-5 p-6 rounded-2xl glass hover:border-flame-orange/40 transition"
              >
                <span className="w-12 h-12 grid place-items-center rounded-xl bg-fire-grad text-white shadow-ember shrink-0">
                  <Icon size={20} />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-wider2 text-white/40">
                    {label}
                  </div>
                  <div className="font-display text-2xl tracking-cinema text-white truncate">
                    {value}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
