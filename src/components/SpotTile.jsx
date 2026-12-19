import { categoryById } from '../data/categories.js'
import SpotCover from './SpotCover.jsx'
import HeartButton from './HeartButton.jsx'

// Card used in the horizontal rows on the home screen.
export default function SpotTile({ spot, onOpen, saved }) {
  const cat = categoryById[spot.category]
  return (
    <article className="tile" onClick={() => onOpen(spot)}>
      <div className="tile-media">
        <SpotCover spot={spot} />
        <HeartButton active={saved.isSaved(spot.id)} onToggle={() => saved.toggle(spot.id)} label={spot.name} />
        <span className="badge" style={{ '--c': cat.color }}>{cat.label}</span>
      </div>
      <h3 className="tile-name">
        <button type="button" onClick={() => onOpen(spot)}>{spot.name}</button>
      </h3>
      <p className="tile-area">{spot.area}</p>
    </article>
  )
}
