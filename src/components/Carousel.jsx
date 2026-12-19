import { useRef } from 'react'

// A horizontal row of cards with a heading, a "See all" link and arrow buttons.
export default function Carousel({ title, onSeeAll, children }) {
  const track = useRef(null)
  const nudge = (dir) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: 'smooth' })

  return (
    <section className="carousel">
      <div className="carousel-head">
        <h2>{title}</h2>
        <div className="carousel-actions">
          {onSeeAll && (
            <button type="button" className="link" onClick={onSeeAll}>See all</button>
          )}
          <button type="button" className="arrow" aria-label="Scroll left" onClick={() => nudge(-1)}>‹</button>
          <button type="button" className="arrow" aria-label="Scroll right" onClick={() => nudge(1)}>›</button>
        </div>
      </div>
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
    </section>
  )
}
