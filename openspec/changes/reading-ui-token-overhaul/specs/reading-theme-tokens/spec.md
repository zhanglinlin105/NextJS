## ADDED Requirements（新增需求）

### Requirement: 阅读表面与 chrome 具备完整语义 token

系统必须为页面背景、卡片/表面背景、边框、主/次/弱文字、强调色（accent），以及侧栏专用表面（侧栏背景、行 hover、行激活背景、行激活文字、可选的激活指示条颜色）定义 CSS 自定义属性。亮色（`:root`）与暗色（`.dark`）主题必须各自提供完整集合，使依赖主题的布局区域在组件中不依赖写死 hex。

#### Scenario: 主题切换下 chrome 表现一致

- **当** 用户在根布局上在亮色与暗色主题间切换  
- **则** 侧栏背景、侧栏边框、侧栏导航项文字、hover 与激活态必须从当前主题的语义 token 集推导，chrome 上不得残留仅适配亮色的背景块  

### Requirement: 侧栏激活与 hover 符合「长读」取向

系统必须为侧栏导航项设定样式，使激活态以**低饱和表面**为主，并以**窄 accent 信号**（例如左侧边框或宽度不超过 4px 的条）作为主要识别手段，而非整行高饱和 accent 填充。hover 态的表面变化必须比激活态更轻。

#### Scenario: 激活项可在无大面积 accent 底的情况下被识别

- **当** 侧栏项对应当前路由，或为当前路由的展开父级  
- **则** 用户必须能通过至少两种手段感知激活态：字重变化、绑定语义「激活文字」token 的文字色、使用 accent 或 active-border 类 token 的窄指示条；且整行背景饱和度不得与正文内链所用全局链接 accent 色相同量级（避免整行像大块链接色块）  

### Requirement: 新增与重构 UI 的主题色必须走 token

本变更中新增或修改的应用代码，不得在布局或教程 chrome 上使用原始 Tailwind 色板工具类（如 `bg-white`、`text-stone-*`、`border-stone-*`）表达主题相关颜色，除非在 `design.md` 中书面登记的明确例外。主题相关颜色必须使用 `var(--token-name)`（内联或基于 class）或在 `@theme` 中映射到上述变量的 Tailwind 工具类。

#### Scenario: 根布局 chrome 仅引用 token

- **当** 在实现完成后检查 `app/layout.tsx` 与 `app/components/Sidebar.tsx`  
- **则** 壳层（侧栏、若已设置的主滚动区背景、边框）的主题相关颜色必须仅引用语义 token，上述属性不得使用原始色板 utility 类  

### Requirement: 正文与排版可读性满足长读对比度

在 token 调整后，系统必须保持 `--text-body` 与 `--bg-page` 之间、以及用于导航标签的 `--text-secondary` 与侧栏表面之间具备足够对比度，使阅读布局中的常规字号正文在亮暗两套主题下均满足 WCAG 2.1 AA。

#### Scenario: 亮暗主题通过抽检对比度

- **当** 在两种主题下测量默认正文相对页面背景、侧栏次级标签相对侧栏背景的对比度  
- **则** 用作主要阅读内容或 chrome 导航标签的常规文字，其计算对比度须不低于 4.5:1  
