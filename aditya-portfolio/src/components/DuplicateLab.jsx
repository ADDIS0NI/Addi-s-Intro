import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap, Flip, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { trigrams, findMatches } from '../lib/trigram';
import { sampleRecords, sampleQueries } from '../data/records';
import SplitHeading from './SplitHeading.jsx';
import './DuplicateLab.css';

const MAX_TRIGRAMS = 28;

// A working, browser-sized version of the MDM Hub's duplicate check.
export default function DuplicateLab() {
  const root = useRef(null);
  const list = useRef(null);
  const flipState = useRef(null);
  const [query, setQuery] = useState(sampleQueries[0]);
  const [threshold, setThreshold] = useState(0.4);

  const grams = useMemo(() => Array.from(trigrams(query)), [query]);
  const matches = useMemo(() => findMatches(query, sampleRecords, 6), [query]);
  const flagged = matches.filter((m) => m.score >= threshold).length;

  const capture = () => {
    if (list.current && !prefersReducedMotion()) {
      flipState.current = Flip.getState(list.current.querySelectorAll('.lab-result'));
    }
  };

  const update = (value) => {
    capture();
    setQuery(value);
  };

  // Results that move up or down glide to their new place.
  useLayoutEffect(() => {
    const state = flipState.current;
    if (!state) return;
    flipState.current = null;
    Flip.from(state, {
      targets: list.current.querySelectorAll('.lab-result'),
      duration: 0.55,
      ease: 'power3.inOut',
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.45 }),
    });
  }, [matches]);

  // Only trigrams that weren't there a keystroke ago pop in.
  const seenGrams = useRef(new Set());
  useGSAP(
    () => {
      const chips = gsap.utils.toArray('.lab-gram', root.current);
      const fresh = chips.filter((c) => !seenGrams.current.has(c.dataset.g));
      seenGrams.current = new Set(chips.map((c) => c.dataset.g));
      if (prefersReducedMotion() || !fresh.length) return;
      gsap.fromTo(
        fresh,
        { scale: 0.5, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 0.4, ease: 'back.out(2.2)', stagger: 0.015 },
      );
    },
    { scope: root, dependencies: [query] },
  );

  // Section entrance.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from('.lab-panel', {
        y: 60,
        autoAlpha: 0,
        duration: 1.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.lab-panel', start: 'top 85%', once: true },
      });
    },
    { scope: root },
  );

  return (
    <section className="lab section" id="lab" ref={root} aria-labelledby="lab-title">
      <div className="wrap">
        <div className="lab-head">
          <SplitHeading id="lab-title">Try the duplicate check</SplitHeading>
          <p className="body-text">
            The MDM Hub stops the same customer being created twice. It breaks names into three-letter pieces called
            trigrams, scores how many they share, then uses dynamic programming to count the edits between them. In
            production it scans 120,000+ records in one run. Here it checks {sampleRecords.length} sample names in
            your browser.
          </p>
        </div>

        <div className="lab-panel">
          <div className="lab-input-row">
            <label className="lab-label" htmlFor="lab-input">
              New business partner name
            </label>
            <input
              id="lab-input"
              className="lab-input mono"
              value={query}
              onChange={(e) => update(e.target.value)}
              autoComplete="off"
              spellCheck="false"
              placeholder="Type a company name"
            />
            <div className="lab-samples">
              <span>Try:</span>
              {sampleQueries.map((s) => (
                <button type="button" key={s} className="lab-sample" onClick={() => update(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="lab-grams" aria-label={`${grams.length} trigrams`}>
            {grams.slice(0, MAX_TRIGRAMS).map((g) => (
              <span className="lab-gram mono" key={g} data-g={g}>
                {g.replace(/ /g, '␣')}
              </span>
            ))}
            {grams.length > MAX_TRIGRAMS && <span className="lab-gram-more">+{grams.length - MAX_TRIGRAMS} more</span>}
            {grams.length === 0 && <span className="lab-gram-more">Type a name to see its trigrams.</span>}
          </div>

          <div className="lab-results-head">
            <span>Closest existing records</span>
            <label className="lab-threshold">
              Flag at
              <input
                type="range"
                min="0.2"
                max="0.8"
                step="0.05"
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                aria-label="Similarity needed to flag a duplicate"
              />
              <span className="mono">{Math.round(threshold * 100)}%</span>
            </label>
          </div>

          <ol className="lab-results" ref={list} aria-live="polite">
            {matches.map((m) => {
              const isDup = m.score >= threshold;
              return (
                <li className={`lab-result${isDup ? ' is-dup' : ''}`} key={m.name} data-flip-id={m.name}>
                  <span className="lab-name">{m.name}</span>
                  <span className="lab-bar" aria-hidden="true">
                    <span className="lab-bar-fill" style={{ transform: `scaleX(${m.score})` }} />
                  </span>
                  <span className="lab-score mono">{Math.round(m.score * 100)}%</span>
                  <span className="lab-dist mono">{m.distance} edits</span>
                  <span className="lab-flag">{isDup ? 'Likely duplicate' : 'Looks new'}</span>
                </li>
              );
            })}
          </ol>

          <p className="lab-verdict" aria-live="polite">
            {query.trim() === ''
              ? 'Type a name to check it.'
              : flagged > 0
                ? `Blocked: ${flagged} existing record${flagged > 1 ? 's look' : ' looks'} like the same business. In the MDM Hub this goes to a reviewer instead of S/4HANA.`
                : 'Clear: nothing close enough. In the MDM Hub this request would move on to approval.'}
          </p>
        </div>
      </div>
    </section>
  );
}
