import { trails } from '../data/trails.js'
import { spots } from '../data/spots.js'
import Skyline from '../art/Skyline.jsx'

const byId = Object.fromEntries(spots.map((s) => [s.id, s]))

export default function Trails({ onTrail }) {
  return (
    <div className="screen trails">
      <header className="screen-head">
        <h1>Trails</h1>
        <p>Spots that go well together on one outing</p>
      </header>

      <div className="trail-list">
        {trails.map((t) => (
          <button key={t.id} type="button" className="trail-card" style={{ '--c': t.color }} onClick={() => onTrail(t.id)}>
            <span className="trail-card-art">
              <Skyline className="trail-card-skyline" />
              <span className="trail-stops">{t.spotIds.length} stops</span>
            </span>
            <span className="trail-card-body">
              <span className="trail-card-title">{t.title}</span>
              <span className="trail-card-blurb">{t.blurb}</span>
              <span className="trail-card-names">{t.spotIds.map((id) => byId[id]?.name).filter(Boolean).join(' → ')}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
