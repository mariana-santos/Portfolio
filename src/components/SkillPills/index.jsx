import "./style.css";

import { useConfig } from "../../contexts/config";
import { keys } from "../../locales/keys";
import SkillIcon from "../Icon";

export default function SkillPills({ skills }) {
  const { t } = useConfig();

  return (
    <div className="skill-pills">
      {skills.map((skill) => (
        <span className="skill-pill" key={skill.id}>
          <span className="skill-pill-icon">
            <SkillIcon icon={skill.icon} size={13} />
          </span>
          {t(keys.skill(skill.id).name)}
        </span>
      ))}
    </div>
  );
}
