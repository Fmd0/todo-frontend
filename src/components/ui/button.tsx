import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  // 不写 outline-none：焦点描边交给 index.css 的 :focus-visible 规则
  'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-medium transition-[background-color,opacity,transform,filter] select-none active:enabled:scale-[0.98] disabled:pointer-events-none disabled:opacity-60',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground hover:enabled:opacity-90',
        outline: 'border border-line bg-surface text-ink hover:enabled:bg-secondary',
        ghost: 'text-ink hover:enabled:bg-secondary',
        secondary:
          'bg-secondary text-secondary-foreground hover:enabled:brightness-[0.97]',
        danger: 'text-danger hover:enabled:bg-danger/10',
      },
      size: {
        sm: 'h-8 rounded-full px-3 text-sm',
        md: 'h-10 rounded-full px-4 text-[15px]',
        lg: 'h-12 rounded-full px-6 text-base',
        icon: 'size-10 rounded-full',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

export type ButtonProps = ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }

function Button({
  className,
  variant,
  size,
  asChild = false,
  type = 'button',
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : 'button'
  return (
    <Comp
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
      {...(asChild ? {} : { type })}
    />
  )
}

export { Button }
