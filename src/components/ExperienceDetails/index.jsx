import './style.css'

import { LuCalendar, LuMapPin, LuChevronRight } from "react-icons/lu";
import Icon from '../Icon';
import { useConfig } from '../../contexts/config';
import { keys } from '../../locales/keys';
import SkillPills from '../SkillPills';

export default function ExperienceDetails({ experience }) {
  const { t } = useConfig();

  const experienceKeys = keys.experience(experience.id);

  const name = t(experienceKeys.company) ?? t(experienceKeys.school);
  const details = t(experienceKeys.details);

  return (
    <div className="timeline-content column">
      <div className="experience-profile">
        <div className="experience-headline">
          <Icon
            icon={{ ...experience.icon, alt: t(experienceKeys.logoAlt) }}
            size={52}
          />
          <div className="headline-column">
            <h3 className="experience-title">{t(experienceKeys.title)}</h3>
            <div className="experience-subtitle">
              <a href={experience.link} target="_blank" rel="noopener noreferrer" className="experience-name">
                {name}
              </a>
              <span className="experience-level">{t(experienceKeys.level)}</span>
            </div>
          </div>
        </div>

        <div className="profile-details">
          <span className="profile-detail date">
            <LuCalendar />
            {t(experienceKeys.period)}
            <em className="detail-pill">{t(experienceKeys.duration)}</em>
          </span>

          <span className="profile-detail">
            <LuMapPin />
            {t(experienceKeys.location)}
            <em className="detail-pill">{t(experienceKeys.workLocationType)}</em>
          </span>
        </div>
      </div>
      <p className="experience-summary">{t(experienceKeys.summary)}</p>

      {details &&
        <ul className="experience-details">

          {details.map((detail) =>
            <li key={`${experience.id}-${detail}`}>
              <span className="detail-bullet-icon" aria-hidden="true">
                <LuChevronRight />
              </span>
              {detail}
            </li>
          )}
        </ul>
      }

      <p className="experiences-subtitle">// {t("experiences.stack-label")}</p>

      <SkillPills skills={experience.skills} variant="outline" />
    </div>
  )
}
