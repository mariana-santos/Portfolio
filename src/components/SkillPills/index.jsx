import "./style.css";

import { useConfig } from "../../contexts/config";
import { keys } from "../../locales/keys";
import SkillIcon from "../Icon";

export default function SkillPills({ skills, bordered = false, variant }) {
  const { t } = useConfig();

  const variantClass = variant ? `skill-pills--${variant}` : "";

  return (
    <div className={`skill-pills ${bordered ? "skill-pills--bordered" : ""} ${variantClass}`.trim()}>
      {skills.map((skill) => (
        <span className="skill-pill" key={skill.id}>
          {skill.icon ? (
            <span className="skill-pill-icon">
              <SkillIcon icon={skill.icon} size={13} />
            </span>
          ) : (
            <span className="skill-pill-dot" aria-hidden="true" />
          )}
          {t(keys.skill(skill.id).name)}
        </span>
      ))}
    </div>
  );
}
