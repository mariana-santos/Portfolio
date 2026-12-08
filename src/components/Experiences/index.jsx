import "./style.css";
import { useConfig } from "../../contexts/config";
import { useState } from "react";

import { LuBriefcase, LuGraduationCap } from "react-icons/lu";

import ExperienceDetails from "../ExperienceDetails";
import Timeline from "../Timeline";
import Switcher from "../Switcher";
import Heading from "../Heading";

import { experiences } from "../../data/experiences";

export default function Experiences() {
  const { t } = useConfig();
  const [selectedOption, setSelectedOption] = useState("work");

  const filteredExperiences = experiences.filter(
    experience => experience.type === selectedOption
  );

  return (
    <section className="container" id="experience" data-aos="fade-up">
      <Heading eyebrow={t("experiences.title")} title={t("experiences.heading")} />

      <div className="experiences-wrapper">
        <div className="experiences-intro">
          <p className="experiences-intro-note">{t("experiences.filter-hint")}</p>

          <Switcher
            ariaLabel={t("experiences.title")}
            value={selectedOption}
            onChange={setSelectedOption}
            options={[
              {
                value: "work",
                icon: <LuBriefcase />,
                title: t("experiences.filter-work"),
              },
              {
                value: "academic",
                icon: <LuGraduationCap />,
                title: t("experiences.filter-academic"),
              },
            ]}
          />
        </div>

        <Timeline
          items={filteredExperiences}
          renderItem={(experience) => <ExperienceDetails experience={experience} />}
        />
      </div>
    </section>
  );
}
