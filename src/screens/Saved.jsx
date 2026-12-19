import { spots } from '../data/spots.js'
import Charminar from '../art/Charminar.jsx'
import SpotRow from '../components/SpotRow.jsx'

export default function Saved({ onOpen, onExplore, saved }) {
  const list = spots.filter((s) => saved.isSaved(s.id))

  return (
    <div className="screen saved">
      <header className="screen-head">
        <h1>Saved</h1>
        <p>Your shortlist for the next outing</p>
      </header>

      {list.length ? (
        <div className="rows">
          {list.map((s) => (
            <SpotRow key={s.id} spot={s} onOpen={onOpen} saved={saved} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Charminar className="empty-art" />
          <h2>Nothing saved yet</h2>
          <p>Tap the heart on any spot and it lands here.</p>
          <button type="button" className="btn-gold" onClick={onExplore}>Start exploring</button>
        </div>
      )}
    </div>
  )
}
