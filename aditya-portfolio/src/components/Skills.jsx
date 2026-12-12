import { useRef, useState } from 'react';
import { gsap, Draggable, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { skillColumns, skillGroups, alsoSkills, pileTokens, pileCore } from '../data/skills';
import SplitHeading from './SplitHeading.jsx';
import './Skills.css';

// Small seeded random so the pile lands the same way on every visit.
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// Stack tokens into rows from the floor up, like things dropped into a box.
function layout(container, tokens) {
  const rand = seeded(7);
  const W = container.clientWidth;
  const H = container.clientHeight;
  const pad = 12;
  let x = pad;
  let rowH = 0;
  let floor = H - pad;
  return tokens.map((t) => {
    const w = t.offsetWidth;
    const h = t.offsetHeight;
    if (x + w > W - pad) {
      x = pad + rand() * 30;
      floor -= rowH * 0.92;
      rowH = 0;
    }
    rowH = Math.max(rowH, h);
    const pos = { x: x + (rand() - 0.5) * 14, y: Math.max(pad, floor - h), rotation: (rand() - 0.5) * 22 };
    x += w + 6 + rand() * 18;
    return pos;
  });
}

export default function Skills() {
  const root = useRef(null);
  const pile = useRef(null);
  const [col, setCol] = useState(null);

  // The throwable pile.
  useGSAP(
    (context, contextSafe) => {
      const box = pile.current;
      const tokens = gsap.utils.toArray('.token', box);
      const place = (animate) => {
        const spots = layout(box, tokens);
        tokens.forEach((t, i) => gsap[animate ? 'to' : 'set'](t, { ...spots[i], duration: 0.8, ease: 'expo.out' }));
        return spots;
      };

      const spots = place(false);

      if (!prefersReducedMotion()) {
        gsap.from(tokens, {
          y: (i) => spots[i].y - box.clientHeight - 200,
          rotation: (i) => spots[i].rotation * 3,
          duration: 1.3,
          ease: 'bounce.out',
          stagger: { each: 0.035, from: 'random' },
          scrollTrigger: { trigger: box, start: 'top 75%', once: true },
        });
      }

      let z = 10;
      Draggable.create(tokens, {
        type: 'x,y',
        bounds: box,
        inertia: true,
        edgeResistance: 0.8,
        onPress() {
          z += 1;
          gsap.set(this.target, { zIndex: z });
          gsap.to(this.target, { scale: 1.12, rotation: 0, duration: 0.3, ease: 'power3.out' });
        },
        onRelease() {
          gsap.to(this.target, { scale: 1, rotation: gsap.utils.random(-12, 12), duration: 0.6, ease: 'elastic.out(1, 0.5)' });
        },
      });

      let timer = 0;
      const onResize = contextSafe(() => {
        clearTimeout(timer);
        timer = setTimeout(() => place(true), 200);
      });
      window.addEventListener('resize', onResize);
      return () => {
        clearTimeout(timer);
        window.removeEventListener('resize', onResize);
      };
    },
    { scope: root },
  );

  // Matrix dots stamp in.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from('.mx-dot', {
        scale: 0,
        duration: 0.5,
        ease: 'back.out(3)',
        stagger: { each: 0.006, from: 'start' },
        scrollTrigger: { trigger: '.mx', start: 'top 80%', once: true },
      });
    },
    { scope: root },
  );

  return (
    <section className="skills section" id="stack" ref={root} aria-labelledby="skills-title">
      <div className="wrap">
        <div className="skills-head">
          <SplitHeading id="skills-title">Every skill, matched to the work</SplitHeading>
          <p className="body-text">
            Grab the tokens and throw them around. Below them, each skill is tied to the projects where I actually used
            it. Point at a project name to see its stack.
          </p>
        </div>

        <div className="pile" ref={pile} data-cursor="Drag" aria-hidden="true">
          {pileTokens.map((t) => (
            <span className={`token${pileCore.includes(t) ? ' token-core' : ''}`} key={t}>
              {t}
            </span>
          ))}
        </div>

        <div className="mx-scroll">
          <table className="mx" onMouseLeave={() => setCol(null)}>
            <caption className="sr-only">Skills and the projects where each one was used</caption>
            <thead>
              <tr>
                <th scope="col" className="mx-corner">
                  Skill
                </th>
                {skillColumns.map((c) => (
                  <th
                    scope="col"
                    key={c.id}
                    className={col === c.id ? 'is-col' : ''}
                    onMouseEnter={() => setCol(c.id)}
                    onFocus={() => setCol(c.id)}
                    onBlur={() => setCol(null)}
                    tabIndex={0}
                  >
                    {c.label}
                  </th>
                ))}
              </tr>
            </thead>
            {skillGroups.map((g) => (
              <tbody key={g.group}>
                <tr className="mx-group">
                  <th scope="rowgroup" colSpan={skillColumns.length + 1}>
                    {g.group}
                  </th>
                </tr>
                {g.skills.map((s) => (
                  <tr key={s.name} className={col && !s.used.includes(col) ? 'is-dim' : ''}>
                    <th scope="row" className="mx-skill">
                      {s.name}
                    </th>
                    {skillColumns.map((c) => {
                      const used = s.used.includes(c.id);
                      return (
                        <td
                          key={c.id}
                          className={col === c.id ? 'is-col' : ''}
                          onMouseEnter={() => setCol(c.id)}
                        >
                          {used ? (
                            <span className="mx-dot" role="img" aria-label="Used" />
                          ) : (
                            <span className="sr-only">Not used</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>

        {/* Phones get a list instead of a wide table */}
        <div className="mx-mobile">
          {skillGroups.map((g) => (
            <div className="mxm-group" key={g.group}>
              <h3 className="mxm-title">{g.group}</h3>
              <ul>
                {g.skills.map((s) => (
                  <li className="mxm-row" key={s.name}>
                    <span className="mxm-skill">{s.name}</span>
                    <span className="mxm-used">
                      {s.used.map((id) => (
                        <span className="tag" key={id}>
                          {skillColumns.find((c) => c.id === id)?.label}
                        </span>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="skills-also">
          <span>Also in the toolbox:</span> {alsoSkills.join(', ')}.
        </p>
      </div>
    </section>
  );
}
