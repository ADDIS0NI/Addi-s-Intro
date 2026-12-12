import { gsap } from '../../lib/gsap';
import VisualFrame from './VisualFrame.jsx';
import { useLoop } from './useLoop';

const FILES = [
  { name: 'Q3 report', kind: 'doc' },
  { name: 'Site photos', kind: 'folder' },
  { name: 'Invoices', kind: 'folder' },
  { name: 'Pitch deck', kind: 'slides' },
  { name: 'Budget 2024', kind: 'sheet' },
  { name: 'Design.fig', kind: 'upload' },
];

const MESSAGES = [
  { who: 'them', text: 'Can you share the Q3 report?' },
  { who: 'me', text: 'Uploaded to Drive just now.' },
  { who: 'them', text: 'Got it, opening it here.' },
];

// Files upload to Google Drive while a WebSocket chat runs beside them.
export default function DriveVisual() {
  const root = useLoop(
    () => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2, defaults: { ease: 'expo.out' } });
      tl.set('.drive-file', { autoAlpha: 0, scale: 0.9 })
        .set('.drive-progress-fill', { scaleX: 0 })
        .set('.drive-msg', { autoAlpha: 0, y: 12 })
        .set('.drive-typing', { autoAlpha: 0 })
        .to('.drive-file', { autoAlpha: 1, scale: 1, duration: 0.5, stagger: 0.07 })
        .to('.drive-progress-fill', { scaleX: 1, duration: 1.6, ease: 'power2.inOut' }, '+=0.1')
        .to('.drive-msg-0', { autoAlpha: 1, y: 0, duration: 0.5 }, '<0.2')
        .to('.drive-typing', { autoAlpha: 1, duration: 0.2 }, '+=0.3')
        .to('.drive-typing', { autoAlpha: 0, duration: 0.2 }, '+=0.8')
        .to('.drive-msg-1', { autoAlpha: 1, y: 0, duration: 0.5 })
        .to('.drive-msg-2', { autoAlpha: 1, y: 0, duration: 0.5 }, '+=0.9')
        .to('.drive-body', { autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, '+=2.4')
        .set('.drive-body', { autoAlpha: 1 });
      return tl;
    },
    () => {
      gsap.set('.drive-progress-fill', { scaleX: 1 });
    },
  );

  return (
    <div ref={root}>
      <VisualFrame title="DriveConnect" meta="Signed in with Google">
        <div className="drive-body">
          <div className="drive-files">
            {FILES.map((f) => (
              <div className={`drive-file drive-${f.kind}`} key={f.name}>
                <span className="drive-icon" aria-hidden="true" />
                <span className="drive-name">{f.name}</span>
                {f.kind === 'upload' && (
                  <span className="drive-progress">
                    <span className="drive-progress-fill" />
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="drive-chat">
            <div className="drive-chat-head">
              <span className="drive-live" aria-hidden="true" />
              Live chat
            </div>
            {MESSAGES.map((m, i) => (
              <p className={`drive-msg drive-msg-${i} bubble ${m.who === 'me' ? 'bubble-me' : 'bubble-bot'}`} key={m.text}>
                {m.text}
              </p>
            ))}
            <span className="drive-typing" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>
        </div>
      </VisualFrame>
    </div>
  );
}
