import "./style.css";
import { useConfig } from "../../../contexts/config";
import { keys } from "../../../locales/keys";

import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

// Childhood images
import childhood1 from "../../../assets/about/soletrados.jpg";
import childhood2 from "../../../assets/about/graduating.jpg";
import childhood3 from "../../../assets/about/kid-me.JPG";

// ETEC images
import etec1 from "../../../assets/about/selfie-etec.png";
import etec2 from "../../../assets/about/print-etec.png";
import etec4 from "../../../assets/about/tcc-etec.png";
import etec3 from "../../../assets/about/etec-team.jpg";

// FIAP images
import fiapAward from "../../../assets/about/award.jpeg";
import fiapGraduation from "../../../assets/about/fiap-graduation.jpeg";
import fiapB3Presentation from "../../../assets/about/b3-presentation.png";
import coding from "../../../assets/main-picture.jpg";

// Global experience images
import greece from "../../../assets/about/greece.jpeg";
import colosseum from "../../../assets/about/colosseum.jpeg";
import kudos from "../../../assets/about/kudos.svg";
import graduation from "../../../assets/about/graduation.jpeg";

import { useState } from "react";

const MILESTONES = [
  {
    id: "milestone-1",
    year: "2014",
    images: [
      { id: "spelling-bee", src: childhood1 },
      { id: "toddler", src: childhood3 },
      { id: "school-graduation", src: childhood2 },
    ],
  },
  {
    id: "milestone-2",
    year: "2019",
    images: [
      { id: "badge", src: etec1 },
      { id: "exam-result", src: etec2 },
      { id: "final-project", src: etec4 },
      { id: "classmates", src: etec3 },
    ],
  },
  {
    id: "milestone-3",
    year: "2022",
    images: [
      { id: "award", src: fiapAward },
      { id: "graduation", src: fiapGraduation },
      { id: "hackathon", src: coding },
      { id: "b3-presentation", src: fiapB3Presentation },
    ],
  },
  {
    id: "milestone-4",
    year: "2024-25",
    images: [
      { id: "malta-certificate", src: graduation },
      { id: "greece", src: greece },
      { id: "colosseum", src: colosseum },
      { id: "kudos", src: kudos },
    ],
  },
];

export default function EngineerView() {
  const { t } = useConfig();

  const [activeMilestone, setActiveMilestone] = useState(MILESTONES[0]);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const activeMilestoneKeys = keys.milestone(activeMilestone.id);
  const images = activeMilestone.images;
  const activeImage = images[activeImageIndex] ?? images[0];

  function openMilestone(milestone) {
    if (milestone.id === activeMilestone.id) return;
    setActiveMilestone(milestone);
    setActiveImageIndex(0);
  }

  function goTo(offset) {
    setActiveImageIndex((index) => (index + offset + images.length) % images.length);
  }

  return (
    <div className="about engineer-view">
      <p className="ae-intro">{t("home.about.engineer-intro")}</p>

      <p className="milestones-hint">
        <span>// {t("home.about.milestones-hint")}</span>
        <span className="milestones-hint-arrow" aria-hidden="true">↓</span>
      </p>

      <div className="ae">
        <ol className="ae-tl">
          {MILESTONES.map((milestone) => {
            const milestoneKeys = keys.milestone(milestone.id);
            const isActive = milestone.id === activeMilestone.id;

            return (
              <li
                key={milestone.id}
                className={`ae-it ${isActive ? "on" : ""}`.trim()}
                tabIndex={0}
                onClick={() => openMilestone(milestone)}
                onFocus={() => openMilestone(milestone)}
                onMouseEnter={() => openMilestone(milestone)}
              >
                <span className="ae-y">{milestone.year}</span>
                <span className="ae-tag">// {t(milestoneKeys.tag)}</span>
                <h3 className="ae-t">{t(milestoneKeys.title)}</h3>
                {isActive && <p className="ae-d">{t(milestoneKeys.description)}</p>}
              </li>
            );
          })}
        </ol>

        <figure className="ae-ph ae-ph-side">
          <button type="button" className="ae-img" onClick={() => goTo(1)}>
            <img
              src={activeImage.src}
              alt={t(activeMilestoneKeys.image(activeImage.id))}
              loading="lazy"
            />
          </button>

          <div className="ae-ctl">
            <button
              type="button"
              className="ae-nav"
              onClick={() => goTo(-1)}
              aria-label={t("common.previous")}
            >
              <LuChevronLeft />
            </button>
            <span className="ae-cnt">
              {String(activeImageIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="ae-nav"
              onClick={() => goTo(1)}
              aria-label={t("common.next")}
            >
              <LuChevronRight />
            </button>
          </div>

          <figcaption>{t(activeMilestoneKeys.image(activeImage.id))}</figcaption>
        </figure>
      </div>
    </div>
  );
}
