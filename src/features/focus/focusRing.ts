export const RING_VIEW_SIZE = 300
export const RING_CENTER = RING_VIEW_SIZE / 2
export const RING_RADIUS = 120
export const RING_STROKE = 42
export const RING_INNER_RADIUS = RING_RADIUS - RING_STROKE / 2
export const RING_OUTER_RADIUS = RING_RADIUS + RING_STROKE / 2
export const RING_LABEL_RADIUS = 86
export const FOCUS_MIN_MINUTES = 1
export const FOCUS_MAX_MINUTES = 60

export const RING_LABELS = [
  { label: '60', angle: 0 },
  { label: '15', angle: 90 },
  { label: '30', angle: 180 },
  { label: '45', angle: 270 },
]

export function ringPolar(
  angleDeg: number,
  radius: number,
): { x: number; y: number } {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return {
    x: RING_CENTER + radius * Math.cos(rad),
    y: RING_CENTER + radius * Math.sin(rad),
  }
}

export function ringArcPath(minutes: number): string {
  const start = ringPolar(0, RING_RADIUS)
  const end = ringPolar(minutes * 6, RING_RADIUS)
  const largeArc = minutes * 6 > 180 ? 1 : 0
  return `M ${start.x} ${start.y} A ${RING_RADIUS} ${RING_RADIUS} 0 ${largeArc} 1 ${end.x} ${end.y}`
}

/** 高亮弧上的径向刻度，约每 2.2° 一根 */
export function ringTickAngles(minutes: number): number[] {
  const end = minutes * 6 - 8
  const angles: number[] = []
  for (let angle = 6; angle <= end; angle += 2.2) {
    angles.push(angle)
  }
  return angles
}
