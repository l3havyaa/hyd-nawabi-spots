import Charminar from './Charminar.jsx'

// A Hyderabad skyline in outline: Golconda on its hill, a Qutb Shahi tomb dome,
// the Charminar in the middle and a row of palace arches.
export default function Skyline({ className }) {
  return (
    <div className={`skyline ${className ?? ''}`} aria-hidden="true">
      <svg className="skyline-side" viewBox="0 0 220 140" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {/* Golconda hill and fort walls */}
        <path d="M0 138 Q40 120 70 96 Q96 76 120 74 Q150 76 176 104 Q196 124 220 138" />
        <path d="M78 92 V80 H86 V86 H94 V78 H102 V84 H110 V76 H118 V82 H126 V76 H134 V84 H142 V80 H150 V90" />
        {/* Bala Hissar pavilion on top */}
        <path d="M104 76 V56 H132 V76" />
        <path d="M110 76 V66 Q113 61 116 66 V76 M120 76 V66 Q123 61 126 66 V76" />
        <path d="M102 56 H134 M108 56 V50 H128 V56" />
      </svg>

      <svg className="skyline-side" viewBox="0 0 160 140" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {/* Qutb Shahi tomb: square base, arches, big dome */}
        <path d="M20 138 V82 H140 V138" />
        <path d="M36 138 V110 Q44 98 52 110 V138 M68 138 V110 Q80 96 92 110 V138 M108 138 V110 Q116 98 124 110 V138" />
        <path d="M20 82 H140 M28 82 V74 H132 V82" />
        <path d="M44 74 Q40 36 80 22 Q120 36 116 74" />
        <path d="M80 22 V10" />
        <circle cx="80" cy="8" r="2" />
        <path d="M24 74 V64 M136 74 V64" />
        <circle cx="24" cy="62" r="2.5" />
        <circle cx="136" cy="62" r="2.5" />
      </svg>

      <Charminar className="skyline-main" />

      <svg className="skyline-side" viewBox="0 0 200 140" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {/* Palace arcade, Chowmahalla-style */}
        <path d="M6 138 V70 H194 V138" />
        {[14, 50, 86, 122, 158].map((x) => (
          <path key={x} d={`M${x} 138 V100 Q${x} 82 ${x + 14} 76 Q${x + 28} 82 ${x + 28} 100 V138`} />
        ))}
        <path d="M6 70 V60 H194 V70" />
        {[20, 44, 68, 92, 116, 140, 164, 188].map((x) => (
          <path key={x} d={`M${x - 6} 60 Q${x} 52 ${x + 6} 60`} />
        ))}
        <path d="M86 60 Q86 38 100 32 Q114 38 114 60" />
      </svg>
    </div>
  )
}
