import autoAnimate, { type AutoAnimateOptions } from '@formkit/auto-animate'
import { useEffect, useRef, type RefObject } from 'react'

/**
 * 自己接管 auto-animate 实例的生命周期，替代官方的 useAutoAnimate。
 *
 * 官方 hook 在 callback ref 里创建实例，却只把最新的 controller 存进 state，
 * effect 清理时也只销毁这一个。StrictMode 下 ref 会被调用三次（attach → null → attach），
 * 中间那次创建的实例没人销毁，同一个列表上就留下两个 MutationObserver。
 * 两者都会处理同一批增删，而 auto-animate 的 animate() 开头是
 * `if (animations.get(el)?.playState !== 'finished') cancel()` —— 后处理的那个会把
 * 前一个刚启动的入场动画取消掉，换成一段位移几乎为 0 的 FLIP，卡片就成了「直接出现」。
 * （退场之所以看着正常，是因为 auto-animate 碰到带 DEL 标记的节点会整批短路。）
 *
 * 放进 effect 里创建，StrictMode 的 mount → cleanup → mount 正好一对一，不会留下多余实例。
 *
 * @param options 需为稳定引用（模块级常量），否则每次渲染都会重建实例。
 */
export function useListAnimation<T extends HTMLElement>(
  options: Partial<AutoAnimateOptions>,
): RefObject<T | null> {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const controller = autoAnimate(element, options)
    return () => controller.destroy?.()
  }, [options])

  return ref
}
