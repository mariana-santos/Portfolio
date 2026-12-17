import "./style.css";

import { AiOutlineClose, AiOutlineGithub } from "react-icons/ai";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import { BsFillPlayFill } from "react-icons/bs";
import figmaLogo from "../../assets/skills-logos/figma.webp";

import { useEffect, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { useModal } from "../../contexts/modal";
import { useConfig } from "../../contexts/config";
import { projects } from "../../data/projects";
import ProjectDetails from "../ProjectDetails";

export default function Modal() {
  const panelRef = useRef(null);
  const { t } = useConfig();
  const { activeProjectId, openProject, closeModal } = useModal();

  const rawIndex = projects.findIndex((p) => p.id === activeProjectId);
  const isOpen = rawIndex !== -1;

  // Mantém o último projeto exibido durante a transição de fechamento, em
  // vez de voltar ao índice 0 enquanto o painel ainda está desaparecendo.
  const lastIndexRef = useRef(0);
  if (rawIndex !== -1) lastIndexRef.current = rawIndex;
  const activeIndex = lastIndexRef.current;
  const project = projects[activeIndex];

  const dirRef = useRef(1);
  const wasOpenRef = useRef(false);

  function goTo(offset) {
    dirRef.current = offset > 0 ? 1 : -1;
    const nextIndex =
      (activeIndex + offset + projects.length) % projects.length;
    openProject(projects[nextIndex].id, { replace: true });
  }

  // Anima a entrada do conteúdo: um fade+subida com stagger na primeira
  // abertura, e um fade+slide na direção da navegação ao trocar de projeto.
  useLayoutEffect(() => {
    if (!isOpen || !panelRef.current) {
      wasOpenRef.current = isOpen;
      return;
    }

    const justOpened = !wasOpenRef.current;
    wasOpenRef.current = true;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    if (justOpened) {
      const targets = panelRef.current.querySelectorAll(".pd-anim");
      gsap.fromTo(
        targets,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, delay: 0.25, ease: "power2.out" }
      );
    } else {
      const targets = panelRef.current.querySelectorAll(".pd-media, .pd-anim");
      gsap.fromTo(
        targets,
        { opacity: 0, x: 18 * dirRef.current },
        { opacity: 1, x: 0, duration: 0.45, stagger: 0.04, ease: "power2.out" }
      );
    }
  }, [isOpen, activeIndex]);

  // Fecha o modal ao clicar fora dele
  useEffect(() => {
    function handleClickOutside(event) {
      if (!isOpen) return;
      if (panelRef.current && !panelRef.current.contains(event.target)) {
        closeModal();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, closeModal]);

  // Fecha com Esc, navega com as setas
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") closeModal();
      if (event.key === "ArrowLeft") goTo(-1);
      if (event.key === "ArrowRight") goTo(1);
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, activeIndex]);

  // Pausa o ScrollSmoother enquanto o modal está aberto para travar o fundo
  useEffect(() => {
    ScrollSmoother.get()?.paused(isOpen);

    return () => {
      ScrollSmoother.get()?.paused(false);
    };
  }, [isOpen]);

  // Renderiza dentro de #smooth-wrapper (não #smooth-content, que tem
  // transform do GSAP) para herdar a classe de tema e ainda assim manter o
  // position: fixed relativo à viewport, e não ao container.
  return createPortal(
    <div className={`pp-root ${isOpen ? "open" : ""}`}>
      <button
        type="button"
        className="pp-ov"
        onClick={closeModal}
        aria-label={t("common.close")}
      />

      <aside className="pp" ref={panelRef}>
        <div className="pp-head">
          <span>
            <span className="pp-current">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            {" / "}
            <span>{String(projects.length).padStart(2, "0")}</span>
          </span>

          <div className="pp-nav">
            <button
              type="button"
              className="pp-ib"
              onClick={() => goTo(-1)}
              aria-label={t("common.previous")}
            >
              <HiChevronLeft />
            </button>
            <button
              type="button"
              className="pp-ib"
              onClick={() => goTo(1)}
              aria-label={t("common.next")}
            >
              <HiChevronRight />
            </button>
            <button
              type="button"
              className="pp-ib pp-close"
              onClick={closeModal}
              aria-label={t("common.close")}
            >
              <AiOutlineClose />
            </button>
          </div>
        </div>

        <div className="pp-scroll">
          <ProjectDetails project={project} isOpen={isOpen} key={project.id} />
        </div>

        {(project.github || project.figma || project.deploy) && (
          <div className="pp-foot">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="pb pb-g"
              >
                <AiOutlineGithub />
                GitHub
              </a>
            )}

            {project.figma && (
              <a
                href={project.figma}
                target="_blank"
                rel="noreferrer"
                className="pb pb-g"
              >
                <img
                  src={figmaLogo}
                  alt={t("projects.figma-logo-alt")}
                  className="pb-figma-icon"
                />
                Figma
              </a>
            )}

            {project.deploy && (
              <a
                href={project.deploy}
                target="_blank"
                rel="noreferrer"
                className="pb pb-p"
              >
                <BsFillPlayFill />
                {t("projects.test")}
              </a>
            )}
          </div>
        )}
      </aside>
    </div>,
    document.getElementById("smooth-wrapper") ?? document.body
  );
}
