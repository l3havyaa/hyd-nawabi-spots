import { useEffect, useRef } from 'react'
import { trailById } from '../data/trails.js'
import { spots } from '../data/spots.js'
import { categoryById } from '../data/categories.js'
import Skyline from '../art/Skyline.jsx'
import SpotCover from '../components/SpotCover.jsx'

const byId = Object.fromEntries(spots.map((s) => [s.id, s]))

export default function TrailDetail({ trailId, onClose, onOpen }) {
  const trail = trailById[trailId]
  const sheet = useRef(null)
  const stops = trail.spotIds.map((id) => byId[id]).filter(Boolean)

  useEffect(() => {
    sheet.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="detail" role="dialog" aria-modal="true" aria-label={trail.title} ref={sheet} tabIndex={-1}>
      <div className="trail-hero" style={{ '--c': trail.color }}>
        <button type="button" className="round-btn back" onClick={onClose} aria-label="Back">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M15 5 L8 12 L15 19" />
          </svg>
        </button>
        <p className="trail-kicker">Trail · {stops.length} stops</p>
        <h1 className="trail-hero-title">{trail.title}</h1>
        <p className="trail-hero-blurb">{trail.blurb}</p>
        <Skyline className="trail-hero-skyline" />
      </div>

      <ol className="stops">
        {stops.map((s, i) => (
          <li key={s.id} className="stop">
            <span className="stop-num">{i + 1}</span>
            <button type="button" className="stop-card" onClick={() => onOpen(s)}>
              <span className="stop-media">
                <SpotCover spot={s} size="sm" />
              </span>
              <span className="stop-body">
                <span className="stop-cat" style={{ color: categoryById[s.category].color }}>{categoryById[s.category].label}</span>
                <span className="stop-name">{s.name}</span>
                <span className="stop-area">{s.area}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      <p className="trail-note">A suggested order. Check timings before you head out.</p>
    </div>
  )
}
