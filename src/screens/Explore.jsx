import { useEffect, useRef } from 'react'
import { categories } from '../data/categories.js'
import { moods, moodById, spotsForMood } from '../data/moods.js'
import { spots } from '../data/spots.js'
import CategoryIcon from '../art/CategoryIcon.jsx'
import SpotRow from '../components/SpotRow.jsx'
import SpotCard from '../components/SpotCard.jsx'

function matches(spot, query) {
  if (!query.trim()) return true
  const haystack = [spot.name, spot.area, spot.vibe, ...spot.tags].join(' ').toLowerCase()
  return haystack.includes(query.toLowerCase().trim())
}

export default function Explore({ category, setCategory, mood, setMood, query, setQuery, view, setView, focusSearch, onOpen, saved }) {
  const input = useRef(null)
  useEffect(() => {
    if (focusSearch) input.current?.focus()
  }, [focusSearch])

  let visible = spots.filter((s) => (category === 'all' || s.category === category) && matches(s, query))
  if (mood) visible = spotsForMood(visible, moodById[mood])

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
          placeholder="Search spots, food, areas…"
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

      <div className="filter-bar">
        <select
          className="mood-select"
          value={mood ?? ''}
          onChange={(e) => setMood(e.target.value || null)}
          aria-label="Filter by mood"
        >
          <option value="">Any mood</option>
          {moods.map((m) => (
            <option key={m.id} value={m.id}>{m.label}</option>
          ))}
        </select>
        <div className="view-toggle" role="group" aria-label="Layout">
          <button type="button" aria-pressed={view === 'grid'} aria-label="Grid view" className={view === 'grid' ? 'on' : ''} onClick={() => setView('grid')}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="8" r="2.4" /><circle cx="16" cy="8" r="2.4" /><circle cx="8" cy="16" r="2.4" /><circle cx="16" cy="16" r="2.4" /></svg>
          </button>
          <button type="button" aria-pressed={view === 'list'} aria-label="List view" className={view === 'list' ? 'on' : ''} onClick={() => setView('list')}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="7" r="1.8" /><circle cx="5" cy="12" r="1.8" /><circle cx="5" cy="17" r="1.8" /><rect x="9" y="6" width="11" height="2.2" rx="1.1" /><rect x="9" y="11" width="11" height="2.2" rx="1.1" /><rect x="9" y="16" width="11" height="2.2" rx="1.1" /></svg>
          </button>
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="empty">Arre, nothing matches that. Try another word, category or mood.</p>
      ) : view === 'grid' ? (
        <div className="card-grid">
          {visible.map((s) => (
            <SpotCard key={s.id} spot={s} onOpen={onOpen} saved={saved} />
          ))}
        </div>
      ) : (
        <div className="rows">
          {visible.map((s) => (
            <SpotRow key={s.id} spot={s} onOpen={onOpen} saved={saved} />
          ))}
        </div>
      )}
    </div>
  )
}
