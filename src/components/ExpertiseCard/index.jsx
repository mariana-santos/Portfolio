import SkillPills from '../SkillPills';
import './style.css'

import { MdOutlineArrowOutward } from "react-icons/md";

export default function ExpertiseCard({ card, skills }) {
  return (
    <div
      className={`expertise-card ${card.highlighted ? "highlighted" : ""}`.trim()}
      key={card.key}
      style={{ gridArea: card.key }}
    >
      <h3 className="expertise-card-title">{card.title}</h3>
      <div className="expertise-card-description">
        {card.description.map((desc, index) => (
          <p key={index}>{desc}</p>
        ))}
      </div>
      <div className="impact-badges">
        {card.impact.map((impact, index) => {
          const statMatch = /^([+-]?\d+%)\s+(.+)$/.exec(impact);

          if (statMatch) {
            return (
              <span className="impact-stat" key={index}>
                <span className="impact-stat-n">{statMatch[1]}</span>
                <span className="impact-stat-c">{statMatch[2]}</span>
              </span>
            );
          }

          return (
            <span className="impact-badge" key={index}>
              <span className="impact-icon"><MdOutlineArrowOutward /></span>
              {impact}
            </span>
          );
        })}
      </div>

      <SkillPills skills={skills} bordered />

      <card.Icon className="card-icon" />
    </div>
  )
}