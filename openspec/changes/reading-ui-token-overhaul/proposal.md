## 动机（Why）

教程站面向**长时间阅读**，但当前界面偏「硬」（对比度高、强调色抢眼），且**亮色/暗色主题不一致**：部分区域用语义化 CSS 变量，另一部分依赖 Tailwind 色板类与脆弱的 `.dark .gh-prose` 属性选择器覆盖。**侧栏（全局 chrome）**始终占据视野，高饱和激活态与过亮表面会放大疲劳。本变更将产品对齐到**单一 token 视觉体系**，并**优先安抚侧栏**。

## 变更内容（What Changes）

- 引入**阅读优先的语义调色**：更柔和的页面/侧栏表面；侧栏 hover/激活态更克制；强调色（accent）主要用于**窄条指示、链接**等小信号，而非大面积填充 chrome。
- **主题统一走 token**（`globals.css` 中 `:root` / `.dark` 与组件用法）：新增与重构的 UI 应优先使用语义变量；在已书面约定的**例外路径**之外，减少对原始 `stone` / `white` / `blue-*` 的依赖。
- **收紧亮暗一致性**：导航 chrome 与主布局（根 layout、侧栏、主滚动区）切换主题时不应残留「只适配亮色」的块或脱节灰阶。
- 在侧栏 token 调整之后，可选地软化**主内容区背景**（仍通过 token），使文档区与更安静的 chrome 一致。
- **无破坏性 API 或路由变更**；仅视觉与 CSS/类名调整。对外部集成方**非破坏性**；内部 demo 页面外观可能变化。

## 能力范围（Capabilities）

### 新增能力

- `reading-theme-tokens`：面向长文阅读、亮暗一致、侧栏优先 chrome 的语义色与表面 token；以及 Tailwind 工具类在何种情况下允许使用、何时必须仅用 token 的规则说明。

### 修改的既有能力

- 无（本仓库尚无 `openspec/specs/` 下的既有能力规格）。

## 影响面（Impact）

- **`app/globals.css`**：token 定义（`:root`、`.dark`）、侧栏相关类（`.sidebar-item`、`.sidebar-child` 等）；随页面迁移可缩减或替换 `.dark .gh-prose` 的字符串匹配式覆盖。
- **`app/components/Sidebar.tsx`**（若 hover/focus 需对齐 token，含 **`ThemeToggle.tsx`**）：结构可不变；颜色应仅来自 token/已有语义类。
- **`app/layout.tsx`**：若根级为主滚动区设置背景/边框，则与 token 对齐。
- **`app/**` 下 demo/教程页**：将硬编码 Tailwind 颜色逐步迁到 token 或包装容器；chrome 完成后优先处理流量高或暗色下明显错误的页面。
- **Tailwind `@theme`**：可扩展映射，使 `background` / `foreground` 及别名与 token 一致（若在 design 中采纳）。
