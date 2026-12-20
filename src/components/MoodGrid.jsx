import { moods } from '../data/moods.js'
import MoodIcon from '../art/MoodIcon.jsx'

// Two-tone round shortcuts, four to a row.
export default function MoodGrid({ onPick }) {
  return (
    <nav className="mood-grid" aria-label="Pick a mood">
      {moods.map((m) => (
        <button key={m.id} type="button" className="mood" onClick={() => onPick(m.id)} style={{ '--c': m.color, '--soft': m.soft }}>
          <span className="mood-icon">
            <MoodIcon id={m.id} />
          </span>
          <span className="mood-label">{m.label}</span>
        </button>
      ))}
    </nav>
  )
}
