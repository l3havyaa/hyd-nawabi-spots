import { useCallback, useState } from 'react'
import { spots } from './data/spots.js'
import useSaved from './lib/useSaved.js'
import Home from './screens/Home.jsx'
import Explore from './screens/Explore.jsx'
import Saved from './screens/Saved.jsx'
import SpotDetail from './screens/SpotDetail.jsx'
import BottomNav from './components/BottomNav.jsx'

export default function App() {
  const saved = useSaved()
  const [tab, setTab] = useState('home')
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [focusSearch, setFocusSearch] = useState(false)
  const [openSpot, setOpenSpot] = useState(null)

  const goTab = (t) => {
    setTab(t)
    setFocusSearch(false)
    window.scrollTo({ top: 0 })
  }

  const browse = (cat) => {
    setCategory(cat)
    setQuery('')
    goTab('explore')
  }

  const search = () => {
    setCategory('all')
    goTab('explore')
    setFocusSearch(true)
  }

  const surprise = () => setOpenSpot(spots[Math.floor(Math.random() * spots.length)])
  const close = useCallback(() => setOpenSpot(null), [])

  return (
    <div className="app">
      <main className="app-main">
        {tab === 'home' && (
          <Home onOpen={setOpenSpot} onBrowse={browse} onSearch={search} onSurprise={surprise} saved={saved} />
        )}
        {tab === 'explore' && (
          <Explore
            category={category}
            setCategory={setCategory}
            query={query}
            setQuery={setQuery}
            focusSearch={focusSearch}
            onOpen={setOpenSpot}
            saved={saved}
          />
        )}
        {tab === 'saved' && <Saved onOpen={setOpenSpot} onExplore={() => goTab('explore')} saved={saved} />}
      </main>

      <BottomNav tab={tab} onChange={goTab} savedCount={saved.saved.length} />

      {openSpot && <SpotDetail spot={openSpot} onClose={close} onOpen={setOpenSpot} saved={saved} />}
    </div>
  )
}
