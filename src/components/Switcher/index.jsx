import "./style.css";

export default function Switcher({ options, value, onChange, ariaLabel }) {
  return (
    <div className="view-doors" role="tablist" aria-label={ariaLabel}>
      {options.map((option) => {
        const isActive = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`view-door ${isActive ? "active" : ""}`.trim()}
            onClick={() => onChange(option.value)}
          >
            <span className="view-door-icon" aria-hidden="true">
              {option.icon}
            </span>
            <span className="view-door-copy">
              <span className="view-door-title">{option.title}</span>
              <span className="view-door-label">{option.label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
