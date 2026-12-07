import "./style.css";

export default function Switcher({ options, value, onChange, ariaLabel }) {
  const activeIndex = Math.max(0, options.findIndex((option) => option.value === value));

  return (
    <div
      className="view-doors"
      role="tablist"
      aria-label={ariaLabel}
      style={{ gridTemplateColumns: `repeat(${options.length}, 1fr)` }}
    >
      <span
        className="view-doors-indicator"
        aria-hidden="true"
        style={{
          width: `calc(${100 / options.length}% - 5px)`,
          transform: `translateX(${activeIndex * 100}%)`,
        }}
      />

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
            {option.title}
          </button>
        );
      })}
    </div>
  );
}
