import "./style.css";
import { useEffect, useRef } from "react";
import { useConfig } from "../../contexts/config";
import { usePillIndicator } from "../../hooks/usePillIndicator";
import { keys } from "../../locales/keys";
import { skills } from "../../data/skills";
import { projects } from "../../data/projects";

export default function Filter({ value, onChange }) {
  const { t } = useConfig();
  const trackRef = useRef(null);

  const chips = [
    { key: "all", label: t("projects.all"), count: projects.length },
    ...skills
      .filter((skill) => !skill.hide)
      .map((skill) => ({
        key: skill.id,
        label: t(keys.skill(skill.id).name),
        count: projects.filter((project) =>
          project.skills.some((projectSkill) => projectSkill.id === skill.id)
        ).length,
      }))
      .filter((chip) => chip.count > 0),
  ];

  const { indicatorRef, registerItem } = usePillIndicator(value, [chips.length]);

  // Atualiza o fade das bordas (mobile) conforme a posição do scroll: só
  // aparece do lado em que ainda há chips para revelar.
  function updateEdgeFade() {
    const track = trackRef.current;
    if (!track) return;

    const max = track.scrollWidth - track.clientWidth;
    track.style.setProperty("--fl", max > 1 && track.scrollLeft > 4 ? "0" : "1");
    track.style.setProperty(
      "--fr",
      max > 1 && track.scrollLeft < max - 4 ? "0" : "1"
    );
  }

  
  // Centraliza o chip ativo na faixa com scroll horizontal (mobile), sem
  // afetar o layout de desktop, que não tem overflow.
  useEffect(() => {
    const track = trackRef.current;
    const active = track?.querySelector('[data-active="true"]');
    if (!track || !active) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const x = Math.max(
      0,
      active.offsetLeft - (track.clientWidth - active.offsetWidth) / 2
    );

    track.scrollTo({ left: x, behavior: reduceMotion ? "auto" : "smooth" });
    updateEdgeFade();
  }, [value]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateEdgeFade();
    track.addEventListener("scroll", updateEdgeFade, { passive: true });
    window.addEventListener("resize", updateEdgeFade);

    return () => {
      track.removeEventListener("scroll", updateEdgeFade);
      window.removeEventListener("resize", updateEdgeFade);
    };
  }, [chips.length]);

  return (
    <div
      className="pill-track filter"
      role="toolbar"
      aria-label={t("projects.filter-by")}
      ref={trackRef}
    >
      <span className="pill-indicator" aria-hidden="true" ref={indicatorRef} />

      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          ref={registerItem(chip.key)}
          className="pill-item"
          data-active={value === chip.key}
          aria-pressed={value === chip.key}
          onClick={() => onChange(chip.key)}
        >
          {chip.label}
          <span className="filter-count">{chip.count}</span>
        </button>
      ))}
    </div>
  );
}
