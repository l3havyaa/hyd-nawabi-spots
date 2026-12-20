// Moods: quick shortcuts on the home screen. Each one matches spots by their tags.
export const moods = [
  { id: 'date', label: 'Date night', tags: ['Date-worthy', 'Night lights', 'Sunset'], color: '#c2255c', soft: '#ffe8f0' },
  { id: 'family', label: 'Family day', tags: ['Family', 'Kids'], color: '#0b7285', soft: '#e3f6f8' },
  { id: 'budget', label: 'Budget', tags: ['Budget'], color: '#2b8a3e', soft: '#e8f7ea' },
  { id: 'photos', label: 'Photo spots', tags: ['Photos', 'Night lights'], color: '#8a3ffc', soft: '#efe6ff' },
  { id: 'sunset', label: 'Sunset', tags: ['Sunset', 'Evening'], color: '#d9480f', soft: '#fff0e6' },
  { id: 'iconic', label: 'Iconic', tags: ['Iconic', 'Must-see', 'Royal'], color: '#b8860b', soft: '#fff6d9' },
  { id: 'late', label: 'Late night', tags: ['Late night', 'Night lights'], color: '#364fc7', soft: '#e7ecff' },
  { id: 'oldcity', label: 'Old City', tags: ['Old City'], color: '#4a1d63', soft: '#f3ecf7' },
]

export const moodById = Object.fromEntries(moods.map((m) => [m.id, m]))

export function spotsForMood(list, mood) {
  return list.filter((s) => s.tags.some((t) => mood.tags.includes(t)))
}
