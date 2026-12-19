import { categoryById } from '../data/categories.js'
import SpotCover from './SpotCover.jsx'
import HeartButton from './HeartButton.jsx'

// List card used on the Explore and Saved screens.
export default function SpotRow({ spot, onOpen, saved }) {
  const cat = categoryById[spot.category]
  return (
    <article className="row" onClick={() => onOpen(spot)}>
      <div className="row-media">
        <SpotCover spot={spot} size="sm" />
      </div>
      <div className="row-body">
        <span className="row-cat" style={{ color: cat.color }}>{cat.label}</span>
        <h3 className="row-name">
          <button type="button" onClick={() => onOpen(spot)}>{spot.name}</button>
        </h3>
        <p className="row-area">{spot.area}</p>
        <p className="row-tags">{spot.tags.join(' · ')}</p>
      </div>
      <HeartButton active={saved.isSaved(spot.id)} onToggle={() => saved.toggle(spot.id)} label={spot.name} />
    </article>
  )
}
