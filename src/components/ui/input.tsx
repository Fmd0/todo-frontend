import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export type InputProps = ComponentProps<'input'>

function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        'w-full min-w-0 bg-transparent text-ink outline-none placeholder:text-ink-muted disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}

export { Input }
