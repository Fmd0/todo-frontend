import * as PopoverPrimitive from '@radix-ui/react-popover'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export type SelectPopoverContentProps = ComponentProps<
  typeof PopoverPrimitive.Content
> & {
  /** 是否显示气泡尾巴，列表型菜单按设计稿不显示 */
  tail?: boolean
}

/** 设计稿里的尾巴是一段带圆角内凹的弧形，不是旋转方块 */
function BubbleTail() {
  return (
    <svg
      aria-hidden="true"
      width="38"
      height="14"
      viewBox="0 0 38 14"
      className="absolute -bottom-[13px] left-1/2 -translate-x-1/2 group-data-[side=bottom]/select-popover:-top-[13px] group-data-[side=bottom]/select-popover:-bottom-auto group-data-[side=bottom]/select-popover:rotate-180"
    >
      <path
        d="M0 0 L11 9 C14 12 18 14 19 14 C20 14 24 12 27 9 L38 0"
        fill="var(--surface)"
        stroke="rgba(42,42,42,0.15)"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/**
 * 表单 select 的统一浮层：白底、1px 细边、32px 圆角、统一阴影和居中尾巴。
 * 时长 / 重复 / 具体时段 / 日期都从这里出生，保证 border 与 padding 一致。
 */
function SelectPopoverContent({
  className,
  children,
  tail = true,
  // 默认 12px，正好让尾巴尖和触发胶囊留出呼吸
  sideOffset = 12,
  ...props
}: SelectPopoverContentProps) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        sideOffset={sideOffset}
        className={cn(
          'group/select-popover z-[70] rounded-[32px] border border-ink/15 bg-surface text-ink',
          'shadow-[0_18px_46px_-18px_rgba(24,20,40,0.32)] outline-none',
          'data-[state=open]:animate-popover-in',
          className,
        )}
        {...props}
      >
        {tail && <BubbleTail />}
        {children}
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  )
}

export { SelectPopoverContent }
