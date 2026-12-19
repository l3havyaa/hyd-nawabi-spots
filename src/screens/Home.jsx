import { categories } from '../data/categories.js'
import { spots } from '../data/spots.js'
import Skyline from '../art/Skyline.jsx'
import Carousel from '../components/Carousel.jsx'
import CategoryTiles from '../components/CategoryTiles.jsx'
import SpotTile from '../components/SpotTile.jsx'

export default function Home({ onOpen, onBrowse, onSearch, onSurprise, saved }) {
  const featured = spots.filter((s) => s.featured)

  return (
    <div className="screen home">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">NS</span>
          <span className="brand-name">Nawabi Spots</span>
        </div>
        <span className="city-pill">Hyderabad</span>
      </header>

      <section className="hero">
        <p className="hero-hello">Aadab!</p>
        <h1 className="hero-title">Kidhar jaana aaj, miyan?</h1>
        <button type="button" className="search-fake" onClick={onSearch}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="M16 16 L20.5 20.5" />
          </svg>
          Search biryani, lakes, Old City…
        </button>
        <Skyline className="hero-skyline" />
      </section>

      <CategoryTiles onPick={onBrowse} />

      <section className="banner">
        <div className="banner-text">
          <p className="banner-kicker">Can't decide?</p>
          <h2>Let the Nawab pick for you</h2>
          <button type="button" className="btn-gold" onClick={onSurprise}>Surprise me</button>
        </div>
        <div className="banner-art" aria-hidden="true">
          <span className="banner-dice">?</span>
        </div>
      </section>

      <Carousel title="Top picks this week">
        {featured.map((s) => (
          <SpotTile key={s.id} spot={s} onOpen={onOpen} saved={saved} />
        ))}
      </Carousel>

      {categories
        .filter((c) => c.row)
        .map((c) => {
          const list = spots.filter((s) => s.category === c.id)
          if (!list.length) return null
          return (
            <Carousel key={c.id} title={c.row} onSeeAll={() => onBrowse(c.id)}>
              {list.map((s) => (
                <SpotTile key={s.id} spot={s} onOpen={onOpen} saved={saved} />
              ))}
            </Carousel>
          )
        })}

      <footer className="home-foot">
        <Skyline className="foot-skyline" />
        <p>Made in Hyderabad, over a lot of Irani chai.</p>
      </footer>
    </div>
  )
}
