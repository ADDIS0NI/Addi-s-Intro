import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';
import { architectureSteps } from '../data/profile';
import SplitHeading from './SplitHeading.jsx';
import './Architecture.css';

const W = 170;
const H = 76;

const NODES = [
  { id: 'user', x: 10, y: 222, label: 'Business user', sub: 'Signs in with SAP IAS' },
  { id: 'wz', x: 210, y: 222, label: 'Build Work Zone', sub: 'BTP launchpad' },
  { id: 'ui5', x: 410, y: 222, label: 'SAPUI5 app', sub: 'MVC, Fiori design' },
  { id: 'cap', x: 610, y: 222, label: 'SAP CAP service', sub: 'Rules and approvals' },
  { id: 's4', x: 810, y: 222, label: 'S/4HANA', sub: 'OData via RAP, ABAP' },
  { id: 'dup', x: 610, y: 50, label: 'Duplicate check', sub: 'Trigram + DP, 120k rows' },
  { id: 'ai', x: 410, y: 400, label: 'AI insights', sub: 'Dashboards and chatbot' },
];

// One continuous route through every node, so a single packet can travel it.
const ROUTE = 'M95 260 H695 V88 V260 H895 V438 H95 V260';
const ROUTE_LENGTH = 2300;
// Where each node sits along the route, as a share of its length.
const AT = { user: 0, wz: 200, ui5: 400, cap: 600, dup: 772, s4: 1144, ai: 1722 };
// The route position where each step's caption takes over.
const STEP_AT = [0, 400, 600, 1144, 1722];
const T = 10; // timeline length
const at = (px) => (px / ROUTE_LENGTH) * T;

export default function Architecture() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(`${MQ.desktop} and ${MQ.motion}`, () => {
        // The dark panel widens to full bleed as it arrives.
        gsap.fromTo(
          root.current,
          { clipPath: 'inset(0% 4% 0% 4% round 32px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0px)',
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top top', scrub: true },
          },
        );

        const steps = gsap.utils.toArray('.arch-step', root.current);
        gsap.set(steps.slice(1), { autoAlpha: 0, y: 18 });

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: '.arch-pin',
            start: 'top top',
            end: '+=260%',
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
          },
        });

        tl.fromTo('.arch-route-live', { drawSVG: '0%' }, { drawSVG: '100%', duration: T }, 0)
          .fromTo('.arch-packet', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 0)
          .to(
            '.arch-packet',
            {
              duration: T,
              motionPath: { path: '.arch-route-live', align: '.arch-route-live', alignOrigin: [0.5, 0.5] },
            },
            0,
          )
          .to('.arch-progress-fill', { scaleX: 1, duration: T }, 0);

        Object.entries(AT).forEach(([id, px]) => {
          tl.to(`[data-node="${id}"] .arch-node-box`, { fill: '#2b36d9', stroke: '#2b36d9', duration: 0.25 }, at(px))
            .to(`[data-node="${id}"] .arch-node-label`, { fill: '#ffffff', duration: 0.25 }, at(px))
            .to(`[data-node="${id}"] .arch-node-sub`, { fill: '#dfe2ff', duration: 0.25 }, at(px));
        });

        STEP_AT.forEach((px, i) => {
          if (i === 0) return;
          tl.to(steps[i - 1], { autoAlpha: 0, y: -18, duration: 0.3 }, at(px)).to(
            steps[i],
            { autoAlpha: 1, y: 0, duration: 0.3 },
            at(px) + 0.15,
          );
        });
      });

      mm.add(`(max-width: 1023px) and ${MQ.motion}`, () => {
        gsap.fromTo(
          '.arch-list-line-fill',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: '.arch-list-wrap', start: 'top 70%', end: 'bottom 60%', scrub: true },
          },
        );
        gsap.utils.toArray('.arch-list-item', root.current).forEach((item) => {
          gsap.from(item, {
            autoAlpha: 0,
            x: 24,
            duration: 0.8,
            ease: 'expo.out',
            scrollTrigger: { trigger: item, start: 'top 82%', once: true },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section className="arch on-ink" ref={root} aria-labelledby="arch-title">
      <div className="arch-pin">
        <div className="wrap arch-inner">
          <div className="arch-text">
            <SplitHeading id="arch-title" className="h-section arch-title">
              How a request moves through my stack
            </SplitHeading>

            <div className="arch-steps" aria-live="polite">
              {architectureSteps.map((s, i) => (
                <div className="arch-step" key={s.title}>
                  <span className="arch-step-num mono">
                    {String(i + 1).padStart(2, '0')} of {String(architectureSteps.length).padStart(2, '0')}
                  </span>
                  <h3 className="h-sub">{s.title}</h3>
                  <p className="body-text">{s.text}</p>
                </div>
              ))}
            </div>

            <div className="arch-progress" aria-hidden="true">
              <span className="arch-progress-fill" />
            </div>
          </div>

          <figure className="arch-diagram" aria-label="Diagram: a business user signs in through SAP IAS and Build Work Zone, a SAPUI5 app sends the request to a SAP CAP service, which runs a duplicate check, then posts to S/4HANA. AI dashboards and a chatbot read the result back to the user.">
            <svg viewBox="0 0 1000 500" role="presentation">
              <path className="arch-route-base" d={ROUTE} />
              <path className="arch-route-live" d={ROUTE} />
              {NODES.map((n) => (
                <g key={n.id} data-node={n.id} transform={`translate(${n.x} ${n.y})`}>
                  <rect className="arch-node-box" width={W} height={H} rx="14" />
                  <text className="arch-node-label" x="16" y="33">
                    {n.label}
                  </text>
                  <text className="arch-node-sub" x="16" y="55">
                    {n.sub}
                  </text>
                </g>
              ))}
              <g className="arch-packet">
                <circle r="16" className="arch-packet-halo" />
                <circle r="7" className="arch-packet-core" />
              </g>
            </svg>
          </figure>

          <div className="arch-list-wrap">
            <span className="arch-list-line" aria-hidden="true">
              <span className="arch-list-line-fill" />
            </span>
            <ol className="arch-list">
              {architectureSteps.map((s, i) => (
                <li className="arch-list-item" key={s.title}>
                  <span className="arch-step-num mono">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="h-sub">{s.title}</h3>
                  <p className="body-text">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
