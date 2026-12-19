// Each category has a colour pair (strong + soft) and a fun title for its home-screen row.
export const categories = [
  { id: 'all', label: 'All', color: '#2b1438', soft: '#f3ecf7', row: null },
  { id: 'heritage', label: 'Heritage', color: '#8a3ffc', soft: '#efe6ff', row: 'Shahi must-sees' },
  { id: 'cafes', label: 'Chai & Cafes', color: '#d9480f', soft: '#fff0e6', row: 'Chai pe charcha' },
  { id: 'food', label: 'Food', color: '#c2255c', soft: '#ffe8f0', row: 'Biryani bulletin' },
  { id: 'parks', label: 'Parks & Lakes', color: '#0b7285', soft: '#e3f6f8', row: 'Lakeside shaam' },
  { id: 'eco', label: 'Eco Parks', color: '#2b8a3e', soft: '#e8f7ea', row: 'Green escapes' },
  { id: 'activities', label: 'Things to do', color: '#e8a400', soft: '#fff6d9', row: 'Masti mode' },
]

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]))
