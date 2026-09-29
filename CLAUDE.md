# 前端代码规范

## 技术栈
React 19 + TypeScript + Vite + Tailwind v4 + shadcn/ui + Zustand + date-fns + lucide-react

## 目录
src/components/ui      基础 UI
src/features/<domain>  业务模块
src/hooks              跨模块 hooks
src/lib                工具/常量/配置
src/types              全局类型
src/pages              页面组件
src/layouts            布局组件
src/routes.tsx         路由集中定义

## 命名
组件 PascalCase.tsx；hooks useXxx.ts；工具 camelCase.ts；常量 SCREAMING_SNAKE_CASE

## 组件
- 函数组件 + function 声明
- Props interface XxxProps
- 单文件 < 200 行，组件 < 150 行
- 派生状态不存 state，直接算
- 不用 useEffect 做可推导逻辑

## TypeScript
- 禁 any，用 unknown + 类型守卫
- 导出函数写返回类型
- 联合类型优先于 enum

## 样式
- 只用 Tailwind，className 用 cn()
- 颜色/间距走 token，不硬编码
- 移动优先

## 状态
- 局部 useState，跨组件 Zustand
- 服务端数据 TanStack Query
- 不在组件里直接 fetch

## 多页面路由
- 路由集中定义在 src/routes.tsx
- 页面组件放 src/pages/<name>/index.tsx
- 布局组件放 src/layouts/
- 页面级组件必须懒加载
- 嵌套路由用 Layout + Outlet
- 鉴权路由用 RequireAuth 包裹
- 必须有 404 页面
- URL 状态用 search params
- 底部 Tab 对应嵌套路由

## 红线
- 不提交 console.log / 注释代码 / 未使用变量
- 列表 key 不用 index
- 按钮用 button，图标加 aria-label
- 事件冒泡显式处理
- 新文件必须放对目录

## 流程
- 改代码前先说明改哪些文件、为什么
- 新增依赖前先问
- 不确定时先问，不要猜
- 每次对话结束，生成一条git commit message，内容简介，控制在30字以内