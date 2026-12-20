const tabs = [
  { id: 'home', label: 'Home', icon: <path d="M4 11 L12 4 L20 11 V20 H14.5 V14.5 H9.5 V20 H4 Z" /> },
  {
    id: 'explore',
    label: 'Explore',
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path className="nav-inner" d="M15.5 8.5 L13.5 13.5 L8.5 15.5 L10.5 10.5 Z" />
      </>
    ),
  },
  {
    id: 'trails',
    label: 'Trails',
    icon: (
      <>
        <path d="M12 21 C8 16.5 6 13.3 6 10 A6 6 0 0 1 18 10 C18 13.3 16 16.5 12 21 Z" />
        <circle className="nav-inner" cx="12" cy="10" r="2.2" />
      </>
    ),
  },
  {
    id: 'saved',
    label: 'Saved',
    icon: <path d="M12 20 C6 16 3.5 13 3.5 9.5 C3.5 7 5.4 5 7.9 5 C9.5 5 11 5.9 12 7.3 C13 5.9 14.5 5 16.1 5 C18.6 5 20.5 7 20.5 9.5 C20.5 13 18 16 12 20 Z" />,
  },
]

export default function BottomNav({ tab, onChange, savedCount }) {
  return (
    <nav className="bottom-nav" aria-label="Main">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          className={`nav-btn ${tab === t.id ? 'nav-on' : ''}`}
          aria-current={tab === t.id ? 'page' : undefined}
          onClick={() => onChange(t.id)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            {t.icon}
          </svg>
          <span>{t.label}</span>
          {t.id === 'saved' && savedCount > 0 && <span className="nav-count">{savedCount}</span>}
        </button>
      ))}
    </nav>
  )
}
