import {
  HiOutlineChatBubbleLeftRight,
  HiOutlineSquares2X2,
  HiOutlinePaintBrush,
  HiOutlineShieldCheck,
  HiOutlineCodeBracket
} from "react-icons/hi2";
import { LuSparkles } from "react-icons/lu";

import "./style.css";

import { useConfig } from "../../contexts/config";
import { keys } from "../../locales/keys";
import ExpertiseCard from "../ExpertiseCard";
import Heading from "../Heading";

import { getSkillById } from "../../utils/getSkillById";

// Skills por card: cada card mostra só as tecnologias relevantes para
// aquela frente
const SKILLS_BY_CARD = {
  "web": ["react", "next", "typescript", "javascript", "scss", "webflow"],
  "arch": ["typescript", "styled-components", "tailwind"],
  "ai": ["claude", "claude-code", "claude-design", "cursor", "mcp-agents", "prompt-engineering"],
  "ux": ["figma", "claude-design", "wireframes", "prototyping"],
  "test": ["automated-tests", "debugging", "cypress", "vitest", "react-testing-library"],
  "comm": ["english-portuguese", "scrum", "documentation"],
};

export default function Expertise() {
  const { t } = useConfig();

  const cards = [
    { key: "web", Icon: HiOutlineCodeBracket, highlighted: true },
    { key: "arch", Icon: HiOutlineSquares2X2 },
    { key: "test", Icon: HiOutlineShieldCheck },
    { key: "ai", Icon: LuSparkles, highlighted: true },
    { key: "ux", Icon: HiOutlinePaintBrush },
    { key: "comm", Icon: HiOutlineChatBubbleLeftRight },
  ].map((card) => {
    const expertiseKeys = keys.expertise(card.key);

    return {
      ...card,
      title: t(expertiseKeys.title),
      description: t(expertiseKeys.description),
      impact: t(expertiseKeys.impact),
      skills: SKILLS_BY_CARD[card.key].map(getSkillById),
    };
  });

  return (
    <section className="container" id="expertise" data-aos="fade-up">
      <Heading eyebrow={t("expertise.title")} title={t("expertise.heading")} />

      <div className="expertise-cards">
        {cards.map((card) => (
          <ExpertiseCard key={card.key} card={card} skills={card.skills} />
        ))}
      </div>
    </section>
  );
}
