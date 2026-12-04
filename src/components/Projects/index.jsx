import "./style.css";
import Card from "../Card";
import Filter from "../Filter";
import Heading from "../Heading";
import { useConfig } from "../../contexts/config";
import { useState } from "react";

import { projects, comingSoonProjects } from "../../data/projects";

export default function Projects({ setIsOpen, setSelected }) {
  const { t } = useConfig();

  const [filterSelected, setFilterSelected] = useState("all");

  function isHidden(project) {
    return (
      filterSelected !== "all" &&
      !project.skills.some((skill) => skill.id === filterSelected)
    );
  }

  return (
    <section className="container" id="projects">
      <div className="projects-header">
        <Heading eyebrow={t("projects.title")} title={t("projects.heading")} />

        <Filter value={filterSelected} onChange={setFilterSelected} />
      </div>

      <div className="wrap-projects">
        {projects.map((project) => (
          <Card project={project} hidden={isHidden(project)} key={project.id} />
        ))}

        {comingSoonProjects.map((project) => (
          <Card project={project} comingSoon key={project.id} />
        ))}
      </div>
    </section>
  );
}
