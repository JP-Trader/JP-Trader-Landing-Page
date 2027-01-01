import Footer from './components/Footer';
import Header from './components/Header';
import { useCinematic } from './lib/useCinematic';
import About from './sections/About';
import CallToAction from './sections/CallToAction';
import Contact from './sections/Contact';
import Founder from './sections/Founder';
import Hero from './sections/Hero';
import Offers from './sections/Offers';
import Platforms from './sections/Platforms';
import Process from './sections/Process';
import Projects from './sections/Projects';
import Services from './sections/Services';
import WhyChoose from './sections/WhyChoose';

export default function App() {
  useCinematic();
  return (
    <>
      {/* Key out the navy canvas without changing the supplied artwork. */}
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        <defs>
          <filter id="porvaxen-ink" colorInterpolationFilters="sRGB">
            <feColorMatrix values="1 0 0 0 0
                                   0 1.04 0 0 0
                                   0 0 1.12 0 0
                                   1.6 0 0 0 -0.08" />
          </filter>
        </defs>
      </svg>
      <div className="progress" aria-hidden="true" />
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Offers />
        <Services />
        <Projects />
        <Founder />
        <About />
        <Platforms />
        <Process />
        <WhyChoose />
        <CallToAction />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
