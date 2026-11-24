import "./style.css";
import Card from "../Card";
import Filter from "../Filter";
import { useConfig } from "../../contexts/config";
import { useState } from "react";

import { projects, comingSoonProjects } from "../../data/projects";

export default function Projects({ setIsOpen, setSelected }) {
  const { t } = useConfig();

  const [filterSelected, setFilterSelected] = useState("all");

  const filteredProjects =
    filterSelected === "all"
      ? projects
      : projects.filter((project) =>
          project.skills.some((skill) => skill.id === filterSelected)
        );

  const featuredProjects = filteredProjects.filter(
    (project) => project.relevant
  );
  const moreProjects = filteredProjects.filter(
    (project) => !project.relevant
  );

  return (
    <section className="container" id="projects">
      <div className="projects-header">
        <h2 className="code">{t("projects.title")}</h2>

        <Filter value={filterSelected} onChange={setFilterSelected} />
      </div>

      {featuredProjects.length > 0 && (
        <div className="projects-group">
          <p className="section-label">{t("projects.featured")}</p>

          <div className="wrap-projects">
            {featuredProjects.map((project) => (
              <Card
                setIsOpen={setIsOpen}
                project={project}
                setSelected={setSelected}
                key={project.id}
              />
            ))}
          </div>
        </div>
      )}

      {moreProjects.length > 0 && (
        <div className="projects-group">
          <p className="section-label">{t("projects.more-projects")}</p>

          <div className="wrap-projects">
            {moreProjects.map((project) => (
              <Card
                setIsOpen={setIsOpen}
                project={project}
                setSelected={setSelected}
                key={project.id}
              />
            ))}
          </div>
        </div>
      )}

      <div className="projects-group">
        <p className="section-label">{t("projects.coming-soon")}</p>

        <div className="wrap-projects">
          {comingSoonProjects.map((project) => (
            <div className="coming-soon-card" key={project.id}>
              <h3>{t(`projects.comingSoon.${project.id}.title`)}</h3>
              <p>{t(`projects.comingSoon.${project.id}.description`)}</p>
            </div>
          ))}
        </div>
      </div>

      <h2 className="code close">{t("projects.title")}</h2>
    </section>
  );
}
