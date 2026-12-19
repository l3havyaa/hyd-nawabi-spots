import { useEffect, useRef } from 'react'
import { categories } from '../data/categories.js'
import { spots } from '../data/spots.js'
import CategoryIcon from '../art/CategoryIcon.jsx'
import SpotRow from '../components/SpotRow.jsx'

function matches(spot, query) {
  if (!query.trim()) return true
  const haystack = [spot.name, spot.area, spot.vibe, ...spot.tags].join(' ').toLowerCase()
  return haystack.includes(query.toLowerCase().trim())
}

export default function Explore({ category, setCategory, query, setQuery, focusSearch, onOpen, saved }) {
  const input = useRef(null)
  useEffect(() => {
    if (focusSearch) input.current?.focus()
  }, [focusSearch])

  const visible = spots.filter((s) => (category === 'all' || s.category === category) && matches(s, query))

  return (
    <div className="screen explore">
      <header className="screen-head">
        <h1>Explore</h1>
        <p>{visible.length} {visible.length === 1 ? 'spot' : 'spots'} in Hyderabad</p>
      </header>

      <label className="search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16 L20.5 20.5" />
        </svg>
        <input
          ref={input}
          id="search"
          type="search"
          placeholder="Search biryani, lakes, Old City…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search spots"
        />
      </label>

      <div className="chips" role="toolbar" aria-label="Filter by category">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`chip ${category === c.id ? 'chip-on' : ''}`}
            style={{ '--c': c.color, '--soft': c.soft }}
            aria-pressed={category === c.id}
            onClick={() => setCategory(c.id)}
          >
            <CategoryIcon id={c.id} className="chip-icon" />
            {c.label}
          </button>
        ))}
      </div>

      {visible.length ? (
        <div className="rows">
          {visible.map((s) => (
            <SpotRow key={s.id} spot={s} onOpen={onOpen} saved={saved} />
          ))}
        </div>
      ) : (
        <p className="empty">Arre, nothing matches that. Try another word or category.</p>
      )}
    </div>
  )
}
