export default function HeartButton({ active, onToggle, label }) {
  return (
    <button
      type="button"
      className={`heart ${active ? 'heart-on' : ''}`}
      aria-pressed={active}
      aria-label={active ? `Remove ${label} from saved` : `Save ${label}`}
      onClick={(e) => {
        e.stopPropagation()
        onToggle()
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 20.5 C6 16.5 3 13.2 3 9.4 C3 6.6 5.1 4.5 7.8 4.5 C9.5 4.5 11 5.4 12 6.9 C13 5.4 14.5 4.5 16.2 4.5 C18.9 4.5 21 6.6 21 9.4 C21 13.2 18 16.5 12 20.5 Z" />
      </svg>
    </button>
  )
}
