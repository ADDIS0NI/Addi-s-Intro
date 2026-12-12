import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap';
import './Marquee.css';

// An endless band of the stack. It speeds up and leans with scroll velocity,
// and flips direction when you scroll back up.
export default function Marquee({ items, tone = 'paper' }) {
  const root = useRef(null);
  const track = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return undefined;
      const el = track.current;
      let half = el.scrollWidth / 2;
      let x = 0;
      let dir = -1;
      let boost = 0;
      let idle = 0;
      const setX = gsap.quickSetter(el, 'x', 'px');
      const skewTo = gsap.quickTo(el, 'skewX', { duration: 0.5, ease: 'power3' });

      const tick = (time, delta) => {
        x += dir * (0.055 + boost) * delta;
        x = gsap.utils.wrap(-half, 0, x);
        setX(x);
        boost *= 0.93;
      };
      gsap.ticker.add(tick);

      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onRefresh: () => {
          half = el.scrollWidth / 2;
        },
        onUpdate: (self) => {
          const v = self.getVelocity();
          dir = self.direction === 1 ? -1 : 1;
          boost = Math.min(Math.abs(v) / 5000, 0.9);
          skewTo(gsap.utils.clamp(-10, 10, v / -260));
          clearTimeout(idle);
          idle = setTimeout(() => skewTo(0), 140);
        },
      });

      return () => {
        clearTimeout(idle);
        gsap.ticker.remove(tick);
      };
    },
    { scope: root },
  );

  const row = items.map((item, i) => (
    <span className={`mq-item ${i % 2 ? 'mq-wide' : 'mq-narrow'}`} key={`${item}-${i}`}>
      {item}
      <i className="mq-sep" aria-hidden="true" />
    </span>
  ));

  return (
    <div className={`marquee marquee-${tone}`} ref={root} aria-label={`Stack: ${items.join(', ')}`} role="img">
      <div className="mq-track" ref={track} aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  );
}
