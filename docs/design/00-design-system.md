# VideoPro 设计系统

> 所有页面 prompt 引用此文件作为设计基础

## 品牌定义

- **产品名**: VideoPro
- **定位**: 专业级 AI 视频广告生成平台
- **调性**: 专业可信赖 + 现代科技感 + 操作简洁直觉

## 色彩体系

| 用途 | 色值 | 说明 |
|------|------|------|
| Primary | `#6366F1` (Indigo-500) | 主操作按钮、链接、焦点态 |
| Primary Hover | `#4F46E5` (Indigo-600) | 按钮悬停 |
| Secondary | `#8B5CF6` (Violet-500) | AI 相关、生成进度、渐变辅助 |
| Success | `#10B981` (Emerald-500) | 成功状态、完成标识 |
| Warning | `#F59E0B` (Amber-500) | 警告、处理中 |
| Error | `#EF4444` (Red-500) | 错误、失败 |
| Background | `#09090B` (Zinc-950) | 页面主背景（暗色主题） |
| Surface | `#18181B` (Zinc-900) | 卡片、面板背景 |
| Surface Elevated | `#27272A` (Zinc-800) | 悬浮元素、下拉菜单 |
| Border | `#3F3F46` (Zinc-700) | 边框、分割线 |
| Text Primary | `#FAFAFA` (Zinc-50) | 主文字 |
| Text Secondary | `#A1A1AA` (Zinc-400) | 辅助文字 |
| Text Muted | `#71717A` (Zinc-500) | 占位符、禁用文字 |

**渐变**: AI 功能相关元素使用 `linear-gradient(135deg, #6366F1, #8B5CF6)` 渐变

## 字体

- **标题**: Inter, -apple-system, sans-serif, font-weight: 600-700
- **正文**: Inter, font-weight: 400
- **代码/数据**: JetBrains Mono, monospace
- **中文**: "PingFang SC", "Noto Sans SC", sans-serif

| 级别 | 大小 | 行高 | 用途 |
|------|------|------|------|
| H1 | 36px / 2.25rem | 1.2 | 页面标题 |
| H2 | 24px / 1.5rem | 1.3 | 区块标题 |
| H3 | 20px / 1.25rem | 1.4 | 卡片标题 |
| Body | 14px / 0.875rem | 1.5 | 正文 |
| Small | 12px / 0.75rem | 1.4 | 标签、辅助信息 |

## 间距

基础单位 4px，使用 4/8/12/16/20/24/32/40/48/64 序列

## 圆角

- 小元素（标签、徽章）: 6px
- 中元素（按钮、输入框）: 8px
- 大元素（卡片、面板）: 12px
- 超大元素（模态框、弹窗）: 16px

## 组件规范

### 按钮
- **Primary**: 背景 Indigo-500，白色文字，hover Indigo-600，圆角 8px，高度 40px
- **Secondary**: 背景 Zinc-800，Zinc-50 文字，hover Zinc-700，圆角 8px
- **Ghost**: 透明背景，Zinc-400 文字，hover 背景 Zinc-800
- **Danger**: 背景 Red-500，白色文字
- 禁用态: opacity 0.5, cursor not-allowed

### 输入框
- 背景 Zinc-900，边框 Zinc-700，圆角 8px，高度 40px
- 聚焦: 边框变为 Indigo-500，外发光 ring
- 错误: 边框变为 Red-500
- placeholder 颜色 Zinc-500

### 卡片
- 背景 Zinc-900，边框 Zinc-800，圆角 12px
- hover: 边框变为 Zinc-700，微弱上移阴影
- padding: 24px

### 模态框/弹窗
- 背景 Zinc-900，圆角 16px，backdrop blur
- 遮罩层 black/60

### 标签/徽章
- 小圆角 6px，padding 4px 8px
- 状态色背景（opacity 10%）+ 对应色文字

## 布局

- 最大内容宽度: 1280px，居中
- 侧边栏宽度: 240px（可折叠）
- 顶部导航高度: 64px
- 页面内边距: 24px-32px

## 动效

- 过渡: 150ms ease-in-out（按钮、hover）
- 进入动画: 200ms ease-out（模态框、下拉）
- 加载: 骨架屏 shimmer 动画（Zinc-800 → Zinc-700 闪烁）

## 暗色主题

MVP 仅暗色主题，不做亮色切换。所有设计基于暗色背景。
