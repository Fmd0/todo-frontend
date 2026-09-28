import { Sheet, SheetContent } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import type { Todo } from '@/types/todo'
import {
  ACTION_MENU_DELETE_KEY,
  ACTION_MENU_EDIT_KEY,
  ACTION_MENU_ITEMS,
} from '../constants'
import { useTodoModalStore } from '../store/useTodoModalStore'

export interface TodoActionSheetProps {
  todo: Todo
}

/** 点击任务项弹出的操作列表 */
function TodoActionSheet({ todo }: TodoActionSheetProps) {
  const closeActions = useTodoModalStore((state) => state.closeActions)
  const openEditForm = useTodoModalStore((state) => state.openEditForm)
  const openDeleteConfirm = useTodoModalStore((state) => state.openDeleteConfirm)

  function handleSelect(key: string): void {
    if (key === ACTION_MENU_EDIT_KEY) {
      closeActions()
      openEditForm(todo)
      return
    }
    if (key === ACTION_MENU_DELETE_KEY) {
      // 操作列表保持在下面，二次确认叠在它之上
      openDeleteConfirm(todo)
    }
  }

  return (
    <Sheet
      open
      onOpenChange={(next) => {
        if (!next) closeActions()
      }}
    >
      <SheetContent
        label={`「${todo.title}」的操作`}
        className="px-8 pt-2.5 pb-6"
      >
        <ul>
          {ACTION_MENU_ITEMS.map((item) => (
            <li key={item.key}>
              <button
                type="button"
                onClick={() => handleSelect(item.key)}
                className={cn(
                  'flex h-[53px] w-full items-center gap-2.5 rounded-[18px] px-4 text-left text-[18px] transition-colors',
                  item.danger
                    ? 'text-danger hover:bg-danger/10'
                    : 'text-ink-strong hover:bg-secondary',
                )}
              >
                <item.icon className="size-6 shrink-0" aria-hidden="true" />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </SheetContent>
    </Sheet>
  )
}

export { TodoActionSheet }
