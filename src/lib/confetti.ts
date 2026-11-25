import type confetti from 'canvas-confetti'

type ConfettiFn = typeof confetti

/**
 * 类型声明走 CJS 的 `export =`，而打包产物是 ESM（默认导出），
 * 所以取值按 ESM 的形状来，这里的断言就是为了对上这个差异。
 */
interface ConfettiModule {
  default: ConfettiFn
}

let loader: Promise<ConfettiFn> | null = null

/** 动态引入：礼花代码不进首屏包，第一次完成任务时才拉，之后走模块缓存 */
function loadConfetti(): Promise<ConfettiFn> {
  loader ??= import('canvas-confetti').then(
    (module) => (module as unknown as ConfettiModule).default,
  )
  return loader
}

/** 粒子颜色直接读 :root 上的 token，避免在这里再抄一份色值 */
const CONFETTI_TOKENS = [
  '--brand',
  '--mascot-from',
  '--pro-from',
  '--pro-to',
] as const

function readConfettiColors(): string[] | undefined {
  const styles = getComputedStyle(document.documentElement)
  const colors = CONFETTI_TOKENS.map((token) =>
    styles.getPropertyValue(token).trim(),
  ).filter((color) => color !== '')
  return colors.length > 0 ? colors : undefined
}

/**
 * 未完成 → 完成时，从屏幕横向正中散一束礼花。
 *
 * 慢开慢落：初速压低、衰减调小（每帧只掉 5% 左右），粒子要二十来帧才铺开，
 * 开到最大的过程被拉长；重力压到 0.5 上下，粒子在空中多停一会儿才落；
 * ticks 拉长让淡出也更慢。三波依次「更慢、更散、更小」，起点与色板固定，
 * 读起来是一束礼花散开的余韵，而不是三下爆开。
 *
 * 库自己把 canvas 挂到 body 上（pointer-events:none，不挡后续点击），
 * 且默认实例就跑在 Web Worker 里，主线程零渲染开销。
 *
 * 返回的 Promise 在第一波粒子发出时兑现（不含第二、三波）：首次调用要现拉 confetti
 * 的分包，调用方靠它才能确定「礼花已经出现」，而不是按固定延时猜。
 */
export function celebrateTaskDone(): Promise<void> {
  return loadConfetti().then((confetti) => {
    const colors = readConfettiColors()
    const origin = { x: 0.5, y: 0.62 }
    const shared = { origin, colors, angle: 90, disableForReducedMotion: true }

    // 第一波：起势
    confetti({
      ...shared,
      particleCount: 46,
      spread: 72,
      startVelocity: 18,
      decay: 0.95,
      gravity: 0.5,
      scalar: 0.95,
      ticks: 260,
    })

    // 第二波：接住第一波的尾巴，散开并向右飘
    window.setTimeout(() => {
      confetti({
        ...shared,
        particleCount: 30,
        spread: 118,
        startVelocity: 13,
        decay: 0.958,
        gravity: 0.44,
        scalar: 0.75,
        drift: 0.5,
        ticks: 280,
      })
    }, 150)

    // 第三波：细碎的余烬，向左回一点，落得最慢
    window.setTimeout(() => {
      confetti({
        ...shared,
        particleCount: 18,
        spread: 158,
        startVelocity: 9,
        decay: 0.964,
        gravity: 0.38,
        scalar: 0.55,
        drift: -0.35,
        ticks: 300,
      })
    }, 340)
  })
}
