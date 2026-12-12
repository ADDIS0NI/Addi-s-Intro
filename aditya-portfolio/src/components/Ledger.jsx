import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { ledger } from '../data/profile';
import SplitHeading from './SplitHeading.jsx';
import './Ledger.css';

const format = (value, decimals = 0) =>
  value.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

// A printed report: rows feed out one at a time and the totals count up.
export default function Ledger() {
  const root = useRef(null);

  useGSAP(
    () => {
      const rows = gsap.utils.toArray('.ledger-row', root.current);
      if (prefersReducedMotion()) return;

      gsap.set(rows, { clipPath: 'inset(0% 0% 100% 0%)', y: -10 });
      ScrollTrigger.batch(rows, {
        start: 'top 88%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.12,
          });
          batch.forEach((row, i) => {
            const out = row.querySelector('.ledger-num');
            const target = Number(out.dataset.value);
            const decimals = Number(out.dataset.decimals || 0);
            // Small whole numbers just print; counting "1rd, 2rd" would read wrong.
            if (target < 10) return;
            const counter = { value: 0 };
            gsap.to(counter, {
              value: target,
              duration: 1.6,
              delay: 0.15 + i * 0.12,
              ease: 'power3.out',
              onUpdate: () => {
                out.textContent = format(counter.value, decimals);
              },
            });
          });
        },
      });
    },
    { scope: root },
  );

  return (
    <section className="ledger section" ref={root} aria-labelledby="ledger-title">
      <div className="wrap">
        <div className="ledger-head">
          <SplitHeading id="ledger-title">The record so far</SplitHeading>
          <p className="body-text">A few numbers from the work and the years before it.</p>
        </div>

        <dl className="ledger-table">
          {ledger.map((row) => (
            <div className="ledger-row" key={row.label}>
              <dt>{row.label}</dt>
              <dd>
                <span className="ledger-num" data-value={row.value} data-decimals={row.decimals || 0}>
                  {format(row.value, row.decimals || 0)}
                </span>
                {row.suffix && <span className="ledger-suffix">{row.suffix}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
