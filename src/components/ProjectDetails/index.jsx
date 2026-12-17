import "./style.css";

import { BsFillPlayFill } from "react-icons/bs";

import { useConfig } from "../../contexts/config";
import { keys } from "../../locales/keys";

import { useEffect, useState } from "react";
import SkillPills from "../SkillPills";
import Seo, { SITE_URL } from "../Seo";

function roleFor(project, t) {
  if (project.role === "frontend-design") return t("projects.role-frontend-design");
  if (!project.team?.length) return t("projects.role-solo");
  if (project.category === "professional") return t("projects.role-frontend");
  return t("projects.role-developer");
}

export default function ProjectDetails({ project, isOpen }) {
  const { t } = useConfig();
  const [demoOpen, setDemoOpen] = useState(false);

  // Volta para a thumbnail (e para o vídeo) quando o modal é fechado, em vez
  // de deixar o iframe tocando escondido atrás do overlay.
  useEffect(() => {
    if (!isOpen) setDemoOpen(false);
  }, [isOpen]);

  const projectKeys = keys.project(project.id);
  const typeLabel = t(`projects.${project.category ?? "personal"}`);
  const outcome = t(projectKeys.story.outcome);
  const credits = t(projectKeys.story.credits);
  const subtitle = t(projectKeys.subtitle);

  return (
    <div className="pd">
      {isOpen && (
        <Seo
          title={`${project.title} — Mariana Santos`}
          description={typeof subtitle === "string" ? subtitle : project.title}
          path={`/projects/${project.id}`}
          image={new URL(project.image, SITE_URL).href}
        />
      )}
      <div className="pd-media">
        {demoOpen && project.video_id ? (
          <iframe
            src={`https://www.youtube.com/embed/${project.video_id}${
              project.params ? project.params : "?autoplay=1"
            }`}
            title={t("common.video-player-title")}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <img
            src={project.image}
            srcSet={project.imageSrcSet}
            sizes="(max-width: 768px) 100vw, 600px"
            alt={`${t("projects.image-alt")} ${project.title}`}
          />
        )}

        {!demoOpen && project.video_id && (
          <button className="pd-play" onClick={() => setDemoOpen(true)}>
            <span>
              <BsFillPlayFill />
            </span>
            {t("projects.watch-demo")}
          </button>
        )}
      </div>

      <div className="pd-heading pd-anim">
        <span className="pd-eyebrow">{t(projectKeys.contextLong)}</span>

        <h2>{project.title}</h2>
        <p>{t(projectKeys.subtitle)}</p>
      </div>

      <div className="pd-meta pd-anim">
        <div>
          <span className="pd-k">{t("projects.meta-role")}</span>
          <span className="pd-v">{roleFor(project, t)}</span>
        </div>
        <div>
          <span className="pd-k">{t("projects.meta-year")}</span>
          <span className={`pd-v ${project.year ? "" : "pd-tbd"}`}>
            {project.year ?? t("projects.year-tbd")}
          </span>
        </div>
        <div>
          <span className="pd-k">{t("projects.meta-type")}</span>
          <span className="pd-v">{typeLabel}</span>
        </div>
      </div>

      <div className="pd-skills pd-anim">
        <SkillPills skills={project.skills} />
      </div>

      <div className="pd-sec pd-anim">
        <h3>{t("projects.story-context-label")}</h3>
        <p>{t(projectKeys.story.context)}</p>
      </div>

      <div className="pd-sec pd-anim">
        <h3>{t("projects.story-build-label")}</h3>
        <p>{t(projectKeys.story.build)}</p>
      </div>

      {outcome && (
        <div className="pd-sec pd-anim">
          <h3>{t("projects.story-outcome-label")}</h3>
          <p>{outcome}</p>
        </div>
      )}

      {credits && (
        <div className="pd-sec pd-anim">
          <h3>{t("projects.story-credits-label")}</h3>
          <p>{credits}</p>
        </div>
      )}
    </div>
  );
}
