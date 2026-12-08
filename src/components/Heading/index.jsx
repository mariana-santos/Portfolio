import "./style.css";

export default function Heading({ eyebrow, title }) {
  return (
    <div className="section-heading">
      <span className="section-heading-chip">{`<${eyebrow}>`}</span>
      <h2 className="section-heading-title">
        <span className="section-heading-sel">
          {title}
          <span className="section-heading-frame" aria-hidden="true">
            <i className="corner-tl" />
            <i className="corner-tr" />
            <i className="corner-bl" />
            <i className="corner-br" />
          </span>
          <span className="section-heading-cursor" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4 4l7.07 17 2.51-7.39L21 11.07z" />
            </svg>
          </span>
        </span>
      </h2>
    </div>
  );
}
