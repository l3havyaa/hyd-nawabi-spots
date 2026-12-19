// Line drawing of the Charminar, front view. Uses currentColor so it can be tinted.
export default function Charminar({ className, strokeWidth = 2.4 }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 230"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* plinth */}
      <path d="M14 222 H186" />
      <path d="M22 222 V212 H178 V222" />

      {/* minarets */}
      {[30, 154].map((x) => (
        <g key={x}>
          <path d={`M${x} 212 V60 M${x + 16} 212 V60`} />
          {/* balconies */}
          <path d={`M${x - 4} 150 H${x + 20} M${x - 4} 146 H${x + 20}`} />
          <path d={`M${x - 4} 104 H${x + 20} M${x - 4} 100 H${x + 20}`} />
          <path d={`M${x - 3} 64 H${x + 19} M${x - 3} 60 H${x + 19}`} />
          {/* little arch windows between balconies */}
          <path d={`M${x + 5} 136 V128 Q${x + 8} 122 ${x + 11} 128 V136`} />
          <path d={`M${x + 5} 90 V82 Q${x + 8} 76 ${x + 11} 82 V90`} />
          {/* onion dome and finial */}
          <path d={`M${x - 1} 60 Q${x - 2} 44 ${x + 8} 36 Q${x + 18} 44 ${x + 17} 60`} />
          <path d={`M${x + 8} 36 V24`} />
          <circle cx={x + 8} cy={22} r={2} />
        </g>
      ))}

      {/* main facade */}
      <path d="M46 212 V118 H154 V212" />
      {/* the big pointed arch */}
      <path d="M72 212 V160 Q72 132 100 120 Q128 132 128 160 V212" />
      <path d="M80 212 V162 Q80 140 100 130 Q120 140 120 162 V212" />

      {/* upper gallery with small arches */}
      <path d="M46 118 V96 H154 V118" />
      {[54, 70, 86, 102, 118, 134].map((x) => (
        <path key={x} d={`M${x} 114 V106 Q${x + 6} 99 ${x + 12} 106 V114`} />
      ))}

      {/* parapet */}
      <path d="M46 96 V88 H154 V96" />
      {[52, 64, 76, 88, 100, 112, 124, 136, 148].map((x) => (
        <path key={x} d={`M${x - 3} 88 Q${x} 83 ${x + 3} 88`} />
      ))}

    </svg>
  )
}
