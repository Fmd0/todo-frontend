export interface NavIconProps {
  className?: string
  /** 日历图标里显示的日号 */
  day?: string
}

function ListNavIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="4.5" y="4.5" width="23" height="23" rx="5.5" />
      <path d="M10.5 16.5l3.8 3.8 7.2-8" />
    </svg>
  )
}

function CalendarNavIcon({ className, day = '1' }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="4" y="6.5" width="24" height="21.5" rx="5.5" />
      <path d="M4.5 12h23M10 3.5v5M22 3.5v5" />
      <text
        x="16"
        y="23.2"
        textAnchor="middle"
        fill="currentColor"
        stroke="none"
        fontSize="10.5"
        fontWeight="600"
      >
        {day}
      </text>
    </svg>
  )
}

function FocusNavIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.4"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="16"
        cy="16"
        r="10"
        strokeDasharray="50 12"
        transform="rotate(-82 16 16)"
      />
    </svg>
  )
}

function StatsNavIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <rect x="4.5" y="18" width="4.6" height="9" rx="2.3" />
      <rect x="13.7" y="11" width="4.6" height="16" rx="2.3" />
      <rect x="22.9" y="4.5" width="4.6" height="22.5" rx="2.3" />
    </svg>
  )
}

export {
  ListNavIcon,
  CalendarNavIcon,
  FocusNavIcon,
  StatsNavIcon,
}
