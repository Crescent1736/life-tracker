# 生活助手 · 任务 & 记账

双功能个人工具：To-Do List + 记账，数据存储在浏览器 localStorage。

## 技术栈

- React + Vite + TypeScript
- Tailwind CSS + shadcn/ui
- Recharts（图表）
- date-fns（日期处理）
- @dnd-kit（拖拽排序）

## 启动

```bash
cd life-tracker
npm install
npm run dev
```

浏览器打开终端显示的本地地址（通常是 http://localhost:5173）。

## 构建

```bash
npm run build
npm run preview
```

## 功能

### 任务
- 今日聚焦 / 未来截止 / 待定想法 三个分区
- 优先级、截止日期、拖拽排序
- 逾期高亮、归档、每周复盘

### 记账
- 金额 + 分类 + 日期 + 备注
- 预置 8 类 + 自定义分类（名称 + emoji）
- 饼图 + 条形图统计
- 流水列表 + 分类筛选
