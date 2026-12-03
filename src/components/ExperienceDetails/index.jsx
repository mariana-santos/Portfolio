import './style.css'

import { BsBracesAsterisk, BsCalendarDate } from "react-icons/bs";
import { GrLocationPin } from "react-icons/gr";
import { FaCode } from "react-icons/fa6";
import SkillsList from '../SkillsList';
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
            <BsCalendarDate />
            {t(experienceKeys.period)}
            <span className="detail-extra">({t(experienceKeys.duration)})</span>
          </span>

          <span className="profile-detail">
            <GrLocationPin />
            {t(experienceKeys.location)}
            <span className="detail-extra">({t(experienceKeys.workLocationType)})</span>
          </span>
        </div>
      </div>
      <p className="experience-summary">{t(experienceKeys.summary)}</p>

      {details &&
        <ul className="experience-details">

          {details.map((detail) =>
            <li key={`${experience.id}-${detail}`}>
              <BsBracesAsterisk />
              {detail}
            </li>
          )}
        </ul>
      }

      <p className="experiences-subtitle">
        <FaCode />
        {t("experiences.technologies")}
      </p>

      <SkillPills skills={experience.skills} keyPrefix={experience.id} />
    </div>
  )
}