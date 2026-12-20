// Line icons for the mood shortcuts.
const paths = {
  date: (
    <>
      <path d="M12 19 C7 15.6 4.5 13 4.5 10 C4.5 7.8 6.2 6 8.4 6 C9.8 6 11.1 6.8 12 8 C12.9 6.8 14.2 6 15.6 6 C17.8 6 19.5 7.8 19.5 10 C19.5 13 17 15.6 12 19 Z" />
      <path d="M18 3 L18.6 4.4 L20 5 L18.6 5.6 L18 7 L17.4 5.6 L16 5 L17.4 4.4 Z" />
    </>
  ),
  family: (
    <>
      <circle cx="8" cy="7" r="2.5" />
      <circle cx="16" cy="7" r="2.5" />
      <circle cx="12" cy="12.5" r="1.8" />
      <path d="M3.5 19 C3.5 14.5 5.5 12 8 12 M20.5 19 C20.5 14.5 18.5 12 16 12 M9 20 C9 17 10.2 15.5 12 15.5 C13.8 15.5 15 17 15 20" />
    </>
  ),
  budget: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M9 8 H15 M9 10.5 H15 M10 8 C13 8 13.5 13 10 13 H9.5 L14.5 17" />
    </>
  ),
  photos: (
    <>
      <path d="M4 8 H8 L9.5 5.5 H14.5 L16 8 H20 V18.5 H4 Z" />
      <circle cx="12" cy="13" r="3.2" />
    </>
  ),
  sunset: (
    <>
      <path d="M6.5 15 A5.5 5.5 0 0 1 17.5 15" />
      <path d="M3 15 H21 M6 18.5 H18" />
      <path d="M12 4.5 V7 M5 7.5 L6.6 9.1 M19 7.5 L17.4 9.1" />
    </>
  ),
  iconic: (
    <>
      <path d="M4 17 L5.5 8 L9.5 11.5 L12 5 L14.5 11.5 L18.5 8 L20 17 Z" />
      <path d="M4 20 H20" />
    </>
  ),
  late: (
    <>
      <path d="M15.5 4 A8 8 0 1 0 20 15.5 A6.5 6.5 0 0 1 15.5 4 Z" />
      <path d="M18 5 L18.4 6 L19.4 6.4 L18.4 6.8 L18 7.8 L17.6 6.8 L16.6 6.4 L17.6 6 Z" />
    </>
  ),
  oldcity: (
    <>
      <path d="M5 21 V9 M8 21 V9 M16 21 V9 M19 21 V9" />
      <path d="M4.5 9 Q6.5 4 8.5 9 M15.5 9 Q17.5 4 19.5 9" />
      <path d="M8 21 V12 H16 V21 M10 21 V17 Q12 14 14 17 V21" />
      <path d="M3 21 H21" />
    </>
  ),
}

export default function MoodIcon({ id, className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[id]}
    </svg>
  )
}
