import { categories } from '../data/categories.js'
import CategoryIcon from '../art/CategoryIcon.jsx'

// Round icon tiles, like the category shortcuts in travel apps.
export default function CategoryTiles({ onPick }) {
  return (
    <nav className="cat-tiles" aria-label="Browse by category">
      {categories
        .filter((c) => c.id !== 'all')
        .map((c) => (
          <button key={c.id} type="button" className="cat-tile" onClick={() => onPick(c.id)} style={{ '--c': c.color, '--soft': c.soft }}>
            <span className="cat-tile-icon">
              <CategoryIcon id={c.id} />
            </span>
            <span className="cat-tile-label">{c.label}</span>
          </button>
        ))}
    </nav>
  )
}
