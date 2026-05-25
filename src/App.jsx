import { lazy, Suspense } from 'react';
import useLenis from './hooks/useLenis';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import Hero from './sections/Hero';

// Lazy-load del resto de secciones para mejorar el TTI.
const Marquee = lazy(() => import('./components/Marquee'));
const Experience = lazy(() => import('./sections/Experience'));
const WhyUs = lazy(() => import('./sections/WhyUs'));
const Process = lazy(() => import('./sections/Process'));
const Menu = lazy(() => import('./sections/Menu'));
const Packages = lazy(() => import('./sections/Packages'));
const Stats = lazy(() => import('./sections/Stats'));
const Gallery = lazy(() => import('./sections/Gallery'));
const Testimonials = lazy(() => import('./sections/Testimonials'));
const FinalCTA = lazy(() => import('./sections/FinalCTA'));
const Contact = lazy(() => import('./sections/Contact'));
const Footer = lazy(() => import('./sections/Footer'));

export default function App() {
  // Smooth scroll global + sync con GSAP ScrollTrigger
  useLenis();

  return (
    <div className="relative bg-ink text-white min-h-screen overflow-x-clip">
      <ScrollProgress />
      <Navbar />
      <main>
        {/* Hero: gancho emocional */}
        <Hero />
        <Suspense fallback={<div className="h-32" />}>
          <Marquee />
          {/* Storytelling — emocionar */}
          <Experience />
          {/* Convencer — diferenciales + proceso */}
          <WhyUs />
          <Process />
          {/* Vender — buffets + menú */}
          <Packages />
          <Menu />
          {/* Reforzar credibilidad — stats + galería + testimonios */}
          <Stats />
          <Gallery />
          <Testimonials />
          {/* Cierre */}
          <FinalCTA />
          <Contact />
          <Footer />
        </Suspense>
      </main>
    </div>
  );
}
