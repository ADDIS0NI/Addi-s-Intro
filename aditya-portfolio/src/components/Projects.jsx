import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';
import { projects } from '../data/projects';
import { profile } from '../data/profile';
import Chars from './Chars.jsx';
import Magnetic from './Magnetic.jsx';
import MdmVisual from './visuals/MdmVisual.jsx';
import VanVisual from './visuals/VanVisual.jsx';
import DriveVisual from './visuals/DriveVisual.jsx';
import MailVisual from './visuals/MailVisual.jsx';
import './Projects.css';

const VISUALS = { mdm: MdmVisual, van: VanVisual, drive: DriveVisual, mail: MailVisual };

// On desktop the section pins and the projects slide past sideways.
// On phones they stack.
export default function Projects() {
  const root = useRef(null);
  const track = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(`${MQ.desktop} and ${MQ.motion}`, () => {
        const distance = () => track.current.scrollWidth - window.innerWidth;

        const slide = gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.work-pin',
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        gsap.to('.work-progress-fill', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.work-pin', start: 'top top', end: () => `+=${distance()}`, scrub: true },
        });

        gsap.utils.toArray('.pp', root.current).forEach((panel) => {
          const chars = panel.querySelectorAll('.pc');
          gsap.from(chars, {
            yPercent: 115,
            duration: 1,
            ease: 'expo.out',
            stagger: 0.018,
            scrollTrigger: { trigger: panel, containerAnimation: slide, start: 'left 72%', toggleActions: 'play none none reverse' },
          });
          gsap.from(panel.querySelectorAll('.pp-reveal'), {
            autoAlpha: 0,
            y: 30,
            duration: 0.9,
            ease: 'expo.out',
            stagger: 0.07,
            scrollTrigger: { trigger: panel, containerAnimation: slide, start: 'left 62%', toggleActions: 'play none none reverse' },
          });
          gsap.fromTo(
            panel.querySelector('.pp-visual'),
            { xPercent: 10, rotate: 1.5 },
            {
              xPercent: -6,
              rotate: -1,
              ease: 'none',
              scrollTrigger: { trigger: panel, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true },
            },
          );
        });

        gsap.from('.work-intro-title .pc', {
          yPercent: 115,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.03,
          scrollTrigger: { trigger: '.work-pin', start: 'top 70%', once: true },
        });
      });

      mm.add(`(max-width: 1023px) and ${MQ.motion}`, () => {
        gsap.from('.work-intro-title .pc', {
          yPercent: 115,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.03,
          scrollTrigger: { trigger: '.work-intro', start: 'top 80%', once: true },
        });
        gsap.utils.toArray('.pp', root.current).forEach((panel) => {
          // The preview rises and settles as it comes into view.
          gsap.from(panel.querySelector('.pp-visual'), {
            y: 48,
            scale: 0.94,
            rotate: -1.5,
            autoAlpha: 0,
            duration: 1.2,
            ease: 'expo.out',
            scrollTrigger: { trigger: panel, start: 'top 88%', once: true },
          });
          gsap.from(panel.querySelectorAll('.pc'), {
            yPercent: 115,
            duration: 1,
            ease: 'expo.out',
            stagger: 0.015,
            scrollTrigger: { trigger: panel, start: 'top 80%', once: true },
          });
          gsap.from(panel.querySelectorAll('.pp-reveal'), {
            autoAlpha: 0,
            y: 24,
            duration: 0.8,
            ease: 'expo.out',
            stagger: 0.06,
            scrollTrigger: { trigger: panel, start: 'top 75%', once: true },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section className="work" id="work" ref={root} aria-labelledby="work-title">
      <div className="work-pin">
        <div className="work-track" ref={track}>
          <div className="work-panel work-intro">
            <h2 className="h-section work-intro-title" id="work-title" aria-label="Selected work">
              <Chars text="Selected" charClass="pc" />
              <br />
              <Chars text="work" charClass="pc" />
            </h2>
            <p className="body-text">
              Two SAP BTP systems running in production at Solar Industries, and two full-stack apps I built on my own.
            </p>
            <p className="work-hint" aria-hidden="true">
              <span className="work-hint-line" />
              Keep scrolling
            </p>
          </div>

          {projects.map((p) => {
            const Visual = VISUALS[p.visual];
            return (
              <article className="work-panel pp" key={p.id} aria-labelledby={`pp-${p.id}`}>
                <div className="pp-text">
                  <p className="pp-context pp-reveal">{p.context}</p>
                  <h3 className="pp-title" id={`pp-${p.id}`} aria-label={p.title}>
                    <Chars text={p.title} charClass="pc" />
                  </h3>
                  <p className="pp-summary pp-reveal">{p.summary}</p>
                  <ul className="pp-points pp-reveal">
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <ul className="pp-stack pp-reveal" aria-label="Built with">
                    {p.stack.map((s) => (
                      <li className="tag" key={s}>
                        {s}
                      </li>
                    ))}
                  </ul>
                  {p.link && (
                    <div className="pp-reveal pp-link">
                      <Magnetic>
                        <a className="btn" href={p.link} target="_blank" rel="noreferrer">
                          Visit the live app
                        </a>
                      </Magnetic>
                    </div>
                  )}
                </div>
                <div className="pp-visual" aria-hidden="true">
                  <Visual />
                </div>
              </article>
            );
          })}

          <div className="work-panel work-end">
            <p className="h-section">There&rsquo;s more to show.</p>
            <p className="body-text">
              The Customer Master and Material Inspection apps are internal to Solar Industries, so I walk through them in
              interviews instead.
            </p>
            {profile.links.github && (
              <Magnetic>
                <a className="btn btn-primary" href={profile.links.github} target="_blank" rel="noreferrer">
                  See my GitHub
                </a>
              </Magnetic>
            )}
          </div>
        </div>
        <div className="work-progress" aria-hidden="true">
          <span className="work-progress-fill" />
        </div>
      </div>
    </section>
  );
}
