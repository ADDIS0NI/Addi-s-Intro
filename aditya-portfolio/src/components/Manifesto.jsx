import { useRef } from 'react';
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { manifesto, manifestoAside } from '../data/profile';
import './Manifesto.css';

// The paragraph inks in word by word as you scroll through it.
export default function Manifesto() {
  const root = useRef(null);
  const text = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return undefined;
      const split = SplitText.create(text.current, { type: 'words', wordsClass: 'mw' });
      gsap.fromTo(
        split.words,
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: text.current, start: 'top 78%', end: 'bottom 45%', scrub: true },
        },
      );
      gsap.from('.manifesto-aside', {
        autoAlpha: 0,
        y: 24,
        duration: 1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.manifesto-aside', start: 'top 90%', once: true },
      });
      return () => split.revert();
    },
    { scope: root },
  );

  return (
    <section className="manifesto section" ref={root} aria-label="About">
      <div className="wrap manifesto-grid">
        <p className="manifesto-text" ref={text}>
          {manifesto}
        </p>
        <p className="manifesto-aside body-text">{manifestoAside}</p>
      </div>
    </section>
  );
}
