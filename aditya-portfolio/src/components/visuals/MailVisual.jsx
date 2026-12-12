import { gsap } from '../../lib/gsap';
import VisualFrame from './VisualFrame.jsx';
import { useLoop } from './useLoop';

const BOXES = {
  inbox: [
    { from: 'Priya', subject: 'Standup notes' },
    { from: 'Rahul', subject: 'Deploy is green' },
    { from: 'Ananya', subject: 'Lunch on Friday?' },
  ],
  sent: [
    { from: 'To Rahul', subject: 'Re: Deploy is green' },
    { from: 'To Team', subject: 'Release notes v2' },
  ],
};

// Compose, send, switch to Sent, archive: no page reloads.
export default function MailVisual() {
  const root = useLoop(
    (el) => {
      const tabs = el.querySelectorAll('.mail-tab');
      const ink = el.querySelector('.mail-tab-ink');
      const moveInk = (i) => ({
        x: tabs[i].offsetLeft,
        width: tabs[i].offsetWidth,
        duration: 0.6,
        ease: 'expo.inOut',
      });

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1, defaults: { ease: 'expo.out' } });
      tl.set(ink, { x: tabs[0].offsetLeft, width: tabs[0].offsetWidth })
        .set('.mail-list-inbox', { autoAlpha: 1, xPercent: 0 })
        .set('.mail-list-sent', { autoAlpha: 0, xPercent: 12 })
        .set('.mail-row', { autoAlpha: 1, x: 0 })
        .set('.mail-compose', { autoAlpha: 0, y: 24, scale: 0.96 })
        .set('.mail-toast', { autoAlpha: 0, y: 12 })
        .from('.mail-list-inbox .mail-row', { autoAlpha: 0, y: 10, stagger: 0.08, duration: 0.5 })
        .to('.mail-compose', { autoAlpha: 1, y: 0, scale: 1, duration: 0.6 }, '+=0.6')
        .to('.mail-compose', { autoAlpha: 0, y: -16, duration: 0.4, ease: 'power2.in' }, '+=1.4')
        .to('.mail-toast', { autoAlpha: 1, y: 0, duration: 0.4 }, '<0.1')
        .to(ink, moveInk(1), '+=0.4')
        .to('.mail-list-inbox', { autoAlpha: 0, xPercent: -12, duration: 0.4, ease: 'power2.in' }, '<')
        .to('.mail-list-sent', { autoAlpha: 1, xPercent: 0, duration: 0.5 }, '<0.25')
        .to('.mail-toast', { autoAlpha: 0, duration: 0.3 }, '<')
        .to(ink, moveInk(0), '+=1.2')
        .to('.mail-list-sent', { autoAlpha: 0, xPercent: 12, duration: 0.4, ease: 'power2.in' }, '<')
        .to('.mail-list-inbox', { autoAlpha: 1, xPercent: 0, duration: 0.5 }, '<0.25')
        .to('.mail-list-inbox .mail-row:nth-child(3)', { x: 60, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, '+=0.6')
        .to(ink, moveInk(2), '<')
        .to(ink, moveInk(0), '+=0.9');
      return tl;
    },
    (el) => {
      const tab = el.querySelector('.mail-tab');
      gsap.set('.mail-tab-ink', { x: tab.offsetLeft, width: tab.offsetWidth });
      gsap.set('.mail-list-sent, .mail-compose, .mail-toast', { autoAlpha: 0 });
    },
  );

  return (
    <div ref={root}>
      <VisualFrame title="MailStream" meta="priya@mailstream.app">
        <div className="mail-body">
          <div className="mail-tabs">
            <span className="mail-tab">Inbox</span>
            <span className="mail-tab">Sent</span>
            <span className="mail-tab">Archive</span>
            <span className="mail-tab-ink" aria-hidden="true" />
          </div>

          <div className="mail-lists">
            {Object.entries(BOXES).map(([box, rows]) => (
              <ul className={`mail-list mail-list-${box}`} key={box}>
                {rows.map((r) => (
                  <li className="mail-row" key={r.subject}>
                    <span className="mail-avatar" aria-hidden="true">
                      {r.from.replace('To ', '')[0]}
                    </span>
                    <span className="mail-from">{r.from}</span>
                    <span className="mail-subject">{r.subject}</span>
                  </li>
                ))}
              </ul>
            ))}

            <div className="mail-compose">
              <span className="v-label">New message</span>
              <span className="mail-field">To: Rahul</span>
              <span className="mail-field">Re: Deploy is green</span>
              <span className="mail-lines" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="mail-send">Send</span>
            </div>
            <div className="mail-toast">Message sent</div>
          </div>
        </div>
      </VisualFrame>
    </div>
  );
}
