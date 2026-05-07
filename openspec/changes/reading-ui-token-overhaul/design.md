## 背景与现状（Context）

应用使用 Next.js App Router，根布局为 `Sidebar` + 可滚动 `main`。`app/globals.css` 已为 `:root` 与 `.dark` 定义 GitHub 风格的语义 token，并提供 `.gh-prose` 与侧栏工具类。实际页面中常混合 **内联 `var(--*)`**、**Tailwind 色板工具类**（`stone`、`white`、`blue-*`）以及 `.dark .gh-prose` 下的**属性选择器覆盖**，导致暗色表现不均与视觉噪音。干系人偏好：**长文阅读**、**新增/重构 UI 仅用 token**、**首轮视觉重点在侧栏（chrome）**。

## 目标与非目标（Goals / Non-Goals）

**目标：**

- 重新定义或扩展语义 token，使侧栏 **hover/激活** 更安静（低饱和表面；accent 留给窄指示条或文字，而非大块填充）。
- 保证 **根级 chrome**（侧栏、可选的主壳边框/背景）在两种主题下**仅**由 token 推导。
- 在阅读向前提下软化 **页面背景**（通过 `--bg-page` 或等价变量），与侧栏调校并行或稍后，且不牺牲正文所需的 WCAG 友好对比度。
- 书面说明 **何时允许使用 Tailwind 色板工具类** vs **必须仅用 token**，以指导分阶段页面迁移。

**非目标：**

- 除非对比度或焦点可见性需要，否则不重做侧栏信息架构（分组、文案、移动端抽屉行为）。
- 不替换 Geist 字体、不重写与主题无关的 demo 业务逻辑。
- 不追求与 GitHub 或任意第三方产品的像素级一致。
- 不要求单次 PR 迁移全部 demo 页（允许增量迁移）。

## 技术决策（Decisions）

1. **Token 仍以 `globals.css` 中的 CSS 自定义属性为唯一事实来源**  
   *理由*：已集中管理；与 `<html class="dark">` 的内联主题脚本配合良好。  
   *曾考虑*：仅以 Tailwind `@theme` 为主 — 否，因大量组件已用 `var(--*)` 且 prose 覆盖以 CSS 为主。

2. **侧栏激活态：优先「左侧细指示条 + 轻量表面」，而非整行高饱和 accent 底**  
   *理由*：减少余光中常驻色块面积。  
   *曾考虑*：保留 GitHub 式浅蓝整行 — 否，因产品明确阅读疲劳问题。

3. **本变更涉及的新增/重构 UI 必须使用语义 token**（`var(--...)`）或在扩展后的 `@theme` 中映射到同一变量的 Tailwind 类；主题相关表面不得使用原始 `bg-white` / `text-stone-*` 等。  
   *理由*：亮暗单一路径。  
   *例外*：demo 内刻意独立于主题的静态示意（须极少见，且每文件用代码注释标明）。

4. **`.dark .gh-prose [class*="..."]` 规则分阶段退场**  
   *理由*：字符串前缀匹配脆弱。长期通过页面迁 token 减少覆盖；短期在高流量页迁移完成前可保留。  
   *权衡*：覆盖规则与 token 并存会造成短期重复。

5. **`@theme inline` 扩展（实现阶段可选）**  
   将更多 Tailwind 颜色别名映射到同一组 CSS 变量，便于 JSX 使用 `bg-background` 等与 token 一致的写法。  
   *理由*：人机工程更好；若新代码全部用 `style={{}}` 或任意值属性则非必须 — 由 apply 阶段取舍。

## 风险与权衡（Risks / Trade-offs）

- **[风险]** 软化后 `--text-muted` 或侧栏子项 **对比度回退** → **缓解**：对 `--sidebar-bg`、`--bg-page` 上的正文与导航标签做 WCAG 2.1 AA 抽检；调 token 而非逐页打补丁。
- **[风险]** 仍用原始 Tailwind 的 demo 页在新 chrome 旁显得「不对」 → **缓解**：书面约定迁移顺序；接受阶段性视觉漂移，或在前 N 条路由完成前暂不对外宣称「v2 chrome」完成。
- **[风险]** 过度柔和导致当前路由难辨认 → **缓解**：激活态保留**多渠道**提示（字重 + 左条 + 文字色），不单靠大面积颜色。

## 迁移计划（Migration Plan）

1. 在 `globals.css` 落地 token + 侧栏 CSS（若左侧指示条需要，对 `Sidebar.tsx` 做最小 class/标记调整）。
2. 验证主题切换与 `localStorage` 引导脚本仍只切换 `html.dark`。
3. 在两套主题下软化 `--bg-page`（及必要时相关边框）。
4. 对高曝光路由逐步替换硬编码色；随覆盖率提高收缩 `.dark .gh-prose` 覆盖。
5. 回滚：整组 CSS/样式改动 `git revert` 即可；无数据迁移。

## 实现备注：`@theme inline` 映射（apply 阶段已加）

以下名称在 `app/globals.css` 的 `@theme inline` 中与语义 token 对齐，供 Tailwind utility 使用：

- `--color-background` → `--bg-page`
- `--color-foreground` → `--text-body`
- `--color-card` → `--bg-card`
- `--color-muted` → `--text-muted`
- `--color-border` → `--border`
- `--color-border-light` → `--border-light`
- `--color-accent` → `--accent`

## 待决问题（Open Questions）

- 阅读向调色板的具体 hex（实现时用并排预览选定）。
- 是否新增专用 `--sidebar-muted`，或仅在侧栏用更小字号复用 `--text-muted`。
- 并行路由 demo（如 marketing vs shop）是否保持局部视觉差异，或一律继承全局 token。
