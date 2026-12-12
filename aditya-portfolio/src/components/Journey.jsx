import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { journey, recognition } from '../data/profile';
import SplitHeading from './SplitHeading.jsx';
import './Journey.css';

// Newest first. The spine draws down as you read, and each date prints in.
export default function Journey() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        '.jr-line-fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.jr', start: 'top 65%', end: 'bottom 65%', scrub: true },
        },
      );

      gsap.utils.toArray('.jr-item', root.current).forEach((item) => {
        const when = item.querySelector('.jr-when');
        const tl = gsap.timeline({ scrollTrigger: { trigger: item, start: 'top 72%', once: true } });
        tl.from(item.querySelector('.jr-dot'), { scale: 0, duration: 0.5, ease: 'back.out(3)' })
          .to(
            when,
            { duration: 1, scrambleText: { text: when.textContent, chars: '0123456789', revealDelay: 0.25, speed: 0.5 }, ease: 'none' },
            0,
          )
          .from(item.querySelectorAll('.jr-reveal'), { autoAlpha: 0, x: 30, duration: 0.9, ease: 'expo.out', stagger: 0.08 }, 0.1);
      });

      gsap.from('.recog-item', {
        autoAlpha: 0,
        y: 24,
        duration: 0.8,
        ease: 'expo.out',
        stagger: 0.07,
        scrollTrigger: { trigger: '.recog', start: 'top 80%', once: true },
      });
    },
    { scope: root },
  );

  return (
    <section className="journey section" id="journey" ref={root} aria-labelledby="journey-title">
      <div className="wrap">
        <SplitHeading id="journey-title">Where I&rsquo;ve worked and studied</SplitHeading>

        <div className="jr-wrap">
          <span className="jr-line" aria-hidden="true">
            <span className="jr-line-fill" />
          </span>
          <ol className="jr">
            {journey.map((j) => (
              <li className="jr-item" key={j.title}>
                <span className="jr-dot" aria-hidden="true" />
                <p className="jr-when">{j.when}</p>
                <div className="jr-main">
                  <h3 className="jr-title jr-reveal">{j.title}</h3>
                  <p className="jr-org jr-reveal">{j.org}</p>
                  <ul className="jr-points jr-reveal">
                    {j.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="recog">
          <h3 className="h-sub">Also on the record</h3>
          <ul className="recog-list">
            {recognition.map((r) => (
              <li className="recog-item" key={r.what}>
                <span className="recog-what">{r.what}</span>
                <span className="recog-detail">{r.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
