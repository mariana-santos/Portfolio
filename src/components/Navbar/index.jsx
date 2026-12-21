import { useState, React, useEffect } from "react";
import "./style.css";

import { FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";

import { useConfig } from "../../contexts/config";
import { usePillIndicator } from "../../hooks/usePillIndicator";

import { HashLink } from "react-router-hash-link";
import { useLocation } from "react-router-dom";

import resumePt from "../../assets/curriculo-mariana-2026.pdf";
import resumeEn from "../../assets/resume-mariana-2026.pdf";

import { scrollToHash } from "../../utils/scrollToHash";

const RESUME_BY_LANGUAGE = { en: resumeEn, pt: resumePt };

const PILL_LINKS = [
  { key: "home", to: "/#hero", sectionId: "hero" },
  { key: "about", to: "/#about", sectionId: "about" },
  { key: "experience", to: "/#experience", sectionId: "experience" },
  { key: "skills", to: "/#expertise", sectionId: "expertise" },
  { key: "projects", to: "/#projects", sectionId: "projects" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(null);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  const { language, setLanguage, theme, setTheme, t } = useConfig();
  const location = useLocation();
  const resumeHref = RESUME_BY_LANGUAGE[language] ?? resumeEn;

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  useEffect(() => {
    // The native position: ScrollSmoother's own value still lags when the
    // scroll event fires.
    let lastY = window.scrollY;

    function handleScroll() {
      const y = window.scrollY;
      // Read now: the state updater below may run after lastY has moved on.
      const delta = y - lastY;
      lastY = y;

      setScrolled(y > 80);
      setHidden((prev) => {
        if (delta > 6 && y > 320) return true;
        if (delta < -6 || y <= 320) return false;
        return prev;
      });
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuOpen && !event.target.closest(".menu-wrapper"))
        setMenuOpen(false);
    }

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (location.pathname !== "/") return;

    const sections = PILL_LINKS
      .filter((link) => link.sectionId)
      .map((link) => document.getElementById(link.sectionId))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [location.pathname]);

  function isPillActive({ sectionId, to }) {
    return sectionId
      ? location.pathname === "/" && activeSection === sectionId
      : location.pathname === to;
  }

  const activeLinkKey = PILL_LINKS.find(isPillActive)?.key;
  const { indicatorRef, registerItem } = usePillIndicator(activeLinkKey, [
    location.pathname,
    language,
  ]);

  const { indicatorRef: langIndicatorRef, registerItem: registerLangItem } =
    usePillIndicator(language);

  return (
    <header>
      <nav
        className={`navbar ${scrolled ? "scrolled" : ""} ${
          hidden && !menuOpen ? "nav-hidden" : ""
        }`}
      >
        <div className="navbar-inner">
          <HashLink
            to="/#hero"
            className="logo"
            scroll={scrollToHash}
            aria-label={t("navbar.logo-alt")}
          >
            <span className="nv-logo" aria-hidden="true">
              mari
              <span className="nv-cur">
                <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
                  <path
                    d="M4 2l16 9-7 1.6L9.8 20z"
                    fill="rgb(149,49,244)"
                    stroke="#fff"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </span>
          </HashLink>

          <div className="pill-track pill-nav" aria-label="Main">
            <span
              className="pill-indicator"
              aria-hidden="true"
              ref={indicatorRef}
            />
            {PILL_LINKS.map((link) => (
              <HashLink
                key={link.key}
                to={link.to}
                ref={registerItem(link.key)}
                className="pill-item"
                aria-current={isPillActive(link) ? "page" : undefined}
                data-active={isPillActive(link)}
                scroll={scrollToHash}
              >
                {t(`navbar.${link.key}`)}
              </HashLink>
            ))}
          </div>
        
          <div className="menu-wrapper">
            <div
              className="pill-track language-switcher"
              role="group"
              aria-label="Language"
            >
              <span
                className="pill-indicator"
                aria-hidden="true"
                ref={langIndicatorRef}
              />
              <button
                type="button"
                ref={registerLangItem("en")}
                className="pill-item lang-btn"
                data-active={language === "en"}
                onClick={() => setLanguage("en")}
              >
                EN
              </button>
              <button
                type="button"
                ref={registerLangItem("pt")}
                className="pill-item lang-btn"
                data-active={language === "pt"}
                onClick={() => setLanguage("pt")}
              >
                PT
              </button>
            </div>

            <div
              className="theme-toggle"
              role="button"
              aria-label={
                theme === "light" ? "Switch to dark mode" : "Switch to light mode"
              }
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              <div className={`theme-switcher ${theme}`}>
                <FiMoon className="moon" />
                <FiSun className="sun" />
              </div>
            </div>
            
            <a href={resumeHref} download className="resume-pill">
              {t("navbar.cv")} ↓
            </a>

            <div
              className="hamburguer-toggle"
              role="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <div className={`hamburguer-switcher ${menuOpen ? "open" : "closed"}`}>
                <FiMenu className="menu-icon" />
                <FiX className="close-icon" />
              </div>
            </div>

            <ul
              className={
                menuOpen !== null ? (menuOpen ? "opened" : "closed") : undefined
              }
              onClick={() => menuOpen && setMenuOpen(false)}
            >
              {PILL_LINKS.map((link) => (
                <li key={link.key}>
                  <HashLink
                    to={link.to}
                    className="pill-item"
                    aria-current={isPillActive(link) ? "page" : undefined}
                    data-active={isPillActive(link)}
                    scroll={scrollToHash}
                  >
                    {t(`navbar.${link.key}`)}
                  </HashLink>
                </li>
              ))}

              <li>
                <a href={resumeHref} download className="resume-pill">
                  {t("navbar.cv")} ↓
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {menuOpen && <div className="fade fade-menu show" />}
    </header>
  );
}
