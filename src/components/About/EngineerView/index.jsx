import "./style.css";
import { useConfig } from "../../../contexts/config";
import { keys } from "../../../locales/keys";

import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

// Childhood images
import childhood1 from "../../../assets/about/soletrados.webp";
import childhood1Set from "../../../assets/about/soletrados.webp?w=480;720;960;1280&format=webp&quality=88&withoutEnlargement&as=srcset";
import childhood2 from "../../../assets/about/graduating.jpg";
import childhood2Set from "../../../assets/about/graduating.jpg?w=480;720;960;1280&format=webp&quality=88&withoutEnlargement&as=srcset";
import childhood3 from "../../../assets/about/kid-me.webp";
import childhood3Set from "../../../assets/about/kid-me.webp?w=480;720;960;1280&format=webp&quality=88&withoutEnlargement&as=srcset";

// ETEC images
import etec1 from "../../../assets/about/selfie-etec.webp";
import etec1Set from "../../../assets/about/selfie-etec.webp?w=480;720;960;1280&format=webp&quality=88&withoutEnlargement&as=srcset";
import etec4 from "../../../assets/about/tcc-etec.webp";
import etec4Set from "../../../assets/about/tcc-etec.webp?w=480;720;960;1280&format=webp&quality=88&withoutEnlargement&as=srcset";
import etec3 from "../../../assets/about/etec-team.webp";
import etec3Set from "../../../assets/about/etec-team.webp?w=480;720;960;1280&format=webp&quality=88&withoutEnlargement&as=srcset";

// FIAP images
import fiapAward from "../../../assets/about/award.webp";
import fiapAwardSet from "../../../assets/about/award.webp?w=480;720;960;1280&format=webp&quality=88&withoutEnlargement&as=srcset";
import fiapGraduation from "../../../assets/about/fiap-graduation.webp";
import fiapGraduationSet from "../../../assets/about/fiap-graduation.webp?w=480;720;960;1280&format=webp&quality=88&withoutEnlargement&as=srcset";
import fiapB3Presentation from "../../../assets/about/b3-presentation.webp";
import fiapB3PresentationSet from "../../../assets/about/b3-presentation.webp?w=480;720;960;1280&format=webp&quality=88&withoutEnlargement&as=srcset";
import coding from "../../../assets/main-picture-hd.webp";
import codingSet from "../../../assets/main-picture-hd.webp?w=480;720;960;1280&format=webp&quality=88&withoutEnlargement&as=srcset";

// Global experience images
import greece from "../../../assets/about/greece.webp";
import greeceSet from "../../../assets/about/greece.webp?w=480;720;960;1280&format=webp&quality=88&withoutEnlargement&as=srcset";
import colosseum from "../../../assets/about/colosseum.webp";
import colosseumSet from "../../../assets/about/colosseum.webp?w=480;720;960;1280&format=webp&quality=88&withoutEnlargement&as=srcset";
import graduation from "../../../assets/about/graduation.webp";
import graduationSet from "../../../assets/about/graduation.webp?w=480;720;960;1280&format=webp&quality=88&withoutEnlargement&as=srcset";

import { useEffect, useRef, useState } from "react";
import { ScrollSmoother } from "gsap/ScrollSmoother";

// Same breakpoint as the stacked timeline in style.css.
const STACKED_LAYOUT = "(max-width: 1085px)";
// Slightly longer than the .ae-body transition.
const STORY_TRANSITION_MS = 520;
const NAVBAR_CLEARANCE = 96;

// The page is scrolled by GSAP ScrollSmoother, which native scrollIntoView
// cannot move.
function scrollToItem(item, smooth) {
  const smoother = ScrollSmoother.get();

  if (smoother) smoother.scrollTo(item, smooth, `top ${NAVBAR_CLEARANCE}px`);
  else window.scrollBy({ top: item.getBoundingClientRect().top - NAVBAR_CLEARANCE, behavior: smooth ? "smooth" : "auto" });
}

const MILESTONES = [
  {
    id: "milestone-1",
    year: "2014",
    images: [
      { id: "spelling-bee", src: childhood1, srcSet: childhood1Set },
      { id: "toddler", src: childhood3, srcSet: childhood3Set },
      { id: "school-graduation", src: childhood2, srcSet: childhood2Set },
    ],
  },
  {
    id: "milestone-2",
    year: "2019",
    images: [
      { id: "badge", src: etec1, srcSet: etec1Set },
      { id: "final-project", src: etec4, srcSet: etec4Set, fit: "contain" },
      { id: "classmates", src: etec3, srcSet: etec3Set, fit: "contain" },
    ],
  },
  {
    id: "milestone-3",
    year: "2022",
    images: [
      { id: "award", src: fiapAward, srcSet: fiapAwardSet },
      { id: "graduation", src: fiapGraduation, srcSet: fiapGraduationSet },
      { id: "hackathon", src: coding, srcSet: codingSet },
      { id: "b3-presentation", src: fiapB3Presentation, srcSet: fiapB3PresentationSet, fit: "contain" },
    ],
  },
  {
    id: "milestone-4",
    year: "2024-25",
    images: [
      { id: "malta-certificate", src: graduation, srcSet: graduationSet },
      { id: "greece", src: greece, srcSet: greeceSet },
      { id: "colosseum", src: colosseum, srcSet: colosseumSet },
    ],
  },
];

export default function EngineerView() {
  const { t } = useConfig();

  const [activeMilestone, setActiveMilestone] = useState(MILESTONES[0]);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const scrollTimeoutRef = useRef(null);
  const images = activeMilestone.images;

  useEffect(() => () => clearTimeout(scrollTimeoutRef.current), []);

  function openMilestone(milestone, item) {
    if (milestone.id === activeMilestone.id) return;
    setActiveMilestone(milestone);
    setActiveImageIndex(0);

    if (!window.matchMedia(STACKED_LAYOUT).matches) return;

    // Wait for the previous story to collapse, otherwise the item is still moving.
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    clearTimeout(scrollTimeoutRef.current);
    scrollTimeoutRef.current = setTimeout(
      () => scrollToItem(item, !reducedMotion),
      reducedMotion ? 0 : STORY_TRANSITION_MS,
    );
  }

  function goTo(offset) {
    setActiveImageIndex((index) => (index + offset + images.length) % images.length);
  }

  const renderGallery = (variant, milestone = activeMilestone) => {
    const milestoneKeys = keys.milestone(milestone.id);
    const { images } = milestone;
    // A closing story keeps its photo while it collapses, starting from the first one.
    const index = milestone.id === activeMilestone.id ? activeImageIndex : 0;
    const image = images[index] ?? images[0];

    return (
    <figure className={`ae-ph ae-ph-${variant}`} key={`${variant}-${milestone.id}`}>
      <button type="button" className="ae-img" onClick={() => goTo(1)}>
        <img
          key={image.id}
          src={image.src}
          srcSet={image.srcSet}
          sizes={variant === "side" ? "640px" : "(max-width: 480px) 130vw, 640px"}
          alt={t(milestoneKeys.image(image.id))}
          loading="lazy"
          style={{ objectFit: image.fit ?? "cover" }}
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
          {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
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

      <figcaption>{t(milestoneKeys.image(image.id))}</figcaption>
    </figure>
    );
  };

  return (
    <div className="about engineer-view">
      <p className="ae-intro">{t("home.about.engineer-intro")}</p>

      <p className="milestones-hint">
        {t("home.about.milestones-hint")}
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
                onClick={(e) => openMilestone(milestone, e.currentTarget)}
                onFocus={(e) => openMilestone(milestone, e.currentTarget)}
              >
                <span className="ae-y">
                  {milestone.year.includes("-")
                    ? (() => {
                        const [from, to] = milestone.year.split("-");
                        return <>{from}-<wbr />{to}</>;
                      })()
                    : milestone.year}
                </span>
                <span className="ae-tag">// {t(milestoneKeys.tag)}</span>
                <h3 className="ae-t">
                  <span>{t(milestoneKeys.title)}</span>
                </h3>
                <div className="ae-body">
                  <div className="ae-body-inner">
                    <p className="ae-d">{t(milestoneKeys.description)}</p>
                    {renderGallery("inline", milestone)}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        {renderGallery("side")}
      </div>
    </div>
  );
}
