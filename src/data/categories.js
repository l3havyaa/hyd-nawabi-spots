// Each category gets a colour and an emoji so cards and filter chips match.
export const categories = [
  { id: 'all', label: 'Sab Kuch', hint: 'Everything', emoji: '👑', color: 'var(--gold)' },
  { id: 'parks', label: 'Parks & Lakes', hint: 'Fresh air, lake views', emoji: '🌳', color: 'var(--teal)' },
  { id: 'eco', label: 'Eco Parks', hint: 'Trails and wildlife', emoji: '🦚', color: 'var(--leaf)' },
  { id: 'cafes', label: 'Chai & Cafes', hint: 'Irani chai and more', emoji: '☕', color: 'var(--rose)' },
  { id: 'food', label: 'Khaana Peena', hint: 'Biryani and beyond', emoji: '🍛', color: 'var(--saffron)' },
  { id: 'heritage', label: 'Shahi Heritage', hint: 'Forts and palaces', emoji: '🕌', color: 'var(--plum)' },
  { id: 'activities', label: 'Masti Spots', hint: 'Things to do', emoji: '🎡', color: 'var(--sky)' },
]

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]))
