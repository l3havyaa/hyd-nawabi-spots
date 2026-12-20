import { categoryById } from '../data/categories.js'
import SpotCover from './SpotCover.jsx'
import HeartButton from './HeartButton.jsx'

// Main spot card: cover with a ribbon and heart, then category, name, area and one highlight tag.
export default function SpotCard({ spot, onOpen, saved, wide }) {
  const cat = categoryById[spot.category]
  const ribbon = spot.featured ? 'Top pick' : null
  return (
    <article className={`card ${wide ? 'card-wide' : ''}`} onClick={() => onOpen(spot)}>
      <div className="card-media">
        <SpotCover spot={spot} />
        {ribbon && <span className="ribbon">{ribbon}</span>}
        <HeartButton active={saved.isSaved(spot.id)} onToggle={() => saved.toggle(spot.id)} label={spot.name} />
      </div>
      <p className="card-cat">{cat.label}</p>
      <h3 className="card-name">
        <button type="button" onClick={() => onOpen(spot)}>{spot.name}</button>
      </h3>
      <p className="card-area">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 21 C8 16.5 6 13.3 6 10 A6 6 0 0 1 18 10 C18 13.3 16 16.5 12 21 Z" />
        </svg>
        {spot.area}
      </p>
      <span className="outline-tag">{spot.tags[0]}</span>
    </article>
  )
}
