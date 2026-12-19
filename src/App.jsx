import { useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import CategoryChips from './components/CategoryChips.jsx'
import SpotCard from './components/SpotCard.jsx'
import { spots } from './data/spots.js'

function matches(spot, query) {
  if (!query) return true
  const haystack = [spot.name, spot.area, spot.vibe, ...spot.tags].join(' ').toLowerCase()
  return haystack.includes(query.toLowerCase().trim())
}

export default function App() {
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [surpriseId, setSurpriseId] = useState(null)

  const counts = useMemo(() => {
    const c = { all: spots.length }
    for (const s of spots) c[s.category] = (c[s.category] ?? 0) + 1
    return c
  }, [])

  const visible = spots.filter(
    (s) => (category === 'all' || s.category === category) && matches(s, query),
  )

  function surpriseMe() {
    const pool = visible.length ? visible : spots
    const pick = pool[Math.floor(Math.random() * pool.length)]
    if (!visible.includes(pick)) {
      setCategory('all')
      setQuery('')
    }
    setSurpriseId(pick.id)
    requestAnimationFrame(() => {
      document.getElementById(`spot-${pick.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    })
  }

  return (
    <div className="page">
      <Header count={spots.length} />

      <section className="controls">
        <div className="search-row">
          <input
            className="search"
            type="search"
            placeholder="Search biryani, lakes, Old City…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search spots"
          />
          <button type="button" className="surprise" onClick={surpriseMe}>
            🎲 Surprise me
          </button>
        </div>
        <CategoryChips active={category} onChange={setCategory} counts={counts} />
      </section>

      {visible.length ? (
        <section className="grid">
          {visible.map((spot) => (
            <SpotCard key={spot.id} spot={spot} highlighted={spot.id === surpriseId} />
          ))}
        </section>
      ) : (
        <p className="empty">Arre, nothing here yet. Try another word or category.</p>
      )}

      <footer className="footer">
        Made with Irani chai in Hyderabad ☕ · New spots added regularly
      </footer>
    </div>
  )
}
