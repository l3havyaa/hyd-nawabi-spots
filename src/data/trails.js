// Trails: hand-picked sets of spots that go well together on one outing.
export const trails = [
  {
    id: 'old-city-shaam',
    title: 'Old City shaam',
    blurb: 'Charminar, bangles, a palace and Irani chai, all close together.',
    color: '#4a1d63',
    spotIds: ['charminar', 'laad-bazaar', 'chowmahalla-palace', 'nimrah-cafe'],
  },
  {
    id: 'lakeside-sunsets',
    title: 'Lakeside sunsets',
    blurb: 'Evening breeze, boat rides and a bridge that lights up after dark.',
    color: '#0b7285',
    spotIds: ['necklace-road', 'lumbini-park', 'durgam-cheruvu'],
  },
  {
    id: 'biryani-chai-crawl',
    title: 'Biryani and chai crawl',
    blurb: 'Bun maska to start, two biryani legends to follow.',
    color: '#c2255c',
    spotIds: ['cafe-niloufer', 'paradise-secunderabad', 'shah-ghouse-tolichowki'],
  },
  {
    id: 'green-mornings',
    title: 'Green mornings',
    blurb: 'Peacocks, trails and fresh air before the city wakes up.',
    color: '#2b8a3e',
    spotIds: ['kbr-national-park', 'botanical-garden-kothaguda', 'mrugavani-national-park'],
  },
  {
    id: 'weekend-masti',
    title: 'Weekend masti',
    blurb: 'Snowball fights, film sets, crafts and an old fort to climb.',
    color: '#d9480f',
    spotIds: ['snow-world', 'shilparamam', 'golconda-fort', 'ramoji-film-city'],
  },
]

export const trailById = Object.fromEntries(trails.map((t) => [t.id, t]))
