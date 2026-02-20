# 农业产品溯源系统

一个基于 Next.js 14 的农业产品溯源系统前端项目，支持小麦和鸡蛋两种产品的全链路溯源追踪。

## 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: TailwindCSS + shadcn/ui
- **图表**: Recharts
- **地图**: Leaflet + OpenStreetMap
- **UI组件**: Radix UI + shadcn/ui

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建生产版本

```bash
npm run build
npm start
```

## 项目结构

```
.
├── app/                    # Next.js App Router 页面
│   ├── api/               # API Routes (Mock 数据接口)
│   ├── dashboard/         # 总览页
│   ├── products/          # 产品列表页
│   │   └── [id]/         # 产品详情页
│   ├── map/              # 地图页
│   └── analytics/        # 统计分析页
├── components/           # React 组件
│   ├── ui/              # shadcn/ui 基础组件
│   ├── layout/          # 布局组件（侧边栏、头部）
│   ├── trace-map.tsx    # 溯源地图组件
│   └── map-view.tsx     # 地图视图组件
├── data/                # Mock 数据生成
│   └── mock-data.ts    # 数据生成器
├── lib/                 # 工具函数和类型定义
│   ├── types.ts        # TypeScript 类型定义
│   └── utils.ts        # 工具函数
└── public/             # 静态资源
```

## 主要功能

### 1. 总览页 (/dashboard)

- **KPI 卡片**: 在售批次数、覆盖产地数、近30天质检通过率、预警事件数
- **趋势图表**: 近30天产量/出货量趋势（面积图）
- **产品占比**: 小麦 vs 鸡蛋（饼图）
- **质检统计**: 各环节质检通过率（柱状图）
- **预警列表**: 最近10条预警事件

### 2. 产品批次页 (/products)

- **产品筛选**: 按类型（小麦/鸡蛋）、省份、状态筛选
- **关键字搜索**: 搜索批次号、产品名
- **批次列表**: 显示批次详细信息
- **导出功能**: 导出 CSV 文件

### 3. 产品详情页 (/products/[id])

- **批次摘要**: 批次基本信息、质检结论、风险等级
- **溯源时间线**: 完整的生产流通链路（8个环节）
- **链路地图**: 可视化展示批次流转路径
- **风险合规**: 预警事件与处理状态
- **检验报告**: 查看和下载质检报告（模拟）

### 4. 地图页 (/map)

- **节点筛选**: 按产品类型、环节类型筛选
- **地图可视化**: 显示产地、加工厂、仓库、目的地节点
- **节点信息**: 点击标记查看节点详情和关联批次
- **统计信息**: 节点数量统计

### 5. 统计分析页 (/analytics)

- **产地分布**: Top 10 产地/省份统计（柱状图）
- **预警分布**: 预警类型分布（饼图、条形图）
- **追踪耗时**: 从产地到销售的平均天数统计

## Mock API 接口

所有 API 接口位于 `app/api/` 目录下，使用本地 Mock 数据：

### GET /api/summary
获取总览页数据（KPI、图表数据、预警列表）

### GET /api/batches
获取批次列表
- 查询参数:
  - `type`: 产品类型 (wheat/egg)
  - `q`: 关键字搜索
  - `province`: 省份筛选
  - `status`: 状态筛选 (normal/warning/recall)
  - `sortBy`: 排序字段 (date/risk/status)
  - `sortOrder`: 排序方向 (asc/desc)

### GET /api/batches/[id]
获取单个批次详情

### GET /api/batches/[id]/trace
获取批次溯源时间线事件

### GET /api/alerts
获取预警事件列表
- 查询参数:
  - `status`: 状态筛选
  - `level`: 风险等级筛选

### GET /api/map-nodes
获取地图节点数据

### GET /api/analytics
获取统计分析数据
- 查询参数:
  - `type`: 产品类型筛选

## Mock 数据说明

- **批次数量**: 24 条（12 条小麦 + 12 条鸡蛋）
- **每条批次**: 至少 8 个溯源事件（产地、投入品、采收、加工、质检、仓储、运输、销售）
- **数据范围**: 覆盖 8 个省份，随机生成坐标和日期
- **预警事件**: 根据批次状态自动生成

## 替换为真实后端

要替换为真实后端 API，需要：

1. **修改 API 调用**: 将所有 `fetch('/api/...')` 替换为真实后端地址
   ```typescript
   // 示例：使用环境变量
   const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.example.com'
   fetch(`${API_BASE_URL}/batches`)
   ```

2. **数据格式适配**: 确保真实 API 返回的数据格式与 Mock 数据一致，或修改组件中的数据处理逻辑

3. **认证处理**: 添加认证 token 到请求头
   ```typescript
   fetch(url, {
     headers: {
       'Authorization': `Bearer ${token}`
     }
   })
   ```

4. **错误处理**: 添加更完善的错误处理和重试机制

5. **环境变量**: 在 `.env.local` 中配置 API 地址
   ```
   NEXT_PUBLIC_API_BASE_URL=https://api.example.com
   ```

## 主题色配置

系统使用蓝色系主题，主要颜色定义在 `app/globals.css` 中：

- 主色: `hsl(217, 91%, 60%)` - 蓝色
- 背景: 浅色背景 `hsl(210, 40%, 98%)`
- 卡片: 白色背景，圆角 `2xl`，轻阴影

## 响应式设计

- **桌面优先**: 默认桌面布局
- **移动端**: 768px 以下侧边栏自动折叠
- **断点**: 使用 TailwindCSS 默认断点 (sm, md, lg, xl, 2xl)

## 浏览器支持

- Chrome (最新版)
- Firefox (最新版)
- Safari (最新版)
- Edge (最新版)

## 开发注意事项

1. **Leaflet 地图**: 需要在客户端渲染，使用 `dynamic` 导入并设置 `ssr: false`
2. **类型安全**: 所有数据都有 TypeScript 类型定义
3. **组件复用**: UI 组件使用 shadcn/ui，保持一致性
4. **状态管理**: 使用 React Hooks 进行状态管理，未使用外部状态库

## 许可证

MIT
