import {
  RING_CENTER,
  RING_LABEL_RADIUS,
  RING_LABELS,
  RING_RADIUS,
  RING_STROKE,
  RING_VIEW_SIZE,
  ringArcPath,
  ringPolar,
  ringTickAngles,
} from '../focusRing'

export interface FocusRingArtworkProps {
  /** 0–1，占整圈的比例 */
  ratio: number
  showLabels?: boolean
  showArrow?: boolean
  showTicks?: boolean
}

/**
 * 准备专注和专注中共用的圆环图形。
 * 高亮弧从 12 点开始顺时针增长；0% 时退化为 12 点上的一个圆形端点。
 */
function FocusRingArtwork({
  ratio,
  showLabels = false,
  showArrow = true,
  showTicks = true,
}: FocusRingArtworkProps) {
  const normalized = Math.min(1, Math.max(0, ratio))
  const degrees = normalized * 360
  const isZero = normalized <= 0.0001
  const isFull = normalized >= 0.9999
  const arrow = ringPolar(degrees, RING_RADIUS)

  return (
    <svg
      viewBox={`0 0 ${RING_VIEW_SIZE} ${RING_VIEW_SIZE}`}
      className="size-full"
      aria-hidden="true"
    >
      <circle
        cx={RING_CENTER}
        cy={RING_CENTER}
        r={RING_RADIUS}
        fill="none"
        stroke="var(--focus-track)"
        strokeWidth={RING_STROKE}
      />

      {isZero ? (
        <circle
          cx={RING_CENTER}
          cy={RING_CENTER - RING_RADIUS}
          r={RING_STROKE / 2}
          fill="var(--focus-accent)"
        />
      ) : isFull ? (
        <circle
          cx={RING_CENTER}
          cy={RING_CENTER}
          r={RING_RADIUS}
          fill="none"
          stroke="var(--focus-accent)"
          strokeWidth={RING_STROKE}
        />
      ) : (
        <path
          d={ringArcPath(normalized * 60)}
          fill="none"
          stroke="var(--focus-accent)"
          strokeWidth={RING_STROKE}
          strokeLinecap="round"
        />
      )}

      {showTicks && !isZero && (
        <g>
          {ringTickAngles(normalized * 60).map((angle) => {
            const inner = ringPolar(angle, RING_RADIUS - 10)
            const outer = ringPolar(angle, RING_RADIUS + 10)
            return (
              <line
                key={angle}
                x1={inner.x}
                y1={inner.y}
                x2={outer.x}
                y2={outer.y}
                stroke="var(--focus-tick)"
                strokeWidth="2.2"
              />
            )
          })}
        </g>
      )}

      {showLabels &&
        RING_LABELS.map((item) => {
          const point = ringPolar(item.angle, RING_LABEL_RADIUS)
          return (
            <text
              key={item.label}
              x={point.x}
              y={point.y}
              textAnchor="middle"
              dominantBaseline="central"
              fill="var(--ink-muted)"
              fontSize="16"
            >
              {item.label}
            </text>
          )
        })}

      {showArrow && (
        <g
          transform={`translate(${arrow.x} ${arrow.y}) rotate(${degrees - 90})`}
        >
          <path
            d="M0 -7 V6 M-4.5 1.5 L0 6 L4.5 1.5"
            fill="none"
            stroke="var(--focus-arrow)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  )
}

export { FocusRingArtwork }
