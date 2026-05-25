/**
 * AmbientLight — capa atmosférica global.
 *
 * Tres blobs cálidos en fixed con mix-blend-mode: screen que aportan
 * un bloom volumétrico sutil sobre toda la página. Cada blob deriva
 * con timings desiguales (42s/56s/48s) para que el movimiento no se
 * lea cíclico.
 *
 * Diseñado para añadir profundidad SIN ruido visual:
 *  - opacidad muy baja (0.025–0.05) por blob
 *  - pointer-events:none + aria-hidden
 *  - z-index entre contenido (z-10) y navbar (z-50)
 *  - se desactiva con prefers-reduced-motion (heredan animation duration)
 */
export default function AmbientLight() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[40] overflow-hidden mix-blend-screen"
    >
      {/* Blob principal — cálido naranja, deriva amplia */}
      <div className="absolute -top-[20vh] -left-[15vw] w-[70vw] h-[70vw] rounded-full bg-flame-orange/[0.05] blur-[120px] animate-drift-a" />
      {/* Blob secundario — rojo profundo, contraderiva */}
      <div className="absolute -bottom-[25vh] -right-[20vw] w-[65vw] h-[65vw] rounded-full bg-flame-red/[0.045] blur-[140px] animate-drift-b" />
      {/* Blob de centro — dorado tenue, escala ligera */}
      <div className="absolute top-[35%] left-1/2 -translate-x-1/2 w-[50vw] h-[50vw] rounded-full bg-flame-gold/[0.025] blur-[110px] animate-drift-c" />
    </div>
  );
}
