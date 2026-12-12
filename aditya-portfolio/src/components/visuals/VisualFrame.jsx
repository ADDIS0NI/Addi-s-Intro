import './Visuals.css';

// App-window chrome around each project's animated mock.
export default function VisualFrame({ title, meta, children, className = '' }) {
  return (
    <div className={`vf ${className}`}>
      <div className="vf-bar">
        <span className="vf-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="vf-title">{title}</span>
        {meta && <span className="vf-meta mono">{meta}</span>}
      </div>
      <div className="vf-body">{children}</div>
    </div>
  );
}
