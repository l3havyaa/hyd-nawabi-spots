// Small line icons, one per category.
const paths = {
  all: (
    <>
      <path d="M4 18 L6 8 L10 12 L12 5 L14 12 L18 8 L20 18 Z" />
      <path d="M4 21 H20" />
    </>
  ),
  parks: (
    <>
      <path d="M12 14 V20" />
      <path d="M12 4 C7 4 6 9 8 11 C6 14 9 16 12 14 C15 16 18 14 16 11 C18 9 17 4 12 4 Z" />
      <path d="M3 20 Q6 18 9 20 T15 20 T21 20" />
    </>
  ),
  eco: (
    <>
      <path d="M12 21 V11" />
      <path d="M12 11 C8 11 6 8 6 5.5 C6 3.5 8 2.5 12 2.5 C16 2.5 18 3.5 18 5.5 C18 8 16 11 12 11 Z" />
      <ellipse cx="12" cy="6.5" rx="2.6" ry="2" />
      <path d="M12 21 Q8 18 6 14 M12 21 Q16 18 18 14" />
    </>
  ),
  cafes: (
    <>
      <path d="M7 9 H17 L15.5 20 H8.5 Z" />
      <path d="M8 13 H16" />
      <path d="M5 21 H19" />
      <path d="M10 6 Q9 4.5 10 3 M14 6 Q13 4.5 14 3" />
    </>
  ),
  food: (
    <>
      <path d="M4 12 H20" />
      <path d="M5 12 C5 17 8 20 12 20 C16 20 19 17 19 12" />
      <path d="M7 12 C7 9 9 8 12 8 C15 8 17 9 17 12" />
      <path d="M12 8 V6.5" />
      <circle cx="12" cy="5.5" r="1" />
    </>
  ),
  heritage: (
    <>
      <path d="M4 21 H20" />
      <path d="M6 21 V11 H18 V21" />
      <path d="M9.5 21 V16 Q12 12.5 14.5 16 V21" />
      <path d="M7.5 11 Q7.5 5 12 3.5 Q16.5 5 16.5 11" />
    </>
  ),
  activities: (
    <>
      <path d="M12 3 L19 10 L12 17 L5 10 Z" />
      <path d="M12 3 V17 M5 10 H19" />
      <path d="M12 17 Q10 19 12 20 Q14 21 12 22.5" />
    </>
  ),
}

export default function CategoryIcon({ id, className, strokeWidth = 1.7, style }) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[id] ?? paths.all}
    </svg>
  )
}
