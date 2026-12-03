import "./style.css";
import React, { useState } from "react";

import pic from "../../assets/about-picture.webp";
import { useConfig } from "../../contexts/config";
import EngineerView from "./EngineerView";
import PersonView from "./PersonView";
import Switcher from "../Switcher";

const ENGINEER_ICON = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="8 6 2 12 8 18" />
    <polyline points="16 6 22 12 16 18" />
  </svg>
);

const PERSON_ICON = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" />
  </svg>
);

export default function About() {
  const { t } = useConfig();

  const [view, setView] = useState("engineer");

  const VIEWS = {
    engineer: <EngineerView />,
    person: <PersonView />,
  };

  return (
    <section className="container" id="about" data-aos="fade-up">
      <h2 className="code">{t("home.about.title")}</h2>

      <div className="about-intro">
        <p className="about-intro-note">{t("home.about.switch.intro.note")}</p>
        <Switcher
          ariaLabel="About me views"
          value={view}
          onChange={setView}
          options={[
            {
              value: "engineer",
              icon: ENGINEER_ICON,
              title: t("home.about.switch.engineer.title"),
              label: t("home.about.switch.engineer.label"),
            },
            {
              value: "person",
              icon: PERSON_ICON,
              title: t("home.about.switch.person.title"),
              label: t("home.about.switch.person.label"),
            },
          ]}
        />
      </div>

      {VIEWS[view]}

      <span className="code close">{t("home.about.title")}</span>
    </section>
  );
}
