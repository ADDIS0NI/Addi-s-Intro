import { useEffect, useState } from 'react';
import { ScrollTrigger } from './lib/gsap';
import { initScroll, destroyScroll, lockScroll } from './lib/scroll';
import Preloader from './components/Preloader.jsx';
import Cursor from './components/Cursor.jsx';
import FeedStrips from './components/FeedStrips.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Manifesto from './components/Manifesto.jsx';
import Ledger from './components/Ledger.jsx';
import Architecture from './components/Architecture.jsx';
import Projects from './components/Projects.jsx';
import DuplicateLab from './components/DuplicateLab.jsx';
import Skills from './components/Skills.jsx';
import Journey from './components/Journey.jsx';
import Contact from './components/Contact.jsx';
import { marqueeItems } from './data/profile';

export default function App() {
  // `revealed` starts the hero animation, `loaderGone` removes the preloader.
  const [revealed, setRevealed] = useState(false);
  const [loaderGone, setLoaderGone] = useState(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    initScroll();
    lockScroll(true);
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    return () => {
      window.removeEventListener('load', refresh);
      destroyScroll();
    };
  }, []);

  useEffect(() => {
    if (revealed) {
      lockScroll(false);
      ScrollTrigger.refresh();
    }
  }, [revealed]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {!loaderGone && <Preloader onReveal={() => setRevealed(true)} onDone={() => setLoaderGone(true)} />}
      <Cursor />
      <FeedStrips />
      <Nav />
      <main id="main">
        <Hero ready={revealed} />
        <Marquee items={marqueeItems} />
        <Manifesto />
        <Ledger />
        <Architecture />
        <Projects />
        <DuplicateLab />
        <Skills />
        <Journey />
      </main>
      <Contact />
    </>
  );
}
