import { create } from 'zustand'
import type { Todo, TimeType } from '../../../types/todo'

export type FormSheetMode = 'create' | 'edit'

export interface FormSheetState {
  mode: FormSheetMode
  /** 编辑模式下用于回填的任务 */
  todo: Todo | null
  /** 新增模式下预选的时间分类 */
  defaultTimeType: TimeType
  /** 已完成任务打开时只读 */
  readOnly?: boolean
}

interface TodoModalState {
  /** 任务操作弹窗当前指向的任务，null 表示关闭 */
  actionTodo: Todo | null
  /** 新增/编辑任务弹窗状态，null 表示关闭 */
  formSheet: FormSheetState | null
  /** 删除二次确认指向的任务，null 表示关闭 */
  deleteTarget: Todo | null
  openActions: (todo: Todo) => void
  closeActions: () => void
  openCreateForm: (defaultTimeType: TimeType) => void
  openEditForm: (todo: Todo) => void
  openReadOnlyForm: (todo: Todo) => void
  closeForm: () => void
  openDeleteConfirm: (todo: Todo) => void
  closeDeleteConfirm: () => void
}

export const useTodoModalStore = create<TodoModalState>((set) => ({
  actionTodo: null,
  formSheet: null,
  deleteTarget: null,

  openActions: (todo) => set({ actionTodo: todo }),
  closeActions: () => set({ actionTodo: null, deleteTarget: null }),

  openCreateForm: (defaultTimeType) =>
    set({ formSheet: { mode: 'create', todo: null, defaultTimeType } }),
  openEditForm: (todo) =>
    set({ formSheet: { mode: 'edit', todo, defaultTimeType: todo.timeType } }),
  openReadOnlyForm: (todo) =>
    set({
      formSheet: {
        mode: 'edit',
        todo,
        defaultTimeType: todo.timeType,
        readOnly: true,
      },
    }),
  closeForm: () => set({ formSheet: null }),

  openDeleteConfirm: (todo) => set({ deleteTarget: todo }),
  closeDeleteConfirm: () => set({ deleteTarget: null }),
}))
