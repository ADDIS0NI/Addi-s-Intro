import { useEffect, useRef } from 'react';
import { gsap, hasFinePointer } from '../lib/gsap';
import './Cursor.css';

const INTERACTIVE = '[data-cursor], a, button, input, label, select, [role="button"]';

// A dot that tracks the pointer and a ring that trails it.
// Any element with data-cursor="Label" shows that label inside the ring.
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const ringInner = useRef(null);
  const label = useRef(null);

  useEffect(() => {
    if (!hasFinePointer()) return undefined;
    const html = document.documentElement;
    html.classList.add('has-cursor');

    gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50, autoAlpha: 0 });
    const dotX = gsap.quickTo(dot.current, 'x', { duration: 0.1, ease: 'power3' });
    const dotY = gsap.quickTo(dot.current, 'y', { duration: 0.1, ease: 'power3' });
    const ringX = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' });
    const ringY = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' });

    let shown = false;
    let current = null;

    const move = (e) => {
      if (!shown) {
        shown = true;
        gsap.set([dot.current, ring.current], { x: e.clientX, y: e.clientY });
        gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.3 });
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const over = (e) => {
      const target = e.target instanceof Element ? e.target.closest(INTERACTIVE) : null;
      if (target === current) return;
      current = target;
      const text = target?.getAttribute('data-cursor') || '';
      label.current.textContent = text;
      ring.current.classList.toggle('has-label', Boolean(text));
      ring.current.classList.toggle('is-hover', Boolean(target));
      gsap.to(ringInner.current, {
        scale: text ? 2.4 : target ? 1.55 : 1,
        duration: 0.5,
        ease: 'expo.out',
      });
      gsap.to(dot.current, { scale: target ? 0 : 1, duration: 0.25 });
    };

    const down = () => gsap.to(ringInner.current, { scale: '-=0.25', duration: 0.15, ease: 'power2.out' });
    const up = () => {
      const text = label.current.textContent;
      gsap.to(ringInner.current, { scale: text ? 2.4 : current ? 1.55 : 1, duration: 0.4, ease: 'expo.out' });
    };
    const leave = () => {
      shown = false;
      gsap.to([dot.current, ring.current], { autoAlpha: 0, duration: 0.25 });
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over);
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    html.addEventListener('pointerleave', leave);

    return () => {
      html.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      html.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div className="cursor" aria-hidden="true">
      <div className="cursor-dot" ref={dot} />
      <div className="cursor-ring" ref={ring}>
        <div className="cursor-ring-inner" ref={ringInner} />
        <span className="cursor-label" ref={label} />
      </div>
    </div>
  );
}
