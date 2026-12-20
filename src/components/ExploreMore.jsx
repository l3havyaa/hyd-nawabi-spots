import { categoryById } from '../data/categories.js'
import CategoryIcon from '../art/CategoryIcon.jsx'
import SectionHead from './SectionHead.jsx'
import SpotRow from './SpotRow.jsx'

// A category block: heading with icon, then pages of two list rows that swipe sideways.
export default function ExploreMore({ categoryId, spots, onOpen, onSeeAll, saved }) {
  const cat = categoryById[categoryId]
  const pages = []
  for (let i = 0; i < spots.length; i += 2) pages.push(spots.slice(i, i + 2))

  return (
    <section className="more-block">
      <SectionHead
        title={cat.label}
        icon={<CategoryIcon id={cat.id} className="head-icon" />}
        action="See more"
        onAction={onSeeAll}
      />
      <div className="more-track">
        {pages.map((page, i) => (
          <div key={i} className="more-page">
            {page.map((s) => (
              <SpotRow key={s.id} spot={s} onOpen={onOpen} saved={saved} />
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
