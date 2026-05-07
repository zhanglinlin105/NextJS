## 1. Token 与侧栏 chrome（全局样式）

- [x] 1.1 审计 `app/globals.css` 中现有 `:root` 与 `.dark` token；列出待调整或新增的侧栏相关变量（`--sidebar-*`、边框、弱色文字；可选 `--sidebar-active-indicator`、`--sidebar-muted`）。
- [x] 1.2 更新亮色主题 token：软化 `--bg-page`（可选 `--bg-card`）以利长读；将 `--sidebar-active-bg` / `--sidebar-active-text` 的视觉噪音压低为低饱和表面，accent 按设计仅用于指示条与/或文字强调。
- [x] 1.3 更新暗色主题 token，使语义角色与亮色侧一致（chrome 上无孤立近白块）；确认 `--sidebar-bg` 与 `--bg-page` 的层级关系有意为之、可读。
- [x] 1.4 重构 `.sidebar-item`、`.sidebar-child` 及相关规则：激活态为窄左指示条 + 轻量表面；hover 轻于激活；颜色仅来自 token。

## 2. 根布局与组件

- [x] 2.1 若激活指示条需要额外承载，更新 `app/components/Sidebar.tsx`（如伪元素宿主或额外 span）；所有主题相关颜色使用 token 或既有语义类 — chrome 上禁止新增原始 `stone`/`white`。
- [x] 2.2 检查 `app/components/ThemeToggle.tsx` 与 `app/layout.tsx` 的壳层背景/边框，与 `--bg-page` 及 token 边框对齐。
- [x] 2.3 （可选）在 `globals.css` 中扩展 Tailwind `@theme inline`，为更多语义色提供映射；若新增，在 `design.md` 中记录命名。

## 3. 内容页与覆盖规则

- [x] 3.1 找出在 `.gh-prose` 外仍使用 `bg-white`、`text-stone-*` 等色板类的 demo/教程页；优先首页、高流量 demo、暗色下明显发亮的页面。
- [x] 3.2 将优先页面迁到语义 token 或 `gh-prose` + token；迁移后删除 `.dark .gh-prose` 中已无用的选择器。
- [x] 3.3 抽检 `ThemeToggle` 与 `localStorage` 引导脚本：无闪屏；迁移后两套主题下 chrome 符合规格。

## 4. 验证

- [x] 4.1 在亮/暗主题下对「正文相对 `--bg-page`」「侧栏标签相对 `--sidebar-bg`」做对比度抽检；若任一对低于所用字号下的 WCAG 2.1 AA，则回调 token。
- [x] 4.2 人工长读：两套主题下各滚动长文排版页约十分钟，确认侧栏较变更前更「安静」（验收标准对齐 proposal 中的干系人诉求）。
