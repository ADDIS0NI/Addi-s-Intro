import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { scrollToTarget, lockScroll } from '../lib/scroll';
import { useISTClock } from '../lib/hooks';
import { profile } from '../data/profile';
import './Nav.css';

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#lab', label: 'Lab' },
  { href: '#stack', label: 'Stack' },
  { href: '#journey', label: 'Journey' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  const bar = useRef(null);
  const menu = useRef(null);
  const menuTl = useRef(null);
  const [open, setOpen] = useState(false);
  const time = useISTClock();

  // Hide on scroll down, show on scroll up.
  useGSAP(() => {
    const hide = gsap.to(bar.current, { yPercent: -110, duration: 0.45, ease: 'power3.out', paused: true });
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate(self) {
        if (self.scroll() > 160 && self.direction === 1) hide.play();
        else if (self.direction === -1) hide.reverse();
      },
    });
  });

  // Full-screen menu for small screens.
  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      menuTl.current = gsap
        .timeline({ paused: true })
        .set(menu.current, { autoAlpha: 1 })
        .fromTo(
          menu.current,
          { clipPath: 'circle(0% at 100% 0%)' },
          { clipPath: 'circle(150% at 100% 0%)', duration: reduce ? 0.01 : 0.9, ease: 'expo.inOut' },
        )
        .from('.menu-link-inner', { yPercent: 110, duration: reduce ? 0.01 : 0.8, ease: 'expo.out', stagger: 0.06 }, '-=0.45')
        .from('.menu-foot', { autoAlpha: 0, y: 12, duration: 0.5 }, '-=0.5');
      gsap.set(menu.current, { autoAlpha: 0 });
    },
    { scope: menu },
  );

  const wasOpen = useRef(false);
  useEffect(() => {
    const tl = menuTl.current;
    if (tl) {
      if (open) tl.timeScale(1).play();
      else tl.timeScale(1.6).reverse();
    }
    // Only touch the scroll lock when the menu actually opens or closes.
    if (open) lockScroll(true);
    else if (wasOpen.current) lockScroll(false);
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    // Let the menu start closing before the page moves.
    setTimeout(() => scrollToTarget(href), open ? 350 : 0);
  };

  return (
    <>
      <header className="nav" ref={bar}>
        <div className="nav-inner">
          <a href="#top" className="nav-brand" onClick={(e) => go(e, 0)} aria-label="Aditya Soni, back to top">
            <span className="nav-mark" aria-hidden="true">
              AS
            </span>
            <span className="nav-name">Aditya Soni</span>
          </a>

          <nav className="nav-links" aria-label="Sections">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)}>
                <span className="nav-link-roll" data-text={l.label}>
                  {l.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="nav-meta">
            {profile.availability && (
              <span className="nav-status">
                <i aria-hidden="true" />
                {profile.availability}
              </span>
            )}
            <span className="nav-time mono" title="Local time in India">
              {time} IST
            </span>
          </div>

          <button
            type="button"
            className={`nav-toggle${open ? ' is-open' : ''}`}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <i aria-hidden="true" />
            <i aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="menu on-ink" id="site-menu" ref={menu} aria-hidden={!open}>
        <nav className="menu-links" aria-label="Sections">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="menu-link" onClick={(e) => go(e, l.href)} tabIndex={open ? 0 : -1}>
              <span className="menu-link-inner">{l.label}</span>
            </a>
          ))}
        </nav>
        <div className="menu-foot">
          <a href={`mailto:${profile.email}`} tabIndex={open ? 0 : -1}>
            {profile.email}
          </a>
          <span className="mono">{time} IST</span>
        </div>
      </div>
    </>
  );
}
