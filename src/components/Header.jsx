export default function Header({ count }) {
  return (
    <header className="hero">
      <div className="hero-arch" aria-hidden="true" />
      <p className="hero-kicker">Hyderabad ka apna guide</p>
      <h1 className="hero-title">
        Nawabi <span>Spots</span>
      </h1>
      <p className="hero-sub">
        Kidhar jaana, miyan? {count} places to chill, eat, explore and show off, all in one place.
      </p>
    </header>
  )
}
