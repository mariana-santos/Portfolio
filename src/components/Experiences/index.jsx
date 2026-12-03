import "./style.css";
import { useConfig } from "../../contexts/config";
import { useState } from "react";

import { LuBriefcase, LuGraduationCap } from "react-icons/lu";

import ExperienceDetails from "../ExperienceDetails";
import Timeline from "../Timeline";
import Switcher from "../Switcher";

import { experiences } from "../../data/experiences";

export default function Experiences() {
  const { t } = useConfig();
  const [selectedOption, setSelectedOption] = useState("work");

  const filteredExperiences = experiences.filter(
    experience => experience.type === selectedOption
  );

  return (
    <section className="container" id="experience" data-aos="fade-up">
      <h2 className="code">{t("experiences.title")}</h2>

      <div className="experiences-wrapper">
        <Switcher
          ariaLabel={t("experiences.title")}
          value={selectedOption}
          onChange={setSelectedOption}
          options={[
            {
              value: "work",
              icon: <LuBriefcase />,
              title: t("experiences.filter-work"),
              label: t("experiences.filter-work-label"),
            },
            {
              value: "academic",
              icon: <LuGraduationCap />,
              title: t("experiences.filter-academic"),
              label: t("experiences.filter-academic-label"),
            },
          ]}
        />

        <Timeline
          items={filteredExperiences}
          renderItem={(experience) => <ExperienceDetails experience={experience} />}
        />
      </div>

      <h2 className="code close">{t("experiences.title")}</h2>
    </section>
  );
}
