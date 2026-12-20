import { useEffect, useRef } from 'react'
import { categoryById } from '../data/categories.js'
import { spots } from '../data/spots.js'
import { mapsLink } from '../lib/maps.js'
import SpotCover from '../components/SpotCover.jsx'
import HeartButton from '../components/HeartButton.jsx'
import SpotCard from '../components/SpotCard.jsx'
import Carousel from '../components/Carousel.jsx'

export default function SpotDetail({ spot, onClose, onOpen, saved }) {
  const cat = categoryById[spot.category]
  const sheet = useRef(null)
  const more = spots.filter((s) => s.category === spot.category && s.id !== spot.id)

  useEffect(() => {
    sheet.current?.scrollTo({ top: 0 })
    sheet.current?.focus()
    // Capture so Escape closes only this sheet, not a trail sheet underneath.
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      e.stopImmediatePropagation()
      onClose()
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [spot, onClose])

  return (
    <div className="detail" role="dialog" aria-modal="true" aria-label={spot.name} ref={sheet} tabIndex={-1}>
      <div className="detail-media">
        <SpotCover spot={spot} size="lg" />
        <button type="button" className="round-btn back" onClick={onClose} aria-label="Back">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M15 5 L8 12 L15 19" />
          </svg>
        </button>
        <HeartButton active={saved.isSaved(spot.id)} onToggle={() => saved.toggle(spot.id)} label={spot.name} />
      </div>

      <div className="detail-body">
        <span className="badge" style={{ '--c': cat.color }}>{cat.label}</span>
        <h1 className="detail-name">{spot.name}</h1>
        <p className="detail-area">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M12 21 C8 16.5 6 13.3 6 10 A6 6 0 0 1 18 10 C18 13.3 16 16.5 12 21 Z" />
            <circle cx="12" cy="10" r="2.2" />
          </svg>
          {spot.area}, Hyderabad
        </p>

        <h2 className="detail-h">The vibe</h2>
        <p className="detail-vibe">{spot.vibe}</p>

        <h2 className="detail-h">Good for</h2>
        <ul className="pill-list">
          {spot.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        <a className="btn-primary" href={mapsLink(spot)} target="_blank" rel="noreferrer">
          Chalo, open in Google Maps
        </a>
      </div>

      {more.length > 0 && (
        <div className="detail-more">
          <Carousel title={`More like this`}>
            {more.map((s) => (
              <SpotCard key={s.id} spot={s} onOpen={onOpen} saved={saved} />
            ))}
          </Carousel>
        </div>
      )}
    </div>
  )
}
