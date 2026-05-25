import { lazy, Suspense } from 'react';
import useLenis from './hooks/useLenis';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';

// Lazy-load para mejorar el TTI (Time To Interactive).
// Las secciones bajo el fold se cargan después del Hero.
const Experience = lazy(() => import('./sections/Experience'));
const Menu = lazy(() => import('./sections/Menu'));
const Packages = lazy(() => import('./sections/Packages'));
const Gallery = lazy(() => import('./sections/Gallery'));
const Contact = lazy(() => import('./sections/Contact'));
const Footer = lazy(() => import('./sections/Footer'));

export default function App() {
  // Smooth scroll global tipo Apple/Awwwards
  useLenis();

  return (
    <div className="relative bg-ink text-white min-h-screen overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<div className="h-32" />}>
          <Experience />
          <Menu />
          <Packages />
          <Gallery />
          <Contact />
          <Footer />
        </Suspense>
      </main>
    </div>
  );
}
