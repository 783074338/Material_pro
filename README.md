# 物资管理系统

一个基于 **Vue 3 + TypeScript + Spring Boot** 的企业物资信息化管理系统，覆盖物资基础资料、入库、发放、库存盘点、库房货架、公告以及系统权限管理等常用业务场景。

## 项目背景

传统物资管理容易出现台账分散、库存不透明、审批流程不清晰、数据追溯困难等问题。本项目以后台管理系统的形式，将物资分类、物资档案、入库申请、发放申请、库存查询、盘库和权限控制集中到同一平台，帮助企业提升物资流转效率和数据管理规范性。

## 技术栈

### 前端

- Vue 3
- TypeScript
- Vite
- Element Plus
- Element Plus Icons
- Pinia
- Vue Router
- Axios
- ECharts
- vxe-table
- vue3-print-nb

### 后端

后端项目地址：

```text
E:\MyData\IDEA\itmk-base-parent
```

后端采用 Maven 多模块结构：

- `itmk-base-parent`：父工程，统一管理依赖版本
- `itmk-base-common`：公共工具、返回结果、状态码等通用模块
- `itmk-base-web`：Web 接口、业务模块、Mapper、配置与启动入口

主要技术：

- Spring Boot 2.4.4
- Java 8
- MyBatis-Plus
- MySQL
- Druid
- JWT
- Swagger / Springfox
- Kaptcha
- EasyPOI
- Lombok

## 核心功能

- **系统登录**：账号登录、验证码校验、JWT 登录状态维护。
- **首页看板**：物资、库存、入库、发放等数据统计展示。
- **物资管理**：物资分类、物资信息维护、图片上传、Excel 导入导出。
- **入库管理**：入库申请、入库明细、审核流转、入库记录查询。
- **发放管理**：物资发放申请、发放明细、审核流转、领用记录查询。
- **库存管理**：实时库存查询、库存申请、库存生成、盘库相关操作。
- **库房管理**：库房与货架信息维护、库房查询、货架绑定。
- **公告管理**：公告发布、编辑、删除和列表查询。
- **权限管理**：用户、角色、菜单、按钮权限配置。

## 项目结构

```text
material-pro
├── public
├── scripts
├── src
│   ├── api             # 接口请求与类型定义
│   ├── assets          # 静态资源
│   ├── components      # 公共组件
│   ├── composables     # 业务组合式逻辑
│   ├── hooks           # 通用 hook
│   ├── http            # Axios 封装
│   ├── layout          # 后台布局
│   ├── permission      # 权限判断
│   ├── router          # 路由配置
│   ├── store           # Pinia 状态管理
│   ├── type            # 公共类型
│   ├── utils           # 工具方法
│   └── views           # 页面
├── package.json
├── vite.config.ts
└── README.md
```

## 快速运行

### 环境要求

- Node.js 18+
- npm
- JDK 8
- Maven
- MySQL 8.x

### 前端启动

```bash
# 克隆项目
git clone https://github.com/783074338/Material_pro.git

# 进入前端项目目录
cd Material_pro

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

前端默认访问地址：

```text
http://localhost:8085
```

接口基础地址在 `vite.config.ts` 中配置：

```text
http://localhost:8089
```

### 后端启动

后端项目目录：

```text
E:\MyData\IDEA\itmk-base-parent
```

启动步骤：

```bash
# 进入后端项目目录
cd E:\MyData\IDEA\itmk-base-parent

# 编译项目
mvn clean package

# 启动 Web 模块
cd itmk-base-web
mvn spring-boot:run
```

后端默认端口：

```text
http://localhost:8089
```

后端启动类：

```text
com.itmk.MaterialApplicatio
```

### 数据库配置

后端当前启用 `test` 配置，配置文件位于：

```text
itmk-base-web/src/main/resources/application-test.yml
```

默认数据库连接：

```text
数据库：material-pro
地址：localhost:3306
用户：root
```

运行前请先创建数据库，并根据本机环境修改数据库账号、密码、图片上传目录等配置。

## 常用命令

### 前端

```bash
# 本地开发
npm run dev

# 类型检查并构建
npm run build

# 预览构建产物
npm run preview
```

### 后端

```bash
# 编译打包
mvn clean package

# 启动后端服务
mvn spring-boot:run
```

## 前后端联调说明

1. 先启动 MySQL，并确认 `material-pro` 数据库可正常连接。
2. 启动后端服务，确认接口服务运行在 `http://localhost:8089`。
3. 启动前端服务，访问 `http://localhost:8085`。
4. 如后端端口或地址发生变化，请同步修改前端 `vite.config.ts` 中的 `process.env.BASE_API`。

## 说明

本仓库主要用于物资管理系统前端代码展示与维护，后端代码位于本机路径 `E:\MyData\IDEA\itmk-base-parent`。如需完整运行项目，请同时准备后端服务和 MySQL 数据库环境。
