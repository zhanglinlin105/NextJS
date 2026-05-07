import Link from "next/link";

const FILE_ORDER = [
  { name: "layout.js", desc: "共享 UI，导航时保留状态，不重新渲染" },
  { name: "template.js", desc: "类似 layout，但导航时会重新挂载（创建新实例）" },
  { name: "error.js", desc: "React 错误边界，捕获子组件运行时错误" },
  { name: "loading.js", desc: "React Suspense 边界，子组件加载时显示" },
  { name: "not-found.js", desc: "调用 notFound() 时显示的 UI" },
  { name: "page.js", desc: "路由的实际页面内容，使路由可公开访问" },
];

const TIERS = [
  {
    label: "基础概念",
    demos: [
      { title: "Client vs Server Components", desc: "所有组件默认是 Server Component，只有标记 'use client' 才是客户端组件", href: "/client-server", note: "含 async 限制、'use client' 边界传播、params/searchParams 深入讲解" },
      { title: "特殊文件 & 渲染顺序", desc: "可视化 layout / template / error / loading / not-found / page 的嵌套渲染层级", href: "/demo" },
      { title: "路由嵌套（3 层 Layout）", desc: "演示父子 layout 的嵌套关系，逐层进入查看层级积累", href: "/nesting" },
    ],
  },
  {
    label: "路由系统",
    demos: [
      { title: "动态路由 [id]", desc: "使用 [id] 文件夹捕获动态参数，包含 loading / error / not-found 场景", href: "/demo/posts/1", note: "Next.js 16 中 params 是 Promise，需要 await" },
      { title: "动态路由嵌套", desc: "多层动态参数 [id]/comments/[commentId]，子路由获取所有父级参数", href: "/demo/posts/1/comments/c1" },
      { title: "路由分组 (Route Groups)", desc: "用 (shop) 和 (marketing) 分组组织路由，不影响 URL", href: "/groups" },
      { title: "Catch-all 路由", desc: "使用 [...slug] 和 [[...slug]] 捕获任意深度的 URL 段", href: "/catch-all" },
    ],
  },
  {
    label: "导航与交互",
    demos: [
      { title: "导航方式 (Navigation)", desc: "Link、useRouter、usePathname、useSearchParams、redirect 等导航方式", href: "/navigation-demo" },
      { title: "Server Actions", desc: "使用 'use server' 指令处理表单提交和数据变更，含 useActionState", href: "/server-actions" },
    ],
  },
  {
    label: "高级路由",
    demos: [
      { title: "并行路由 (Parallel Routes)", desc: "使用 @folder 约定在同一 layout 中同时渲染多个页面", href: "/parallel" },
      { title: "拦截路由 (Intercepting Routes)", desc: "使用 (.) 约定拦截路由，结合 @modal 插槽实现模态框", href: "/intercepting" },
    ],
  },
  {
    label: "数据与渲染",
    demos: [
      { title: "数据获取 (Data Fetching)", desc: "async Server Component 中直接 fetch 数据，并行 vs 顺序获取", href: "/data-fetching" },
      { title: "Streaming & Suspense", desc: "Suspense 边界实现流式渲染，组件按不同速度独立加载", href: "/streaming" },
      { title: "API Routes (Route Handlers)", desc: "使用 route.ts 创建 RESTful API 端点，交互式测试", href: "/api-routes" },
    ],
  },
  {
    label: "工程化",
    demos: [
      { title: "Middleware / Proxy", desc: "请求拦截与处理：设置请求头、认证保护、重定向重写", href: "/middleware-demo", note: "Next.js 16 已将 middleware.ts 改名为 proxy.ts" },
      { title: "Metadata & SEO", desc: "静态 metadata、动态 generateMetadata、title.template 模板", href: "/metadata-seo" },
      { title: "Image & Font 优化", desc: "next/image 图片优化与 next/font 字体优化", href: "/image-font" },
    ],
  },
];

export default function Home() {
  return (
    <div className="max-w-[960px] mx-auto py-10 px-6">
      {/* 顶部标题区 */}
      <header className="mb-10 pb-6" style={{ borderBottom: "1px solid var(--border)" }}>
        <h1 className="text-xl font-semibold" style={{ color: "var(--text-heading)" }}>
          Next.js App Router
        </h1>
        <p className="mt-1.5 text-sm" style={{ color: "var(--text-secondary)" }}>
          面向初学者的交互式教程，涵盖 17 个核心功能模块。按 Tier 1 → 6 顺序学习，每个阶梯的知识建立在前一阶梯之上。
        </p>
      </header>

      {/* Demo 卡片 — 按 Tier 分组 */}
      <div className="space-y-8">
        {TIERS.map((tier, tierIdx) => (
          <section key={tier.label}>
            <h2
              className="text-xs font-semibold mb-3 flex items-center gap-2"
              style={{ color: "var(--text-muted)" }}
            >
              <span className="font-mono">{String(tierIdx + 1).padStart(2, "0")}</span>
              <span className="uppercase tracking-wide">{tier.label}</span>
              <span className="flex-1 h-px" style={{ background: "var(--border)" }} />
            </h2>

            <div
              className="rounded-md overflow-hidden"
              style={{ border: "1px solid var(--border)" }}
            >
              {tier.demos.map((demo, i) => (
                <Link
                  key={demo.href}
                  href={demo.href}
                  className="hover-card group flex items-start justify-between gap-4 py-3 px-4"
                  style={i > 0 ? { borderTop: "1px solid var(--border)" } : undefined}
                >
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium" style={{ color: "var(--text-heading)" }}>
                      {demo.title}
                    </h3>
                    <p className="text-xs mt-0.5" style={{ color: "var(--text-secondary)" }}>
                      {demo.desc}
                    </p>
                    {demo.note && (
                      <p className="text-[11px] mt-1" style={{ color: "var(--text-muted)" }}>
                        {demo.note}
                      </p>
                    )}
                  </div>
                  <svg
                    width="16" height="16" viewBox="0 0 16 16" fill="none"
                    className="shrink-0 mt-0.5"
                    style={{ color: "var(--text-faint)" }}
                  >
                    <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* 特殊文件渲染顺序 */}
      <section className="mt-12">
        <h2 className="text-xs font-semibold mb-4 flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
          <span className="uppercase tracking-wide">特殊文件渲染顺序</span>
          <span className="flex-1 h-px" style={{ background: "var(--border)" }} />
        </h2>

        <div className="space-y-1.5">
          {FILE_ORDER.map((file, i) => (
            <div key={file.name} className="flex items-center gap-3" style={{ paddingLeft: `${i * 20}px` }}>
              <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "var(--text-muted)" }} />
              <code className="font-mono text-[13px] font-semibold" style={{ color: "var(--text-heading)" }}>
                {file.name}
              </code>
              <span className="text-xs" style={{ color: "var(--text-secondary)" }}>{file.desc}</span>
            </div>
          ))}
        </div>

        <pre
          className="mt-6 rounded-md p-4 text-[13px] overflow-x-auto leading-relaxed font-mono"
          style={{ background: "var(--code-bg)", color: "var(--code-text)", border: "1px solid var(--border)" }}
        >
          {`<Layout>           ← 共享布局，状态保持
  <Template>       ← 每次导航重新挂载
    <ErrorBoundary fallback={<Error />}>
      <Suspense fallback={<Loading />}>
        <ErrorBoundary fallback={<NotFound />}>
          <Page />   ← 实际页面内容
        </ErrorBoundary>
      </Suspense>
    </ErrorBoundary>
  </Template>
</Layout>`}
        </pre>
      </section>

      {/* Q&A */}
      <section className="mt-10">
        <h2 className="text-xs font-semibold mb-3 flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
          <span className="uppercase tracking-wide">Q&A 问答集</span>
          <span className="flex-1 h-px" style={{ background: "var(--border)" }} />
        </h2>
        <Link
          href="/qa"
          className="hover-card group flex items-center justify-between py-3 px-4 rounded-md"
          style={{ border: "1px solid var(--border)" }}
        >
          <div>
            <h3 className="text-sm font-medium" style={{ color: "var(--text-heading)" }}>
              问答集
            </h3>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-secondary)" }}>
              整理学习过程中的高频问题与深度解答，按四大领域分类
            </p>
          </div>
          <svg
            width="16" height="16" viewBox="0 0 16 16" fill="none"
            className="shrink-0"
            style={{ color: "var(--text-faint)" }}
          >
            <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </section>

      {/* 项目文件结构 */}
      <section className="mt-10 mb-8">
        <h2 className="text-xs font-semibold mb-4 flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
          <span className="uppercase tracking-wide">项目文件结构</span>
          <span className="flex-1 h-px" style={{ background: "var(--border)" }} />
        </h2>
        <pre
          className="rounded-md p-4 text-[13px] overflow-x-auto leading-relaxed font-mono"
          style={{ background: "var(--code-bg)", color: "var(--code-text)", border: "1px solid var(--border)" }}
        >
          {`app/
├── layout.tsx                ← 根布局（所有页面共享）
├── page.tsx                  ← 首页（本页面）
│
├── demo/                     ← 特殊文件演示
│   ├── layout.tsx / template.tsx / loading.tsx / error.tsx / not-found.tsx
│   ├── page.tsx
│   └── posts/[id]/           ← 动态路由
│       └── comments/[commentId]/  ← 嵌套动态路由
│
├── nesting/                  ← 路由嵌套演示（3 层 Layout）
├── groups/                   ← 路由分组：(shop) + (marketing)
├── catch-all/                ← [...slug] & [[...slug]]
├── client-server/            ← SC vs CC
├── navigation-demo/          ← 导航方式
├── server-actions/           ← Server Actions
├── parallel/                 ← 并行路由 @metrics @activity
├── intercepting/             ← 拦截路由 + @modal
├── data-fetching/            ← 数据获取
├── streaming/                ← Streaming & Suspense
├── api-routes/               ← API Routes
├── middleware-demo/          ← Middleware/Proxy
├── metadata-seo/             ← Metadata & SEO
├── image-font/               ← Image & Font 优化
├── qa/                       ← Q&A 问答集
│
proxy.ts                       ← 中间件（Next.js 16）`}
        </pre>
      </section>
    </div>
  );
}
