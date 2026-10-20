import * as PopoverPrimitive from '@radix-ui/react-popover'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

function Popover(props: ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root {...props} />
}

function PopoverTrigger(
  props: ComponentProps<typeof PopoverPrimitive.Trigger>,
) {
  return <PopoverPrimitive.Trigger {...props} />
}

export type PopoverContentProps = ComponentProps<
  typeof PopoverPrimitive.Content
>

function PopoverContent({
  className,
  align = 'end',
  sideOffset = 12,
  children,
  ...props
}: PopoverContentProps) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        align={align}
        sideOffset={sideOffset}
        className={cn(
          'group z-50 rounded-[24px] bg-popover text-popover-foreground',
          'shadow-[0_18px_50px_-12px_rgba(24,20,40,0.28)]',
          'outline-none data-[state=open]:animate-popover-in',
          className,
        )}
        {...props}
      >
        {children}
        {/* 指向触发按钮的小箭头 */}
        <span
          aria-hidden="true"
          className="absolute -top-1.5 right-9 size-3 rotate-45 rounded-[3px] bg-popover group-data-[side=top]:-top-auto group-data-[side=top]:-bottom-1.5"
        />
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  )
}

export { Popover, PopoverTrigger, PopoverContent }
