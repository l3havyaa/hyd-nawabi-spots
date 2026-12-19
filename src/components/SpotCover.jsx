import { categoryById } from '../data/categories.js'
import CategoryIcon from '../art/CategoryIcon.jsx'
import Charminar from '../art/Charminar.jsx'

// Simple hash so each spot gets its own arrangement.
function seed(str) {
  let h = 0
  for (const ch of str) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return h
}

// Illustrated cover: soft colour field, jaali dots and a big line icon.
export default function SpotCover({ spot, size = 'md' }) {
  const cat = categoryById[spot.category]
  const s = seed(spot.id)
  const angle = 120 + (s % 90)
  const iconLeft = 45 + (s % 25)
  const rotate = (s % 21) - 10
  return (
    <div
      className={`cover cover-${size}`}
      style={{
        '--c': cat.color,
        '--soft': cat.soft,
        background: `linear-gradient(${angle}deg, ${cat.soft} 0%, #ffffff 120%)`,
      }}
    >
      <div className="cover-jaali" />
      <span className="cover-sun" style={{ left: `${15 + (s % 40)}%` }} />
      {spot.category === 'heritage' ? (
        <Charminar className="cover-art cover-art-monument" strokeWidth={2} />
      ) : (
        <CategoryIcon
          id={spot.category}
          className="cover-art"
          strokeWidth={1.1}
          style={{ left: `${iconLeft}%`, transform: `rotate(${rotate}deg)` }}
        />
      )}
    </div>
  )
}
