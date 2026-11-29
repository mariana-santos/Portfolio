import './style.css'

export default function Tooltip ({ trigger, content, className }) {
  return (
    <div className={`tooltip-container ${className ?? ''}`}>
      <div className="tooltip-trigger">{trigger}</div>
      <span className="tooltip-content">{content}</span>
    </div>
  )
}