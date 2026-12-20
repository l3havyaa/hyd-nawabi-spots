import CategoryIcon from '../art/CategoryIcon.jsx'
import Charminar from '../art/Charminar.jsx'

// "Best of" card: illustrated top that fades into a solid colour, with a crown badge.
export default function BestOfCard({ category, count, onOpen }) {
  return (
    <button type="button" className="bestof" style={{ '--c': category.color, '--soft': category.soft }} onClick={onOpen}>
      <span className="bestof-art">
        {category.id === 'heritage' ? <Charminar className="bestof-icon" strokeWidth={2} /> : <CategoryIcon id={category.id} className="bestof-icon" strokeWidth={1.2} />}
      </span>
      <span className="bestof-foot">
        <span className="crown-badge">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 18 L5 7 L9.5 11 L12 4 L14.5 11 L19 7 L21 18 Z" />
          </svg>
          Top
        </span>
        <span className="bestof-title">{category.row}</span>
        <span className="bestof-count">{count} spots</span>
      </span>
    </button>
  )
}
