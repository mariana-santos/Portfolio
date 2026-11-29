import "./style.css";
import { BsStarFill, BsStars } from "react-icons/bs";

import { useConfig } from "../../contexts/config";
import { useModal } from "../../contexts/modal";
import { keys } from "../../locales/keys";
import ProjectDetails from "../ProjectDetails";
import SkillIcon from "../Icon";

const MAX_VISIBLE_SKILLS = 4;

export default function Card({ project, comingSoon }) {
  const { setModalData, toggleModal, setModalTitle } = useModal();
  const { t } = useConfig();

  function handleClickCard() {
    if (comingSoon) return;

    setModalData(<ProjectDetails project={project} />);
    setModalTitle(project.title);
    toggleModal();
  }

  const projectKeys = keys.project(project.id);

  const title = comingSoon
    ? t(`projects.comingSoon.${project.id}.title`)
    : project.title;

  const subtitle = comingSoon
    ? t(`projects.comingSoon.${project.id}.description`)
    : t(projectKeys.subtitle);

  const context = comingSoon ? null : t(projectKeys.context);

  const badgeType = comingSoon
    ? "coming-soon"
    : project.relevant
    ? "featured"
    : project.category ?? "personal";

  const badgeLabel = t(`projects.${badgeType}`);

  const isMobileApp =
    !comingSoon && project.skills.some((skill) => skill.id === "react-native");

  const visibleSkills = project.skills.slice(0, MAX_VISIBLE_SKILLS);
  const hiddenSkillsCount = project.skills.length - visibleSkills.length;

  return (
    <article
      className={`card ${comingSoon ? "card--placeholder" : ""}`}
      onClick={handleClickCard}
    >
      <div className={`card-media ${comingSoon ? "card-media--placeholder" : ""}`}>
        {comingSoon ? (
          <BsStars aria-hidden="true" />
        ) : isMobileApp ? (
          <div className="card-phones">
            <div className="card-phone card-phone--l">
              <div
                className="card-phone-screen"
                style={{ backgroundImage: `url(${project.image})` }}
              />
            </div>
            <div className="card-phone card-phone--r">
              <div
                className="card-phone-screen"
                style={{ backgroundImage: `url(${project.image})` }}
              />
            </div>
            <div className="card-phone card-phone--front">
              <div
                className="card-phone-screen"
                style={{ backgroundImage: `url(${project.image})` }}
              />
              <span className="card-phone-notch" />
            </div>
          </div>
        ) : (
          <div className="card-window">
            <div className="card-window-bar">
              <span />
              <span />
              <span />
            </div>
            <div className="card-window-view">
              <img
                src={project.image}
                alt={`${t("projects.video-thumbnail-alt")} ${title}`}
              />
            </div>
          </div>
        )}

        <span className={`card-badge card-badge--${badgeType}`}>
          {badgeType === "featured" && <BsStarFill aria-hidden="true" />}
          {(badgeType === "personal" || badgeType === "academic") && (
            <span className="card-badge-dot" />
          )}
          {badgeType === "coming-soon" && (
            <span className="card-badge-pulse" />
          )}
          {badgeLabel}
        </span>

        {context && <span className="card-eyebrow">{context}</span>}
      </div>

      <div className="card-body">
        <div className="card-row">
          <h3>{title}</h3>

          <span className="card-skills">
            {visibleSkills.map((skill) => (
              <span className="card-skill" key={skill.id}>
                <SkillIcon icon={skill.icon} size={16} />
              </span>
            ))}

            {hiddenSkillsCount > 0 && (
              <span className="card-skill card-skill-more">
                +{hiddenSkillsCount}
              </span>
            )}
          </span>
        </div>

        <p className="card-sub">{subtitle}</p>
      </div>
    </article>
  );
}
