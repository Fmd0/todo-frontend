/** 访客任务数据的 owner key */
export const GUEST_OWNER = 'guest'

export const TOAST_MESSAGES = {
  createSuccess: '新增成功',
  createFailure: '新增失败',
  updateSuccess: '保存成功',
  updateFailure: '保存失败',
  deleteSuccess: '已删除任务',
  deleteFailure: '删除失败',
  focusUnavailable: '专注接口暂未接入，本次专注进度未保存',
  pauseFocusUnavailable: '专注已暂停，专注接口暂未接入，进度未保存',
  sessionExpired: '登录已失效，请重新登录',
} as const
