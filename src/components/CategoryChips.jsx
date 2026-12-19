import { categories } from '../data/categories.js'

export default function CategoryChips({ active, onChange, counts }) {
  return (
    <nav className="chips" aria-label="Filter by category">
      {categories.map((cat) => (
        <button
          key={cat.id}
          type="button"
          className={`chip ${active === cat.id ? 'chip-active' : ''}`}
          style={{ '--chip-color': cat.color }}
          onClick={() => onChange(cat.id)}
          aria-pressed={active === cat.id}
          title={cat.hint}
        >
          <span className="chip-emoji" aria-hidden="true">{cat.emoji}</span>
          {cat.label}
          <span className="chip-count">{counts[cat.id] ?? 0}</span>
        </button>
      ))}
    </nav>
  )
}
