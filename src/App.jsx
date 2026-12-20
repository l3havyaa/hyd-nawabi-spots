import { useCallback, useState } from 'react'
import { spots } from './data/spots.js'
import useSaved from './lib/useSaved.js'
import Home from './screens/Home.jsx'
import Explore from './screens/Explore.jsx'
import Trails from './screens/Trails.jsx'
import Saved from './screens/Saved.jsx'
import SpotDetail from './screens/SpotDetail.jsx'
import TrailDetail from './screens/TrailDetail.jsx'
import BottomNav from './components/BottomNav.jsx'

export default function App() {
  const saved = useSaved()
  const [tab, setTab] = useState('home')
  const [category, setCategory] = useState('all')
  const [mood, setMood] = useState(null)
  const [query, setQuery] = useState('')
  const [view, setView] = useState('grid')
  const [focusSearch, setFocusSearch] = useState(false)
  const [openSpot, setOpenSpot] = useState(null)
  const [openTrail, setOpenTrail] = useState(null)

  const goTab = (t) => {
    setTab(t)
    setFocusSearch(false)
    window.scrollTo({ top: 0 })
  }

  const browse = (cat) => {
    setCategory(cat)
    setMood(null)
    setQuery('')
    goTab('explore')
  }

  const pickMood = (id) => {
    setCategory('all')
    setMood(id)
    setQuery('')
    goTab('explore')
  }

  const search = () => {
    setCategory('all')
    setMood(null)
    goTab('explore')
    setFocusSearch(true)
  }

  const surprise = () => setOpenSpot(spots[Math.floor(Math.random() * spots.length)])
  const closeSpot = useCallback(() => setOpenSpot(null), [])
  const closeTrail = useCallback(() => setOpenTrail(null), [])

  return (
    <div className="app">
      <main className="app-main">
        {tab === 'home' && (
          <Home
            onOpen={setOpenSpot}
            onBrowse={browse}
            onMood={pickMood}
            onSearch={search}
            onSurprise={surprise}
            onTrail={setOpenTrail}
            saved={saved}
          />
        )}
        {tab === 'explore' && (
          <Explore
            category={category}
            setCategory={setCategory}
            mood={mood}
            setMood={setMood}
            query={query}
            setQuery={setQuery}
            view={view}
            setView={setView}
            focusSearch={focusSearch}
            onOpen={setOpenSpot}
            saved={saved}
          />
        )}
        {tab === 'trails' && <Trails onTrail={setOpenTrail} />}
        {tab === 'saved' && <Saved onOpen={setOpenSpot} onExplore={() => goTab('explore')} saved={saved} />}
      </main>

      <BottomNav tab={tab} onChange={goTab} savedCount={saved.saved.length} />

      {openTrail && <TrailDetail trailId={openTrail} onClose={closeTrail} onOpen={setOpenSpot} />}
      {openSpot && <SpotDetail spot={openSpot} onClose={closeSpot} onOpen={setOpenSpot} saved={saved} />}
    </div>
  )
}
