// Renders text as masked characters so GSAP can animate each one.
// The parent element should carry aria-label with the full text.
export default function Chars({ text, charClass = 'ch' }) {
  const words = text.split(' ');
  return words.map((word, wi) => (
    <span key={`${word}-${wi}`}>
      <span className="word" aria-hidden="true">
        {Array.from(word).map((c, ci) => (
          <span className="ch-mask" key={ci}>
            <span className={charClass}>{c}</span>
          </span>
        ))}
      </span>
      {wi < words.length - 1 ? ' ' : null}
    </span>
  ));
}
