import Link from "next/link";

const NAVIGATION_METHODS = [
  {
    title: "<Link> 组件",
    desc: "HTML <a> 标签的扩展，提供预取（prefetch）和客户端导航。推荐的主要导航方式。",
    href: "/navigation-demo/link-demo",
    color: "border-sky-200 bg-sky-50/30 hover:border-sky-400",
    tag: "推荐",
    tagColor: "bg-sky-400",
  },
  {
    title: "useRouter() Hook",
    desc: "在客户端组件中编程式导航：push、replace、back、forward、refresh。",
    href: "/navigation-demo/use-router",
    color: "border-cyan-200 bg-cyan-50/30 hover:border-cyan-400",
    tag: "客户端",
    tagColor: "bg-cyan-400",
  },
  {
    title: "usePathname() & useSearchParams()",
    desc: "读取当前路径和查询参数，实时响应 URL 变化。",
    href: "/navigation-demo/use-pathname",
    color: "border-teal-200 bg-teal-50/30 hover:border-teal-400",
    tag: "客户端",
    tagColor: "bg-teal-400",
  },
  {
    title: "redirect() 函数",
    desc: "在服务端组件、Server Action 或 Route Handler 中重定向到其他 URL。",
    href: "/navigation-demo/redirect-demo",
    color: "border-indigo-200 bg-indigo-50/30 hover:border-indigo-400",
    tag: "服务端",
    tagColor: "bg-indigo-400",
  },
];

export default function NavigationDemoPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-2 text-stone-700">
          Next.js 导航方式总览
        </h2>
        <p className="text-sm text-stone-500 mb-4">
          Next.js App Router 提供了多种导航方式，适用于不同的场景。
          标记为「客户端」的方法需要在{" "}
          <Link href="/client-server" className="text-violet-500 hover:underline">Client Component</Link>{" "}
          中使用（即需要{" "}
          <code className="bg-stone-200/60 px-1 rounded text-xs">&quot;use client&quot;</code>{" "}
          指令 →{" "}
          <Link href="/client-server/async-boundary" className="text-violet-500 hover:underline">边界传播规则</Link>）。
          点击卡片进入对应的交互式演示。
        </p>
      </div>

      {/* 导航方法卡片 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {NAVIGATION_METHODS.map((method) => (
          <Link
            key={method.href}
            href={method.href}
            className={`block p-4 rounded-xl border transition-all ${method.color}`}
          >
            <div className="flex items-center gap-2 mb-1.5">
              <span
                className={`${method.tagColor} text-white text-[10px] font-bold px-1.5 py-0.5 rounded`}
              >
                {method.tag}
              </span>
              <span className="font-medium text-stone-600 text-sm">
                {method.title}
              </span>
            </div>
            <p className="text-xs text-stone-400">{method.desc}</p>
          </Link>
        ))}
      </div>

      {/* Link 组件核心特性 */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          {"<Link>"} 组件核心特性
        </h3>
        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <span className="bg-sky-100 text-sky-600 text-xs font-bold px-1.5 py-0.5 rounded mt-0.5">
              预取
            </span>
            <p className="text-xs text-stone-500">
              当 Link 进入视口时，Next.js 会自动在后台预取目标路由的内容，使导航几乎是瞬时的。
            </p>
          </div>
          <div className="flex items-start gap-2">
            <span className="bg-sky-100 text-sky-600 text-xs font-bold px-1.5 py-0.5 rounded mt-0.5">
              客户端
            </span>
            <p className="text-xs text-stone-500">
              点击 Link 时执行客户端导航（不会完整刷新页面），保留 React 状态和共享布局。
            </p>
          </div>
          <div className="flex items-start gap-2">
            <span className="bg-sky-100 text-sky-600 text-xs font-bold px-1.5 py-0.5 rounded mt-0.5">
              缓存
            </span>
            <p className="text-xs text-stone-500">
              已访问的路由会被缓存在客户端的 Router Cache 中，前进/后退导航从缓存恢复，不会重新请求。
            </p>
          </div>
        </div>
      </div>

      {/* 选择指南 */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          何时使用哪种方式？
        </h3>
        <table className="w-full text-xs">
          <thead>
            <tr className="text-left text-stone-400 border-b border-stone-200/60">
              <th className="pb-2 font-medium">方式</th>
              <th className="pb-2 font-medium">类型</th>
              <th className="pb-2 font-medium">使用场景</th>
            </tr>
          </thead>
          <tbody className="text-stone-500">
            <tr className="border-b border-stone-100">
              <td className="py-2 font-mono text-sky-600">{"<Link>"}</td>
              <td className="py-2">组件</td>
              <td className="py-2">页面中的导航链接（首选）</td>
            </tr>
            <tr className="border-b border-stone-100">
              <td className="py-2 font-mono text-cyan-600">useRouter()</td>
              <td className="py-2">Hook</td>
              <td className="py-2">事件处理器中的编程式导航</td>
            </tr>
            <tr className="border-b border-stone-100">
              <td className="py-2 font-mono text-teal-600">usePathname()</td>
              <td className="py-2">Hook</td>
              <td className="py-2">读取当前路径（如高亮当前导航项）</td>
            </tr>
            <tr className="border-b border-stone-100">
              <td className="py-2 font-mono text-teal-600">useSearchParams()</td>
              <td className="py-2">Hook</td>
              <td className="py-2">读取/修改查询参数</td>
            </tr>
            <tr>
              <td className="py-2 font-mono text-indigo-600">redirect()</td>
              <td className="py-2">函数</td>
              <td className="py-2">服务端条件重定向（如未登录跳转）</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 文件结构 */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">文件结构</h3>
        <pre className="text-xs text-stone-500 leading-relaxed">
{`app/navigation-demo/
├── layout.tsx            ← 本布局（天蓝色边框 + 子页导航）
├── page.tsx              ← 导航概览（本页面）
├── link-demo/
│   └── page.tsx          ← <Link> 组件各种用法
├── use-router/
│   └── page.tsx          ← useRouter() 编程式导航
├── use-pathname/
│   └── page.tsx          ← usePathname + useSearchParams
└── redirect-demo/
    └── page.tsx          ← redirect() 服务端重定向`}
        </pre>
      </div>
    </div>
  );
}
