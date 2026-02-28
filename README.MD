## 项目概述

**后台管理系统**（`my-vue-app`）是一个基于 Vue 3 的电商后台管理项目，常见功能：用户与权限、商品与订单、营销活动、分销及系统配置等。

## 技术栈说明

- **前端框架**：Vue 3（组合式 API）
- **构建工具**：Vite
- **路由管理**：Vue Router 4
- **状态管理**：Pinia
- **网络请求**：Axios（封装于 `src/https/axios.js`，配合后端接口）
- **权限控制**：
  - 路由守卫（`src/router/permission.js`）
  - 自定义指令 `v-permission`（`src/directives/permistion.js`）
  - 结合菜单动态路由 `addRoutes(menus)` 实现按角色/菜单加载页面


## 运行方式

项目源码主要位于 `my-vue-app` 目录下，可按以下方式运行（需本机安装 Node.js）：

```bash
cd my-vue-app
npm install
npm run dev
```

构建生产版本：

```bash
npm run build
```
