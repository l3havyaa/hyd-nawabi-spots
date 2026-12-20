import { useState } from 'react'
import { categories, categoryById } from '../data/categories.js'
import { spots } from '../data/spots.js'
import Skyline from '../art/Skyline.jsx'
import Charminar from '../art/Charminar.jsx'
import CategoryIcon from '../art/CategoryIcon.jsx'
import Carousel from '../components/Carousel.jsx'
import SectionHead from '../components/SectionHead.jsx'
import SpotCard from '../components/SpotCard.jsx'
import MoodGrid from '../components/MoodGrid.jsx'
import TrailBanners from '../components/TrailBanners.jsx'
import BestOfCard from '../components/BestOfCard.jsx'
import ExploreMore from '../components/ExploreMore.jsx'

const tabs = [{ id: 'highlights', label: 'Highlights' }, ...categories.filter((c) => c.id !== 'all')]

function Thumb({ id }) {
  if (id === 'highlights') return <Charminar className="thumb-art thumb-art-big" strokeWidth={3} />
  return <CategoryIcon id={id} className="thumb-art" strokeWidth={1.5} />
}

export default function Home({ onOpen, onBrowse, onMood, onSearch, onSurprise, onTrail, saved }) {
  const [active, setActive] = useState('highlights')
  const featured = spots.filter((s) => s.featured)
  const rowCats = categories.filter((c) => c.row)
  const inActive = active === 'highlights' ? [] : spots.filter((s) => s.category === active)

  return (
    <div className="home">
      <header className="hero">
        <div className="hero-top">
          <div className="brand">
            <span className="brand-mark">NS</span>
            <span className="brand-name">Nawabi Spots</span>
          </div>
        </div>

        <div className="hero-search-row">
          <button type="button" className="pill-search" onClick={onSearch}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" />
              <path d="M16 16 L20.5 20.5" />
            </svg>
            Search spots, food, areas…
          </button>
          <button type="button" className="pill-surprise" onClick={onSurprise}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3 L13.8 8.2 L19 10 L13.8 11.8 L12 17 L10.2 11.8 L5 10 L10.2 8.2 Z" />
              <path d="M18.5 16 L19.2 17.8 L21 18.5 L19.2 19.2 L18.5 21 L17.8 19.2 L16 18.5 L17.8 17.8 Z" />
            </svg>
            Surprise me
          </button>
        </div>

        <p className="hero-hello">Aadab! Kidhar jaana aaj?</p>
        <h1 className="hero-city">Hyderabad</h1>
        <Skyline className="hero-skyline" />

        <div className="thumbs" role="tablist" aria-label="Browse">
          {tabs.map((t) => {
            const cat = categoryById[t.id]
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active === t.id}
                className={`thumb ${active === t.id ? 'thumb-on' : ''}`}
                style={{ '--c': cat?.color ?? '#b8860b', '--soft': cat?.soft ?? '#fff6d9' }}
                onClick={() => setActive(t.id)}
              >
                <span className="thumb-box">
                  <Thumb id={t.id} />
                </span>
                <span className="thumb-label">{t.label}</span>
              </button>
            )
          })}
        </div>
      </header>

      <div className="sheet">
        {active === 'highlights' ? (
          <>
            <MoodGrid onPick={onMood} />

            <TrailBanners onOpen={onTrail} />

            <section className="block">
              <SectionHead title="Top picks this week" onAction={() => onBrowse('all')} />
              <Carousel>
                {featured.map((s) => (
                  <SpotCard key={s.id} spot={s} onOpen={onOpen} saved={saved} />
                ))}
              </Carousel>
            </section>

            <section className="block">
              <SectionHead title="Best of Hyderabad" />
              <div className="bestof-grid">
                {rowCats.slice(0, 4).map((c) => (
                  <BestOfCard
                    key={c.id}
                    category={c}
                    count={spots.filter((s) => s.category === c.id).length}
                    onOpen={() => setActive(c.id)}
                  />
                ))}
              </div>
            </section>

            <section className="block">
              <h2 className="big-head">Explore more</h2>
              {rowCats.map((c) => (
                <ExploreMore
                  key={c.id}
                  categoryId={c.id}
                  spots={spots.filter((s) => s.category === c.id)}
                  onOpen={onOpen}
                  onSeeAll={() => onBrowse(c.id)}
                  saved={saved}
                />
              ))}
            </section>
          </>
        ) : (
          <section className="block">
            <SectionHead title={categoryById[active].row} action="Open in Explore" onAction={() => onBrowse(active)} />
            <div className="card-grid">
              {inActive.map((s) => (
                <SpotCard key={s.id} spot={s} onOpen={onOpen} saved={saved} />
              ))}
            </div>
          </section>
        )}

        <footer className="home-foot">
          <Skyline className="foot-skyline" />
          <p>Made in Hyderabad, over a lot of Irani chai.</p>
        </footer>
      </div>
    </div>
  )
}
