import "./style.css";
import { useConfig } from "../../contexts/config";
import { usePillIndicator } from "../../hooks/usePillIndicator";
import { keys } from "../../locales/keys";
import { skills } from "../../data/skills";
import { projects } from "../../data/projects";

export default function Filter({ value, onChange }) {
  const { t } = useConfig();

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

  const { indicatorRef, registerItem } = usePillIndicator(value, [chips.length]);

  return (
    <div
      className="pill-track filter"
      role="toolbar"
      aria-label={t("projects.filter-by")}
    >
      <span className="pill-indicator" aria-hidden="true" ref={indicatorRef} />

      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          ref={registerItem(chip.key)}
          className="pill-item"
          data-active={value === chip.key}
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
