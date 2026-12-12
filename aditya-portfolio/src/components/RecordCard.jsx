import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion, hasFinePointer } from '../lib/gsap';
import { recordFields } from '../data/profile';

const SCRAMBLE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/';

// The hero's live record: fields fill in, the duplicate check runs,
// the request is approved and stamped, then it travels DEV to QAS to PRD.
export default function RecordCard({ play }) {
  const root = useRef(null);

  // Starting state, set before the preloader lifts.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.set(root.current, { clipPath: 'inset(0% 0% 100% 0%)' });
      gsap.set('.stamp, .record-check-result', { autoAlpha: 0 });
    },
    { scope: root },
  );

  useGSAP(
    () => {
      if (!play) return undefined;
      const card = root.current;
      const values = gsap.utils.toArray('.record-value', card);
      const countEl = card.querySelector('.record-check-count');
      const nodes = gsap.utils.toArray('.tp-node', card);
      const links = gsap.utils.toArray('.tp-link-fill', card);
      const done = { backgroundColor: '#2b36d9', borderColor: '#2b36d9', color: '#ffffff', duration: 0.3 };

      if (prefersReducedMotion()) {
        values.forEach((el) => {
          el.textContent = el.dataset.value;
        });
        countEl.textContent = '120,000';
        gsap.set('.status-track', { yPercent: -66.666 });
        gsap.set('.stamp', { autoAlpha: 1, rotation: -9 });
        gsap.set('.record-check-result', { autoAlpha: 1 });
        gsap.set(nodes, done);
        gsap.set(links, { scaleX: 1 });
        return undefined;
      }

      const counter = { value: 0 };
      const tl = gsap.timeline({ delay: 0.7 });

      tl.to(card, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'expo.inOut' }).from(
        '.record-row',
        { autoAlpha: 0, x: -16, duration: 0.5, stagger: 0.05 },
        '-=0.45',
      );

      values.forEach((el, i) => {
        tl.to(
          el,
          { duration: 0.8, scrambleText: { text: el.dataset.value, chars: SCRAMBLE, speed: 0.6 } },
          1.0 + i * 0.14,
        );
      });

      tl.to(
        counter,
        {
          value: 120000,
          duration: 1.3,
          ease: 'power2.inOut',
          onUpdate: () => {
            countEl.textContent = Math.round(counter.value).toLocaleString('en-US');
          },
        },
        '>-0.2',
      )
        .to('.record-check-result', { autoAlpha: 1, duration: 0.3 })
        .to('.status-track', { yPercent: -33.333, duration: 0.45, ease: 'expo.out' }, '+=0.1')
        .to('.status-track', { yPercent: -66.666, duration: 0.45, ease: 'expo.out' }, '+=0.55')
        .fromTo(
          '.stamp',
          { autoAlpha: 0, scale: 2.8, rotation: -28 },
          { autoAlpha: 1, scale: 1, rotation: -9, duration: 0.5, ease: 'back.out(2.4)' },
          '<',
        )
        .to(card, { y: 5, duration: 0.06, repeat: 3, yoyo: true, ease: 'none' }, '>-0.1')
        .to(nodes[0], done, '+=0.15')
        .to(links[0], { scaleX: 1, duration: 0.45, ease: 'power2.inOut' })
        .to(nodes[1], done)
        .to(links[1], { scaleX: 1, duration: 0.45, ease: 'power2.inOut' })
        .to(nodes[2], done);

      // Gentle 3D tilt toward the pointer.
      if (!hasFinePointer()) return undefined;
      gsap.set(card, { transformPerspective: 1100 });
      const rx = gsap.quickTo(card, 'rotationX', { duration: 0.8, ease: 'power3' });
      const ry = gsap.quickTo(card, 'rotationY', { duration: 0.8, ease: 'power3' });
      const move = (e) => {
        const r = card.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 9);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 9);
      };
      const leave = () => {
        rx(0);
        ry(0);
      };
      card.addEventListener('pointermove', move);
      card.addEventListener('pointerleave', leave);
      return () => {
        card.removeEventListener('pointermove', move);
        card.removeEventListener('pointerleave', leave);
      };
    },
    { scope: root, dependencies: [play] },
  );

  return (
    <article className="record" ref={root} aria-label="Developer record for Aditya Soni, approved">
      <header className="record-bar">
        <span className="record-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="record-title">Create business partner</span>
        <span className="record-id mono">BP 4100002025</span>
      </header>

      <dl className="record-fields">
        {recordFields.map((f) => (
          <div className="record-row" key={f.k}>
            <dt>{f.k}</dt>
            <dd className="record-value mono" data-value={f.v} />
          </div>
        ))}
      </dl>

      <div className="record-check">
        <span className="record-check-label">Duplicate check</span>
        <span className="record-check-line mono">
          <span className="record-check-count">0</span> records scanned
        </span>
        <span className="record-check-result">No duplicates found</span>
      </div>

      <footer className="record-foot">
        <div className="status" aria-label="Status: approved">
          <span className="status-track" aria-hidden="true">
            <span className="chip chip-draft">Draft</span>
            <span className="chip chip-pending">Pending approval</span>
            <span className="chip chip-approved">Approved</span>
          </span>
        </div>

        <ol className="transport" aria-label="Transported to DEV, QAS and PRD">
          <li className="tp-node mono">DEV</li>
          <li className="tp-link" aria-hidden="true">
            <span className="tp-link-fill" />
          </li>
          <li className="tp-node mono">QAS</li>
          <li className="tp-link" aria-hidden="true">
            <span className="tp-link-fill" />
          </li>
          <li className="tp-node mono">PRD</li>
        </ol>
      </footer>

      <div className="stamp" aria-hidden="true">
        Approved
      </div>
    </article>
  );
}
