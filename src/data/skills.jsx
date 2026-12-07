import {
  BiLogoJavascript,
  BiLogoTypescript,
  BiLogoReact,
  BiLogoGit,
  BiLogoTailwindCss,
  BiLogoJquery,
} from "react-icons/bi";

import {
  SiNextdotjs,
  SiMui,
  SiBootstrap,
  SiStyledcomponents,
  SiRadixui,
  SiKotlin,
  SiCypress,
  SiVitest,
  SiTestinglibrary,
} from "react-icons/si";

import { IoLanguageSharp, IoDocumentTextOutline } from "react-icons/io5";
import { VscDebugConsole } from "react-icons/vsc";
import { HiOutlineTemplate } from "react-icons/hi";
import { PiPaintBrushDuotone } from "react-icons/pi";

import { BsFillDatabaseFill, BsWordpress } from "react-icons/bs";
import { DiSass } from "react-icons/di";

import figmaLogo from "../assets/skills-logos/figma.webp";
import javaLogo from "../assets/skills-logos/java.webp";
import pythonLogo from "../assets/skills-logos/python.webp";
import scrumLogo from "../assets/skills-logos/scrum.webp";
import chackraUILogo from "../assets/skills-logos/chackra-ui.webp";
import webflowLogo from "../assets/skills-logos/webflow.png";

export const skills = [
  {
    id: "javascript",
    type: "language",
    icon: { lib: "bi", name: "BiLogoJavascript", color: "#F4CB0B" },
  },
  {
    id: "typescript",
    type: "language",
    icon: { lib: "bi", name: "BiLogoTypescript", color: "#007BCD" },
  },
  {
    id: "react",
    type: "library",
    icon: { lib: "bi", name: "BiLogoReact", color: "#61DBFB" },
  },
  {
    id: "react-native",
    type: "library",
    icon: { lib: "bi", name: "BiLogoReact", color: "#61DBFB" },
  },
  {
    id: "git",
    type: "tool",
    icon: { lib: "bi", name: "BiLogoGit", color: "#F05033" },
    hide: true,
  },
  {
    id: "next",
    type: "library",
    icon: { lib: "si", name: "SiNextdotjs", color: "#000" },
  },
  {
    id: "scrum",
    type: "tool",
    icon: { lib: "img", src: scrumLogo, alt: "Scrum" },
  },
  {
    id: "sql",
    type: "other",
    icon: { lib: "bs", name: "BsFillDatabaseFill", color: "#0088D3" },
    hide: true,
  },
  {
    id: "scss",
    type: "other",
    icon: { lib: "di", name: "DiSass", color: "#e9639b" },
    hide: true,
  },
  {
    id: "wordpress",
    type: "platform",
    icon: { lib: "bs", name: "BsWordpress", color: "#444140" },
  },
  {
    id: "java",
    type: "language",
    icon: { lib: "img", src: javaLogo, alt: "Java" },
    hide: true,
  },
  {
    id: "python",
    type: "language",
    icon: { lib: "img", src: pythonLogo, alt: "Python" },
    hide: true,
  },
  {
    id: "figma",
    type: "platform",
    icon: { lib: "img", src: figmaLogo, alt: "Figma" },
  },
  {
    id: "material-ui",
    type: "library",
    icon: { lib: "si", name: "SiMui", color: "#007FFF" },
  },
  {
    id: "radix-ui",
    type: "library",
    icon: { lib: "si", name: "SiRadixui", color: "#007FFF" },
    hide: true,
  },
  {
    id: "bootstrap",
    type: "library",
    icon: { lib: "si", name: "SiBootstrap", color: "#7809F7" },
  },
  {
    id: "tailwind",
    type: "library",
    icon: { lib: "bi", name: "BiLogoTailwindCss", color: "#38BDF8" },
  },
  {
    id: "jquery",
    type: "library",
    icon: { lib: "bi", name: "BiLogoJquery", color: "#202124" },
    hide: true,
  },
  {
    id: "chakra",
    type: "library",
    icon: { lib: "img", src: chackraUILogo, alt: "Chakra UI" },
    hide: true,
  },
  {
    id: "node",
    type: "other",
    icon: { lib: "bi", name: "BiLogoJavascript", color: "#F4CB0B" },
    hide: true,
  },
  {
    id: "styled-components",
    type: "other",
    icon: { lib: "si", name: "SiStyledcomponents", color: "#FFCF48" },
    hide: true,
  },
  {
    id: "webflow",
    type: "platform",
    icon: { lib: "img", src: webflowLogo, alt: "Webflow" },
  },
  {
    id: "kotlin",
    type: "language",
    icon: { lib: "si", name: "SiKotlin", color: "#7F52FF" },
  },
  {
    id: "cypress",
    type: "tool",
    icon: { lib: "si", name: "SiCypress", color: "#17202C" },
  },
  {
    id: "vitest",
    type: "tool",
    icon: { lib: "si", name: "SiVitest", color: "#729B1A" },
  },
  {
    id: "react-testing-library",
    type: "tool",
    icon: { lib: "si", name: "SiTestinglibrary", color: "#E33332" },
  },
  {
    id: "wireframes",
    type: "other",
    icon: { lib: "hi", name: "HiOutlineTemplate", color: "#6B7280" },
    hide: true,
  },
  {
    id: "prototyping",
    type: "other",
    icon: { lib: "pi", name: "PiPaintBrushDuotone", color: "#6B7280" },
    hide: true,
  },
  {
    id: "automated-tests",
    type: "other",
    icon: null,
    hide: true,
  },
  {
    id: "debugging",
    type: "other",
    icon: { lib: "vsc", name: "VscDebugConsole", color: "#6B7280" },
    hide: true,
  },
  {
    id: "documentation",
    type: "other",
    icon: { lib: "io", name: "IoDocumentTextOutline", color: "#6B7280" },
    hide: true,
  },
  {
    id: "english-portuguese",
    type: "other",
    icon: { lib: "io", name: "IoLanguageSharp", color: "#6B7280" },
    hide: true,
  },
  {
    id: "claude",
    type: "tool",
    icon: { lib: "lu", name: "LuBot", color: "#6B7280" },
    hide: true,
  },
  {
    id: "claude-code",
    type: "tool",
    icon: { lib: "lu", name: "LuTerminal", color: "#6B7280" },
    hide: true,
  },
  {
    id: "claude-design",
    type: "tool",
    icon: { lib: "lu", name: "LuPenTool", color: "#6B7280" },
    hide: true,
  },
  {
    id: "cursor",
    type: "tool",
    icon: { lib: "lu", name: "LuTextCursor", color: "#6B7280" },
    hide: true,
  },
  {
    id: "mcp-agents",
    type: "other",
    icon: { lib: "lu", name: "LuNetwork", color: "#6B7280" },
    hide: true,
  },
  {
    id: "prompt-engineering",
    type: "other",
    icon: { lib: "lu", name: "LuSparkle", color: "#6B7280" },
    hide: true,
  },
];
