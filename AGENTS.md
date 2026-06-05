# AGENTS.md

本文件用于指导 Codex/代理在本仓库中协作开发。请优先遵循这里的项目约定；如果用户在当前对话中给出更具体的要求，以用户最新要求为准。

## 项目概览

- 项目类型：Vue 3 + TypeScript + Vite 前端后台管理系统。
- 当前目录只是前端部分；后端项目位于 `E:\MyData\IDEA\itmk-base-parent`。
- 主要业务：物资/商品、入库、发放、盘库、库房、公告、系统用户/角色/菜单权限管理。
- UI 与功能库：Element Plus、Element Plus Icons、Pinia、Vue Router、Axios、ECharts、vxe-table、vue3-print-nb。
- 开发服务器：`vite.config.ts` 中配置为 `0.0.0.0:8085`，接口基础地址为 `process.env.BASE_API = "http://localhost:8089"`。

## 常用命令

- 安装依赖：`npm install`
- 本地开发：`npm run dev`
- 类型检查并构建：`npm run build`
- 预览构建产物：`npm run preview`

改动完成后，优先运行 `npm run build` 做基础验证。如果只是文档改动，可以说明未运行构建。

## 目录约定

- `src/main.ts`：应用入口，注册 Router、Pinia、Element Plus、vxe-table、打印插件、全局图标和全局属性。
- `src/router/index.ts`：路由配置。当前实际创建路由时使用 `constantRoutes`，完整业务路由定义在同文件的 `routes` 变量中。
- `src/permission.ts`、`src/permission/hasPerm.ts`：登录/权限相关逻辑。
- `src/http/index.ts`：Axios 封装、请求/响应拦截、统一错误提示。
- `src/api/<module>/`：按业务模块存放 API 方法和对应 Model 类型。
- `src/composables/<module>/`：按业务模块抽取表格、弹窗、查询、选择器等组合式逻辑。
- `src/store/<module>/`：Pinia store。登录 store 使用 `pinia-plugin-persist` 持久化 `token` 和 `userId`。
- `src/views/<module>/`：页面级 Vue SFC。
- `src/layout/`：后台主布局、菜单、顶部栏、标签页、仪表盘等。
- `src/components/`：通用组件，如 `SysDialog.vue`。
- `src/hooks/`：全局实例、弹窗等通用 hook。
- `src/type/`：通用类型和枚举。
- `src/assets/`、`public/`：静态资源。

## 编码与风格

- Vue 页面优先使用 `<script setup lang="ts">`，沿用现有 Composition API 写法。
- 新业务模块尽量按既有结构拆分为：
  - `src/api/<module>/index.ts`
  - `src/api/<module>/<Module>Model.ts`
  - `src/composables/<module>/useTable.ts`
  - `src/composables/<module>/use<Module>.ts`
  - `src/views/<module>/...vue`
- Element Plus 组件、图标和消息提示沿用现有用法。按钮图标优先从 `@element-plus/icons-vue` 引入。
- 表格、分页、查询、弹窗逻辑优先复用已有 composable 形态，不要把大量业务逻辑堆在模板里。
- API 方法统一通过 `@/http` 调用，保持 `get/post/put/delete/upload` 的封装风格。
- 导入路径优先使用 `@` 指向 `src`。
- 保持改动范围小，不做无关重构。

## 权限与路由注意点

- 页面按钮权限通常通过 `global.$hasPerm([...])` 控制。
- 路由 `meta.roles` 使用类似 `sys:user:add`、`sys:menu` 的权限编码。新增菜单或页面时，要让路由、菜单数据、按钮权限和后端权限码保持一致。
- 当前 `createRouter` 使用的是 `constantRoutes`，如果需要启用完整业务路由或动态路由，要先确认权限加载逻辑，避免直接替换导致登录后页面异常。

## 接口与状态注意点

- `src/http/index.ts` 会在非 `code == 200` 时弹出错误并 reject。调用方通常按 `if (res && res.code == 200)` 处理成功逻辑。
- `process.env.BASE_API` 是通过 Vite `define` 注入的对象，不是标准 `import.meta.env` 写法。修改环境变量方案前要评估全项目引用。
- 登录信息在 `src/store/login/index.ts` 中持久化到 `localStorage`，涉及鉴权时不要随意改动持久化字段名。

## 文件编码注意点

- 仓库中部分中文注释和页面文案在当前环境下显示为乱码，可能存在历史编码问题。
- 修改这些文件时，尽量只改需要改的代码行，不要整文件格式化或批量重写，避免进一步破坏中文内容。
- 新增文件建议使用 UTF-8 编码。

## 安全操作规则

- 修改代码时不要直接删除源代码。需要替换旧逻辑时，先把原代码注释掉，再在旁边或下方写新代码，方便用户对照和恢复。
- 禁止批量删除文件或目录。
- 需要删除文件时，只能一次删除一个明确路径的文件。
- 如果用户要求批量删除文件，应停止操作并请用户手动删除，或请用户明确逐个文件路径。
- 不要执行 `git reset --hard`、批量 `git checkout --`、递归删除等破坏性操作，除非用户明确要求并已确认。
- 工作区可能已有用户改动。不要还原、覆盖或清理与当前任务无关的改动。

## 验证建议

- 代码改动后优先运行 `npm run build`。
- 前端交互或样式改动后，启动 `npm run dev` 并在浏览器检查关键页面。
- 涉及权限、登录、路由、接口封装的改动，要重点检查登录跳转、菜单展示、按钮权限和接口错误提示。
