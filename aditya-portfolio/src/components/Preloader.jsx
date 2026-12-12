import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import './Preloader.css';

// Opens the site like a transport being imported into production.
export default function Preloader({ onReveal, onDone }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const count = root.current.querySelector('.pre-count');
      const reveal = () => onReveal?.();
      const done = () => onDone?.();

      if (prefersReducedMotion()) {
        gsap.to(root.current, { autoAlpha: 0, duration: 0.3, delay: 0.2, onStart: reveal, onComplete: done });
        return;
      }

      let seen = false;
      try {
        seen = sessionStorage.getItem('as-portfolio-seen') === '1';
        sessionStorage.setItem('as-portfolio-seen', '1');
      } catch {
        seen = false;
      }

      const load = seen ? 0.8 : 2.2;
      const progress = { value: 0 };

      gsap
        .timeline()
        .from('.pre-line', { yPercent: 115, duration: 0.8, ease: 'expo.out', stagger: 0.06 })
        .to(
          progress,
          {
            value: 100,
            duration: load,
            ease: 'power3.inOut',
            onUpdate: () => {
              const n = Math.round(progress.value);
              count.textContent = String(n).padStart(3, '0');
              count.style.setProperty('--wdth', 62 + n * 0.6);
            },
          },
          0.15,
        )
        .to('.pre-bar-fill', { scaleX: 1, duration: load, ease: 'power3.inOut' }, 0.15)
        .to(
          '.pre-status',
          {
            duration: load * 0.9,
            scrambleText: { text: 'Imported into PRD', chars: 'ABCDEFGHJKLMNPRSTUVWXYZ0123456789', speed: 0.45 },
          },
          0.3,
        )
        .to('.pre-line', { yPercent: -115, duration: 0.55, ease: 'power3.in', stagger: 0.03 }, '+=0.2')
        .add(reveal, '-=0.15')
        .to(root.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.05, ease: 'expo.inOut' }, '<')
        .add(done);
    },
    { scope: root },
  );

  return (
    <div className="preloader on-ink" ref={root} aria-hidden="true">
      <div className="pre-row">
        <span className="pre-mask">
          <span className="pre-line">Aditya Soni</span>
        </span>
        <span className="pre-mask">
          <span className="pre-line">Portfolio, {new Date().getFullYear()}</span>
        </span>
      </div>

      <div className="pre-row pre-row-bottom">
        <span className="pre-mask">
          <span className="pre-line pre-status mono">Importing transport ASK900042</span>
        </span>
        <span className="pre-mask">
          <span className="pre-line pre-count">000</span>
        </span>
      </div>

      <div className="pre-bar">
        <div className="pre-bar-fill" />
      </div>
    </div>
  );
}
