import "./style.css";
import { useEffect, useLayoutEffect, useRef } from "react";
import { useConfig } from "../../contexts/config";
import { keys } from "../../locales/keys";
import { skills } from "../../data/skills";
import { projects } from "../../data/projects";

export default function Filter({ value, onChange }) {
  const { t } = useConfig();
  const indicatorRef = useRef(null);
  const buttonRefs = useRef({});

  const chips = [
    { key: "all", label: t("projects.all"), count: projects.length },
    ...skills
      .filter((skill) => !skill.hide)
      .map((skill) => ({
        key: skill.id,
        label: t(keys.skill(skill.id).name),
        count: projects.filter((project) =>
          project.skills.some((projectSkill) => projectSkill.id === skill.id)
        ).length,
      }))
      .filter((chip) => chip.count > 0),
  ];

  const moveIndicator = () => {
    const indicator = indicatorRef.current;
    const active = buttonRefs.current[value];
    if (!indicator || !active) return;

    indicator.style.width = `${active.offsetWidth}px`;
    indicator.style.height = `${active.offsetHeight}px`;
    indicator.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
  };

  useLayoutEffect(() => {
    moveIndicator();
  }, [value, chips.length]);

  useEffect(() => {
    window.addEventListener("resize", moveIndicator);
    return () => window.removeEventListener("resize", moveIndicator);
  }, [value]);

  return (
    <div
      className="filter"
      role="toolbar"
      aria-label={t("projects.filter-by")}
    >
      <span className="filter-indicator" aria-hidden="true" ref={indicatorRef} />

      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          ref={(el) => (buttonRefs.current[chip.key] = el)}
          className={`filter-chip${value === chip.key ? " is-active" : ""}`}
          aria-pressed={value === chip.key}
          onClick={() => onChange(chip.key)}
        >
          {chip.label}
          <span className="filter-count">{chip.count}</span>
        </button>
      ))}
    </div>
  );
}
