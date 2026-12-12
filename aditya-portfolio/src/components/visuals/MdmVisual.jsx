import { gsap } from '../../lib/gsap';
import VisualFrame from './VisualFrame.jsx';
import { useLoop } from './useLoop';

const BARS = [38, 52, 44, 70, 61, 84, 76];

// A request worklist: one request gets approved, a near-duplicate gets caught
// and merged, the dashboard updates and the chatbot answers a question.
const ANSWER = '3 customers are waiting. The oldest came in on Monday.';

export default function MdmVisual() {
  const root = useLoop(
    (el) => {
      const answer = el.querySelector('.mdm-a-text');
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.4, defaults: { ease: 'expo.out' } });
      tl.set('.mdm-r1 .st', { yPercent: 0 })
        .set('.mdm-r3 .st', { yPercent: 0 })
        .set('.mdm-r3', { backgroundColor: 'rgba(243, 227, 191, 0)' })
        .set('.mdm-r3 .mdm-name', { textDecorationColor: 'rgba(27, 42, 32, 0)' })
        .set('.mdm-bar', { scaleY: 0 })
        .set('.mdm-q, .mdm-a', { autoAlpha: 0, y: 8 })
        .call(() => {
          answer.textContent = '';
        })
        .from('.mdm-row', { autoAlpha: 0, x: -14, stagger: 0.08, duration: 0.6 })
        .to('.mdm-bar', { scaleY: 1, stagger: 0.05, duration: 0.8 }, '<0.2')
        .to('.mdm-r1 .st', { yPercent: -33.333, duration: 0.5 }, '+=0.4')
        .to('.mdm-r3', { backgroundColor: 'rgba(243, 227, 191, 1)', duration: 0.3, ease: 'none' }, '+=0.2')
        .to('.mdm-r3', { x: 3, repeat: 3, yoyo: true, duration: 0.05, ease: 'none' })
        .to('.mdm-r1 .st', { yPercent: -66.666, duration: 0.5 }, '+=0.5')
        .to('.mdm-r3 .st', { yPercent: -50, duration: 0.5 }, '<0.3')
        .to('.mdm-r3', { backgroundColor: 'rgba(243, 227, 191, 0)', duration: 0.5, ease: 'none' }, '<')
        .to('.mdm-r3 .mdm-name', { textDecorationColor: 'rgba(27, 42, 32, 0.6)', duration: 0.3 }, '<')
        .to('.mdm-q', { autoAlpha: 1, y: 0, duration: 0.5 }, '+=0.3')
        .to('.mdm-a', { autoAlpha: 1, y: 0, duration: 0.5 }, '+=0.4')
        .to(answer, { duration: 1.2, scrambleText: { text: ANSWER, chars: 'lowerCase', speed: 0.7 } })
        .to('.mdm-row, .mdm-chat, .mdm-chart', { autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, '+=2.2')
        .set('.mdm-row, .mdm-chat, .mdm-chart', { autoAlpha: 1 });
      return tl;
    },
    (el) => {
      gsap.set('.mdm-r1 .st', { yPercent: -66.666 });
      gsap.set('.mdm-r3 .st', { yPercent: -50 });
      el.querySelector('.mdm-a-text').textContent = ANSWER;
    },
  );

  return (
    <div ref={root}>
      <VisualFrame title="Master data requests" meta="MDM Hub">
        <div className="mdm-list">
          <div className="mdm-row mdm-r1">
            <span className="mdm-type">Customer</span>
            <span className="mdm-name">Shree Balaji Traders</span>
            <span className="vchip-clip">
              <span className="st">
                <span className="vchip vchip-draft">Draft</span>
                <span className="vchip vchip-pending">Pending</span>
                <span className="vchip vchip-ok">Approved</span>
              </span>
            </span>
          </div>
          <div className="mdm-row mdm-r2">
            <span className="mdm-type">Material</span>
            <span className="mdm-name">Packing drum, 200 L</span>
            <span className="vchip vchip-ok">Approved</span>
          </div>
          <div className="mdm-row mdm-r3">
            <span className="mdm-type">Customer</span>
            <span className="mdm-name">Shri Balaji Trader</span>
            <span className="vchip-clip">
              <span className="st">
                <span className="vchip vchip-warn">91% match</span>
                <span className="vchip vchip-draft">Merged</span>
              </span>
            </span>
          </div>
          <div className="mdm-row mdm-r4">
            <span className="mdm-type">Vendor</span>
            <span className="mdm-name">Deccan Cable Corporation</span>
            <span className="vchip vchip-pending">Pending</span>
          </div>
        </div>

        <div className="mdm-bottom">
          <div className="mdm-chart">
            <span className="v-label">Requests this week</span>
            <div className="mdm-bars">
              {BARS.map((h, i) => (
                <span className="mdm-bar" key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
          <div className="mdm-chat">
            <p className="mdm-q bubble bubble-me">How many customers need approval?</p>
            <p className="mdm-a bubble bubble-bot">
              <span className="mdm-a-text" />
            </p>
          </div>
        </div>
      </VisualFrame>
    </div>
  );
}
