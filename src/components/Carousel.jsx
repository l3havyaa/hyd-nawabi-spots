import { useRef } from 'react'
import SectionHead from './SectionHead.jsx'

// A horizontal row of cards that snaps as you swipe. Arrow buttons show on devices with a mouse.
export default function Carousel({ title, onSeeAll, children }) {
  const track = useRef(null)
  const nudge = (dir) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: 'smooth' })

  return (
    <div className="carousel">
      {title && <SectionHead title={title} onAction={onSeeAll} />}
      <div className="carousel-wrap">
        <button type="button" className="arrow arrow-l" aria-label="Scroll left" onClick={() => nudge(-1)}>‹</button>
        <div
          className="carousel-track"
          ref={track}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') nudge(1)
            if (e.key === 'ArrowLeft') nudge(-1)
          }}
        >
          {children}
        </div>
        <button type="button" className="arrow arrow-r" aria-label="Scroll right" onClick={() => nudge(1)}>›</button>
      </div>
    </div>
  )
}
