import { gsap } from '../../lib/gsap';
import VisualFrame from './VisualFrame.jsx';
import { useLoop } from './useLoop';

const ROUTE = 'M36 150 C 90 40, 170 40, 200 96 S 300 168, 340 70 S 410 30, 430 52';
const STOPS = [
  [36, 150],
  [200, 96],
  [340, 70],
  [430, 52],
];
const DOCS = ['Delivery challan.pdf', 'Fuel receipt.jpg', 'Proof of delivery.pdf'];

// A van runs its route; documents land in SAP DMS; management signs off.
export default function VanVisual() {
  const root = useLoop(
    () => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2, defaults: { ease: 'expo.out' } });
      tl.set('.van-route-live', { drawSVG: '0%' })
        .set('.van-stop', { scale: 0.4, transformOrigin: '50% 50%', fill: '#c6d0c1' })
        .set('.van-doc', { autoAlpha: 0, x: 16 })
        .set('.van-review .st', { yPercent: 0 })
        .to('.van-route-live', { drawSVG: '100%', duration: 3.2, ease: 'power1.inOut' })
        .to(
          '.van-truck',
          {
            duration: 3.2,
            ease: 'power1.inOut',
            motionPath: { path: '.van-route-base', align: '.van-route-base', alignOrigin: [0.5, 0.5], autoRotate: true },
          },
          '<',
        )
        .to('.van-stop', { scale: 1, fill: '#2b36d9', duration: 0.4, stagger: 1.0 }, '<')
        .to('.van-doc', { autoAlpha: 1, x: 0, duration: 0.6, stagger: 0.9 }, '<0.5')
        .to('.van-review .st', { yPercent: -50, duration: 0.5 }, '+=0.4')
        .to('.van-body', { autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, '+=2.4')
        .set('.van-body', { autoAlpha: 1 });
      return tl;
    },
    () => {
      gsap.set('.van-stop', { fill: '#2b36d9' });
      gsap.set('.van-review .st', { yPercent: -50 });
      gsap.set('.van-truck', { x: 430, y: 52 });
    },
  );

  return (
    <div ref={root}>
      <VisualFrame title="Van operations" meta="Trip VN-0142">
        <div className="van-body">
          <svg className="van-map" viewBox="0 0 466 190" aria-hidden="true">
            <path className="van-route-base" d={ROUTE} />
            <path className="van-route-live" d={ROUTE} />
            {STOPS.map(([x, y]) => (
              <circle key={`${x}-${y}`} className="van-stop" cx={x} cy={y} r="7" />
            ))}
            <g className="van-truck" transform="translate(36 150)">
              <rect x="-15" y="-8" width="30" height="16" rx="4" />
              <rect className="van-cab" x="7" y="-6" width="7" height="12" rx="2" />
            </g>
          </svg>

          <div className="van-panel">
            <ul className="van-docs">
              {DOCS.map((d) => (
                <li className="van-doc" key={d}>
                  <span className="van-doc-icon" aria-hidden="true" />
                  <span className="van-doc-name">{d}</span>
                  <span className="van-doc-meta">Saved to SAP DMS</span>
                </li>
              ))}
            </ul>
            <div className="van-review">
              <span className="v-label">Management review</span>
              <span className="vchip-clip">
                <span className="st">
                  <span className="vchip vchip-pending">Waiting</span>
                  <span className="vchip vchip-ok">Validated</span>
                </span>
              </span>
            </div>
          </div>
        </div>
      </VisualFrame>
    </div>
  );
}
