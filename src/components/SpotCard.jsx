import { categoryById } from '../data/categories.js'

function mapsLink(spot) {
  const query = encodeURIComponent(`${spot.name}, ${spot.area}, Hyderabad`)
  return `https://www.google.com/maps/search/?api=1&query=${query}`
}

export default function SpotCard({ spot, highlighted }) {
  const cat = categoryById[spot.category]
  return (
    <article
      id={`spot-${spot.id}`}
      className={`card ${highlighted ? 'card-highlight' : ''}`}
      style={{ '--card-color': cat.color }}
    >
      <div className="card-top">
        <span className="card-emoji" aria-hidden="true">{cat.emoji}</span>
        <span className="card-cat">{cat.label}</span>
      </div>
      <h2 className="card-name">{spot.name}</h2>
      <p className="card-area">📍 {spot.area}</p>
      <p className="card-vibe">{spot.vibe}</p>
      <ul className="card-tags">
        {spot.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <a className="card-link" href={mapsLink(spot)} target="_blank" rel="noreferrer">
        Chalo, take me there →
      </a>
    </article>
  )
}
