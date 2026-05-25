import { lazy, Suspense } from 'react';
import useLenis from './hooks/useLenis';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import AmbientLight from './components/AmbientLight';
import Embers from './components/Embers';
import Hero from './sections/Hero';

// Lazy-load del resto de secciones para mejorar el TTI.
const Marquee = lazy(() => import('./components/Marquee'));
const Experience = lazy(() => import('./sections/Experience'));
const WhyUs = lazy(() => import('./sections/WhyUs'));
const Process = lazy(() => import('./sections/Process'));
const Packages = lazy(() => import('./sections/Packages'));
const Menu = lazy(() => import('./sections/Menu'));
const Stats = lazy(() => import('./sections/Stats'));
const Gallery = lazy(() => import('./sections/Gallery'));
const Testimonials = lazy(() => import('./sections/Testimonials'));
const FAQ = lazy(() => import('./sections/FAQ'));
const FinalCTA = lazy(() => import('./sections/FinalCTA'));
const Contact = lazy(() => import('./sections/Contact'));
const Footer = lazy(() => import('./sections/Footer'));

export default function App() {
  // Smooth scroll global + sync con GSAP ScrollTrigger
  useLenis();

  return (
    <div className="relative bg-ink text-white min-h-screen overflow-x-clip">
      {/* Capa atmosférica global — fixed, blend screen sobre toda la página */}
      <AmbientLight />
      {/* Brasas globales — flotan por todo el viewport en cualquier sección */}
      <Embers />
      <ScrollProgress />
      <Navbar />
      {/* id="contenido" — target del skip-link en index.html (a11y) */}
      <main id="contenido" role="main">
        <Hero />
        <Suspense fallback={<div className="h-32" />}>
          <Marquee />
          {/* Emocionar */}
          <Experience />
          {/* Convencer */}
          <WhyUs />
          <Process />
          {/* Vender */}
          <Packages />
          <Menu />
          {/* Reforzar credibilidad */}
          <Stats />
          <Gallery />
          <Testimonials />
          {/* Resolver dudas (AEO) antes del cierre */}
          <FAQ />
          {/* Cerrar */}
          <FinalCTA />
          <Contact />
          <Footer />
        </Suspense>
      </main>
    </div>
  );
}
