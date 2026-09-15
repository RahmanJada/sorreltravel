// Minimal line-icon set (stroke-based, inherits currentColor)

const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export const ArrowUpRight = (p) => (
  <svg {...base} width={p.size || 18} height={p.size || 18} {...p}>
    <path d="M7 17 17 7" />
    <path d="M7 7h10v10" />
  </svg>
)

export const Plane = (p) => (
  <svg {...base} {...p}>
    <path d="M17.8 19.2 16 11l3.5-3.5a2.1 2.1 0 0 0-3-3L13 8 4.8 6.2a.75.75 0 0 0-.7 1.2l4 3.4-2.6 2.6-2-.4a.6.6 0 0 0-.6 1l1.7 2.4 2.4 1.7a.6.6 0 0 0 1-.6l-.4-2 2.6-2.6 3.4 4a.75.75 0 0 0 1.2-.7Z" />
  </svg>
)

export const Car = (p) => (
  <svg {...base} {...p}>
    <path d="M5 13 6.6 8.4A2 2 0 0 1 8.5 7h7a2 2 0 0 1 1.9 1.4L19 13" />
    <path d="M3 17v-2.2c0-.5.2-1 .6-1.3L5 13h14l1.4 1.5c.4.3.6.8.6 1.3V17a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H6v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z" />
    <path d="M7 15h.01M17 15h.01" />
  </svg>
)

export const Train = (p) => (
  <svg {...base} {...p}>
    <rect x="6" y="4" width="12" height="13" rx="3" />
    <path d="M6 11h12M9 4v7M15 4v7" />
    <path d="M9 17l-2 3M15 17l2 3M9.5 14h.01M14.5 14h.01" />
  </svg>
)

export const Hotel = (p) => (
  <svg {...base} {...p}>
    <path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16" />
    <path d="M15 10h4a1 1 0 0 1 1 1v10" />
    <path d="M3 21h18M7.5 8h.01M11 8h.01M7.5 12h.01M11 12h.01M7.5 16h.01M11 16h.01M18 15h.01M18 18h.01" />
  </svg>
)

export const Calendar = (p) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
    <path d="M3.5 9.5h17M8 3.5v3M16 3.5v3" />
    <path d="M7.5 13h3M7.5 16.5h6" />
  </svg>
)

export const Shield = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3.5 5 6v5.2c0 4.3 3 7.5 7 9.3 4-1.8 7-5 7-9.3V6l-7-2.5Z" />
    <path d="M9.2 12.2 11 14l4-4.2" />
  </svg>
)

export const Globe = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17M12 3.5c2.4 2.3 3.7 5.3 3.7 8.5S14.4 18.2 12 20.5c-2.4-2.3-3.7-5.3-3.7-8.5S9.6 5.8 12 3.5Z" />
  </svg>
)

export const Clock = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
)
