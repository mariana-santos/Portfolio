import "./style.css";
import { BsStarFill } from "react-icons/bs";
import { Link } from "react-router-dom";

import { useConfig } from "../../contexts/config";
import { keys } from "../../locales/keys";
import SkillIcon from "../Icon";

const MAX_VISIBLE_SKILLS = 4;
// Rendered widths, so the browser picks the smallest file that stays sharp.
const SCREENSHOT_SIZES = "(max-width: 768px) 90vw, 430px";
const PHONE_SIZES = "(max-width: 768px) 28vw, 125px";

export default function Card({ project, comingSoon, hidden }) {
  const { t } = useConfig();

  function handleClickCard(e) {
    if (comingSoon || hidden) e.preventDefault();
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

  const phoneScreens = comingSoon ? null : project.phoneScreens;

  const visibleSkills = project.skills.slice(0, MAX_VISIBLE_SKILLS);
  const hiddenSkillsCount = project.skills.length - visibleSkills.length;

  const CardTag = comingSoon ? "article" : Link;

  return (
    <CardTag
      to={comingSoon ? undefined : `/projects/${project.id}`}
      className={`card ${comingSoon ? "card--placeholder" : ""} ${
        hidden ? "card--hidden" : ""
      }`}
      onClick={handleClickCard}
      aria-hidden={hidden || undefined}
    >
      <div className={`card-media ${comingSoon ? "card-media--placeholder" : ""}`}>
        {comingSoon ? (
          <img
            className="card-media-illustration"
            src={project.illustration}
            alt=""
          />
        ) : phoneScreens ? (
          <div className="card-phones">
            <div className={`card-phone card-phone--l ${project.phoneBezel ? "card-phone--bezel" : ""}`.trim()}>
              <img className="card-phone-screen" src={phoneScreens[0]} srcSet={project.phoneSrcSets[0]} sizes={PHONE_SIZES} loading="lazy" alt="" />
            </div>
            <div className={`card-phone card-phone--r ${project.phoneBezel ? "card-phone--bezel" : ""}`.trim()}>
              <img className="card-phone-screen" src={phoneScreens[2]} srcSet={project.phoneSrcSets[2]} sizes={PHONE_SIZES} loading="lazy" alt="" />
            </div>
            <div className={`card-phone card-phone--front ${project.phoneBezel ? "card-phone--bezel" : ""}`.trim()}>
              <img
                className="card-phone-screen"
                src={phoneScreens[1]}
                srcSet={project.phoneSrcSets[1]}
                sizes={PHONE_SIZES}
                loading="lazy"
                alt={`${t("projects.video-thumbnail-alt")} ${title}`}
              />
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
                srcSet={project.imageSrcSet}
                sizes={SCREENSHOT_SIZES}
                loading="lazy"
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

        {context && (
          <span className="card-eyebrow">
            <span className="card-eyebrow-text">{context}</span>
          </span>
        )}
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
    </CardTag>
  );
}
