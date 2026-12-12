import { useRef, useState } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { scrollToTarget } from '../lib/scroll';
import { useISTClock } from '../lib/hooks';
import { profile } from '../data/profile';
import Chars from './Chars.jsx';
import Magnetic from './Magnetic.jsx';
import './Contact.css';

export default function Contact() {
  const root = useRef(null);
  const email = useRef(null);
  const [copied, setCopied] = useState(false);
  const time = useISTClock();
  const { links } = profile;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from('.contact-inner', {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 15%', scrub: true },
      });
      gsap.from('.cc', {
        yPercent: 118,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.025,
        scrollTrigger: { trigger: '.contact-title', start: 'top 80%', once: true },
      });
      gsap.from('.contact-reveal', {
        autoAlpha: 0,
        y: 24,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.contact-title', start: 'top 60%', once: true },
      });
      // The closing signature widens as you reach the very bottom.
      gsap.fromTo(
        '.contact-giant',
        { '--wdth': 62, '--wght': 300 },
        {
          '--wdth': 125,
          '--wght': 900,
          ease: 'none',
          scrollTrigger: { trigger: '.contact-giant', start: 'top bottom', end: 'bottom bottom', scrub: true },
        },
      );
    },
    { scope: root },
  );

  const scrambleEmail = () => {
    if (prefersReducedMotion()) return;
    gsap.to(email.current, {
      duration: 0.7,
      scrambleText: { text: profile.email, chars: 'abcdefghijklmnopqrstuvwxyz@.', speed: 0.8 },
      overwrite: true,
    });
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer className="contact on-ink" id="contact" ref={root} aria-labelledby="contact-title">
      <div className="wrap contact-inner">
        <h2 className="contact-title" id="contact-title" aria-label="Building on SAP BTP? Let's talk.">
          <span className="contact-line">
            <Chars text="Building on" charClass="cc" />
          </span>
          <span className="contact-line contact-line-indent">
            <Chars text="SAP BTP?" charClass="cc" />
          </span>
          <span className="contact-line">
            <Chars text="Let's talk." charClass="cc" />
          </span>
        </h2>

        <div className="contact-body">
          <a
            className="contact-email contact-reveal"
            href={`mailto:${profile.email}`}
            ref={email}
            onMouseEnter={scrambleEmail}
            onFocus={scrambleEmail}
            data-cursor="Write"
          >
            {profile.email}
          </a>

          <div className="contact-actions contact-reveal">
            <Magnetic>
              <button type="button" className="btn btn-primary" onClick={copy} aria-live="polite">
                {copied ? 'Email copied' : 'Copy email'}
              </button>
            </Magnetic>
            <Magnetic>
              <a className="btn" href={profile.phoneHref}>
                Call {profile.phoneLabel}
              </a>
            </Magnetic>
            {links.linkedin && (
              <Magnetic>
                <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </Magnetic>
            )}
            {links.github && (
              <Magnetic>
                <a className="btn" href={links.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </Magnetic>
            )}
            {links.resume && (
              <Magnetic>
                <a className="btn" href={links.resume} download>
                  Download resume
                </a>
              </Magnetic>
            )}
          </div>
        </div>

        <div className="contact-foot">
          <span>&copy; {new Date().getFullYear()} {profile.name}</span>
          <span>Built with React, GSAP and Lenis</span>
          <span className="mono">{time} IST</span>
          <button type="button" className="contact-top" onClick={() => scrollToTarget(0, { duration: 2 })}>
            Back to top
          </button>
        </div>
      </div>

      <div className="contact-giant" aria-hidden="true">
        {profile.name}
      </div>
    </footer>
  );
}
