export interface NavIconProps {
  className?: string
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

function MallNavIcon({ className }: NavIconProps) {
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
      <path d="M7 11.5h18l-1.2 12.7a2.5 2.5 0 0 1-2.5 2.3H10.7a2.5 2.5 0 0 1-2.5-2.3L7 11.5Z" />
      <path d="M11.5 13V8.8a4.5 4.5 0 0 1 9 0V13" />
      <circle cx="16" cy="19" r="2.4" />
    </svg>
  )
}

function LeaderboardNavIcon({ className }: NavIconProps) {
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
      <path d="M9.5 5.5h13v5.2a6.5 6.5 0 0 1-13 0V5.5Z" />
      <path d="M9.5 7.2H6v2.1a4.3 4.3 0 0 0 3.9 4.2" />
      <path d="M22.5 7.2H26v2.1a4.3 4.3 0 0 1-3.9 4.2" />
      <path d="M16 17v4" />
      <path d="M13 21h6v4.5h-6z" />
      <path d="M11 25.5h10" />
    </svg>
  )
}

function UserNavIcon({ className }: NavIconProps) {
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
      <circle cx="16" cy="11" r="5" />
      <path d="M6.5 26c0-4.8 4.3-8.7 9.5-8.7s9.5 3.9 9.5 8.7" />
    </svg>
  )
}

export {
  ListNavIcon,
  FocusNavIcon,
  MallNavIcon,
  LeaderboardNavIcon,
  UserNavIcon,
}
