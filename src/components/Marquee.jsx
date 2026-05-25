import { marqueeItems } from '../data/site';

/**
 * Banner de marquee horizontal infinito (estilo Awwwards).
 * Duplicamos el contenido para que el loop sea perfectamente continuo.
 */
export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div className="relative py-7 border-y border-white/5 bg-ink overflow-hidden">
      {/* Difumina los extremos para que el loop "respire" */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-ink to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-ink to-transparent z-10" />
      <div className="marquee-track">
        {items.map((t, i) => (
          <div
            key={i}
            className="flex items-center gap-12 shrink-0 font-display text-4xl sm:text-5xl tracking-cinema"
          >
            <span
              className={
                i % 2 === 0
                  ? 'text-white/90'
                  : 'text-outline'
              }
            >
              {t}
            </span>
            <span
              className="text-flame-orange text-3xl"
              aria-hidden="true"
            >
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
