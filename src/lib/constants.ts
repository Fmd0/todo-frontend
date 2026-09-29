/** 设计稿有、但需求未涉及的功能入口统一提示，避免点了没反应 */
export const COMING_SOON_MESSAGE = '该功能暂未实现'

export const TOAST_MESSAGES = {
  createSuccess: '新增成功',
  createFailure: '新增失败',
  updateSuccess: '保存成功',
  updateFailure: '保存失败',
  deleteSuccess: '已删除任务',
  deleteFailure: '删除失败',
} as const

/** 勾选完成后的进度提示，数字由调用点算好传进来 */
export function completedProgressMessage(completed: number, total: number): string {
  return `已完成任务 ${completed}/${total}`
}
