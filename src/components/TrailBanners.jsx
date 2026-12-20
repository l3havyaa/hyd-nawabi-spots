import { useEffect, useRef, useState } from 'react'
import { trails } from '../data/trails.js'
import Skyline from '../art/Skyline.jsx'

// Full-width trail banners that swipe, with dots underneath.
export default function TrailBanners({ onOpen }) {
  const track = useRef(null)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const el = track.current
    if (!el) return
    const onScroll = () => setIndex(Math.round(el.scrollLeft / el.clientWidth))
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const go = (i) => {
    const el = track.current
    if (!el) return
    const next = (i + trails.length) % trails.length
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' })
  }

  return (
    <section className="banners" aria-label="Trails">
      <div
        className="banner-track"
        ref={track}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(index + 1)
          if (e.key === 'ArrowLeft') go(index - 1)
        }}
      >
        {trails.map((t) => (
          <button key={t.id} type="button" className="trail-banner" style={{ '--c': t.color }} onClick={() => onOpen(t.id)}>
            <span className="trail-banner-text">
              <span className="trail-kicker">Trail · {t.spotIds.length} stops</span>
              <span className="trail-title">{t.title}</span>
              <span className="trail-blurb">{t.blurb}</span>
              <span className="trail-cta">See the trail</span>
            </span>
            <Skyline className="trail-skyline" />
          </button>
        ))}
      </div>
      <div className="dots">
        {trails.map((t, i) => (
          <button
            key={t.id}
            type="button"
            className={`dot ${i === index ? 'dot-on' : ''}`}
            aria-label={`Show ${t.title}`}
            aria-current={i === index}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </section>
  )
}
