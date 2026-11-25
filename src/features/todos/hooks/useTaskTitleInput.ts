import {
  useEffect,
  useRef,
  type ChangeEvent,
  type CompositionEvent,
  type FocusEvent,
} from 'react'

const TYPING_DELAY_MS = 400
const COMPOSITION_DELAY_MS = 160

export interface UseTaskTitleInputOptions {
  onChange: (title: string) => void
  onCommit: (title: string) => void
}

export interface TaskTitleInputHandlers {
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  onCompositionStart: () => void
  onCompositionEnd: (event: CompositionEvent<HTMLInputElement>) => void
  onBlur: (event: FocusEvent<HTMLInputElement>) => void
}

/** 输入标题时防抖触发智能选图；中文输入法 composition 期间不触发 */
export function useTaskTitleInput({
  onChange,
  onCommit,
}: UseTaskTitleInputOptions): TaskTitleInputHandlers {
  const timeoutRef = useRef<number | null>(null)
  const composingRef = useRef(false)

  function clearTimer(): void {
    if (timeoutRef.current === null) return
    window.clearTimeout(timeoutRef.current)
    timeoutRef.current = null
  }

  function scheduleCommit(title: string, delay: number): void {
    clearTimer()
    timeoutRef.current = window.setTimeout(() => {
      timeoutRef.current = null
      onCommit(title)
    }, delay)
  }

  useEffect(() => clearTimer, [])

  function handleChange(event: ChangeEvent<HTMLInputElement>): void {
    const title = event.target.value
    onChange(title)
    if (composingRef.current) return
    scheduleCommit(title, TYPING_DELAY_MS)
  }

  function handleCompositionStart(): void {
    composingRef.current = true
    clearTimer()
  }

  function handleCompositionEnd(
    event: CompositionEvent<HTMLInputElement>,
  ): void {
    composingRef.current = false
    const title = event.currentTarget.value
    onChange(title)
    scheduleCommit(title, COMPOSITION_DELAY_MS)
  }

  function handleBlur(event: FocusEvent<HTMLInputElement>): void {
    composingRef.current = false
    clearTimer()
    onCommit(event.currentTarget.value)
  }

  return {
    onChange: handleChange,
    onCompositionStart: handleCompositionStart,
    onCompositionEnd: handleCompositionEnd,
    onBlur: handleBlur,
  }
}
