import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion, hasFinePointer } from '../lib/gsap';
import { scrollToTarget } from '../lib/scroll';
import { profile, intro } from '../data/profile';
import Chars from './Chars.jsx';
import Magnetic from './Magnetic.jsx';
import RecordCard from './RecordCard.jsx';
import './Hero.css';

const REST = { wdth: 112, wght: 820 };

export default function Hero({ ready }) {
  const root = useRef(null);
  const name = useRef(null);

  // Hide everything until the preloader lifts.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.set('.hc', { yPercent: 118, '--wdth': 62, '--wght': 300 });
      gsap.set('.hero-reveal', { autoAlpha: 0, y: 28 });
    },
    { scope: root },
  );

  useGSAP(
    () => {
      if (!ready) return undefined;
      const chars = gsap.utils.toArray('.hc', root.current);

      if (prefersReducedMotion()) {
        gsap.set(chars, { yPercent: 0, '--wdth': REST.wdth, '--wght': REST.wght });
        gsap.set('.hero-reveal', { autoAlpha: 1, y: 0 });
        return undefined;
      }

      let introDone = false;
      gsap
        .timeline({ onComplete: () => (introDone = true) })
        .to(chars, { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: 0.05 })
        .to(
          chars,
          { '--wdth': REST.wdth, '--wght': REST.wght, duration: 1.5, ease: 'power3.inOut', stagger: 0.045 },
          0.2,
        )
        .to('.hero-reveal', { autoAlpha: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08 }, 0.65);

      // Scrolling away squeezes the name narrow and lifts it.
      gsap.to(name.current, {
        '--squeeze': 0.6,
        yPercent: -14,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero-card', {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });

      // Letters near the pointer stretch wider and heavier.
      if (!hasFinePointer()) return undefined;
      let frame = 0;
      let px = 0;
      let py = 0;
      const update = () => {
        frame = 0;
        chars.forEach((c) => {
          const r = c.getBoundingClientRect();
          const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
          const t = Math.max(0, 1 - d / 360);
          gsap.to(c, {
            '--wdth': REST.wdth + t * 13,
            '--wght': REST.wght + t * 80,
            duration: 0.6,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        });
      };
      const move = (e) => {
        if (!introDone) return;
        px = e.clientX;
        py = e.clientY;
        if (!frame) frame = requestAnimationFrame(update);
      };
      const leave = () => {
        if (!introDone) return;
        gsap.to(chars, { '--wdth': REST.wdth, '--wght': REST.wght, duration: 0.9, ease: 'power3.out', overwrite: 'auto' });
      };
      const el = name.current;
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      return () => {
        cancelAnimationFrame(frame);
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
      };
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <section className="hero" ref={root} id="top">
      <div className="wrap">
        <h1 className="hero-name" ref={name} aria-label={profile.name}>
          <span className="hero-line">
            <Chars text={profile.first} charClass="hc" />
          </span>
          <span className="hero-line hero-line-2">
            <Chars text={profile.last} charClass="hc" />
          </span>
        </h1>

        <div className="hero-body">
          <div className="hero-copy">
            <p className="hero-role hero-reveal">
              {profile.role} at {profile.company.replace(' India Ltd', '')}
            </p>
            <p className="lede hero-reveal">{intro}</p>
            <div className="hero-cta hero-reveal">
              <Magnetic>
                <a
                  className="btn btn-primary"
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget('#work');
                  }}
                >
                  See my work
                </a>
              </Magnetic>
              <Magnetic>
                <a className="btn" href={`mailto:${profile.email}`}>
                  Email me
                </a>
              </Magnetic>
            </div>
            <div className="hero-scroll hero-reveal" aria-hidden="true">
              <span className="hero-scroll-line" />
              Scroll to read the record
            </div>
          </div>

          <div className="hero-card">
            <RecordCard play={ready} />
          </div>
        </div>
      </div>
    </section>
  );
}
