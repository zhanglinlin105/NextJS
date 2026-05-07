import Link from "next/link";

export default function LinkDemoPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-2 text-stone-700">
          {"<Link>"} 组件演示
        </h2>
        <p className="text-sm text-stone-500 mb-1">
          <code className="bg-sky-100/60 px-1.5 rounded text-xs text-sky-700">
            {"<Link>"}
          </code>{" "}
          是 Next.js 对 HTML{" "}
          <code className="bg-stone-200/60 px-1.5 rounded text-xs">
            {"<a>"}
          </code>{" "}
          标签的扩展，提供预取和客户端导航功能。它是 Next.js 中推荐的主要导航方式。
        </p>
      </div>

      {/* 基础用法 */}
      <section className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          1. 基础用法
        </h3>
        <p className="text-xs text-stone-400 mb-3">
          最简单的 Link 用法，只需传入 href 即可。支持字符串路径和对象形式。
        </p>
        <div className="flex flex-wrap gap-2 mb-3">
          <Link
            href="/navigation-demo"
            className="text-sm px-4 py-2 rounded-lg border border-sky-200 bg-sky-50/50 text-sky-600 hover:bg-sky-100/60 transition-all"
          >
            导航概览
          </Link>
          <Link
            href="/navigation-demo/use-router"
            className="text-sm px-4 py-2 rounded-lg border border-sky-200 bg-sky-50/50 text-sky-600 hover:bg-sky-100/60 transition-all"
          >
            useRouter 页面
          </Link>
          <Link
            href="/"
            className="text-sm px-4 py-2 rounded-lg border border-sky-200 bg-sky-50/50 text-sky-600 hover:bg-sky-100/60 transition-all"
          >
            返回首页
          </Link>
        </div>
        <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto">
{`import Link from "next/link";

// 字符串路径
<Link href="/navigation-demo">导航概览</Link>

// 也可以链接到动态路由
<Link href="/demo/posts/1">文章 #1</Link>`}
        </pre>
      </section>

      {/* replace 属性 */}
      <section className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          2. replace 属性
        </h3>
        <p className="text-xs text-stone-400 mb-3">
          默认情况下，Link 会将新条目推入浏览器历史栈。使用{" "}
          <code className="bg-sky-100/60 px-1 rounded text-sky-700">
            replace
          </code>{" "}
          属性会替换当前历史条目，而不是新增。点击后按浏览器的后退按钮不会回到当前页面。
        </p>
        <div className="flex flex-wrap gap-2 mb-3">
          <Link
            href="/navigation-demo"
            className="text-sm px-4 py-2 rounded-lg border border-sky-200 bg-sky-50/50 text-sky-600 hover:bg-sky-100/60 transition-all"
          >
            普通跳转（push）
          </Link>
          <Link
            href="/navigation-demo"
            replace
            className="text-sm px-4 py-2 rounded-lg border border-amber-200 bg-amber-50/50 text-amber-600 hover:bg-amber-100/60 transition-all"
          >
            替换跳转（replace）
          </Link>
        </div>
        <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto">
{`// 默认：push 到历史栈
<Link href="/target">普通跳转</Link>

// replace：替换当前历史记录
<Link href="/target" replace>替换跳转</Link>`}
        </pre>
        <p className="text-xs text-stone-400 mt-2">
          <strong className="text-stone-500">试一试：</strong>
          分别点击上方两个链接，然后按浏览器后退按钮，观察行为差异。
        </p>
      </section>

      {/* scroll 属性 */}
      <section className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          3. scroll 属性
        </h3>
        <p className="text-xs text-stone-400 mb-3">
          默认导航后会滚动到页面顶部。设置{" "}
          <code className="bg-sky-100/60 px-1 rounded text-sky-700">
            scroll={"{false}"}
          </code>{" "}
          可以保持当前滚动位置不变。
        </p>
        <div className="flex flex-wrap gap-2 mb-3">
          <Link
            href="/navigation-demo/use-router"
            className="text-sm px-4 py-2 rounded-lg border border-sky-200 bg-sky-50/50 text-sky-600 hover:bg-sky-100/60 transition-all"
          >
            跳转并滚动到顶部（默认）
          </Link>
          <Link
            href="/navigation-demo/use-router"
            scroll={false}
            className="text-sm px-4 py-2 rounded-lg border border-emerald-200 bg-emerald-50/50 text-emerald-600 hover:bg-emerald-100/60 transition-all"
          >
            跳转但保持滚动位置
          </Link>
        </div>
        <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto">
{`// 默认：导航后滚动到顶部
<Link href="/target">跳转并滚动到顶部</Link>

// 保持当前滚动位置
<Link href="/target" scroll={false}>
  保持滚动位置
</Link>`}
        </pre>
      </section>

      {/* prefetch 属性 */}
      <section className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          4. prefetch 控制
        </h3>
        <p className="text-xs text-stone-400 mb-3">
          Link 组件在进入视口时会自动预取目标页面。可以通过{" "}
          <code className="bg-sky-100/60 px-1 rounded text-sky-700">
            prefetch
          </code>{" "}
          属性控制预取行为。
        </p>
        <div className="flex flex-wrap gap-2 mb-3">
          <Link
            href="/navigation-demo/use-pathname"
            className="text-sm px-4 py-2 rounded-lg border border-sky-200 bg-sky-50/50 text-sky-600 hover:bg-sky-100/60 transition-all"
          >
            自动预取（默认）
          </Link>
          <Link
            href="/navigation-demo/use-pathname"
            prefetch={false}
            className="text-sm px-4 py-2 rounded-lg border border-rose-200 bg-rose-50/50 text-rose-600 hover:bg-rose-100/60 transition-all"
          >
            禁用预取
          </Link>
        </div>
        <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto">
{`// 默认：自动预取（进入视口时）
<Link href="/target">自动预取</Link>

// 禁用预取
<Link href="/target" prefetch={false}>
  禁用预取
</Link>

// 注意：prefetch 在开发模式下默认关闭，
// 仅在生产环境中生效。`}
        </pre>
        <div className="mt-3 bg-amber-50/50 border border-amber-200 rounded-lg p-3">
          <p className="text-xs text-amber-700">
            <strong>提示：</strong>预取行为仅在生产环境（next build + next
            start）中可见。在开发模式下，所有页面都不会被预取。打开浏览器 DevTools
            的 Network 面板可以观察预取请求。
          </p>
        </div>
      </section>

      {/* Active Link 概念 */}
      <section className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          5. 活跃链接高亮（Active Link）
        </h3>
        <p className="text-xs text-stone-400 mb-3">
          Next.js 没有内置的 active link 样式。需要结合{" "}
          <code className="bg-sky-100/60 px-1 rounded text-sky-700">
            usePathname()
          </code>{" "}
          Hook 判断当前路径来实现高亮效果。这需要使用客户端组件。
        </p>
        <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto">
{`"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

function NavLink({ href, children }) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={\`px-3 py-1 rounded \${
        isActive
          ? "bg-sky-500 text-white"      // 当前页面
          : "text-stone-500 hover:text-sky-600"  // 非当前页面
      }\`}
    >
      {children}
    </Link>
  );
}`}
        </pre>
        <p className="text-xs text-stone-400 mt-2">
          <strong className="text-stone-500">注意：</strong>
          由于使用了 usePathname() Hook，这个组件必须是客户端组件（&apos;use
          client&apos;）。
          详细演示请查看{" "}
          <Link
            href="/navigation-demo/use-pathname"
            className="text-sky-500 underline hover:text-sky-700"
          >
            usePathname 页面
          </Link>
          。
        </p>
      </section>

      {/* 与 <a> 标签的对比 */}
      <section className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          {"<Link>"} vs {"<a>"} 标签对比
        </h3>
        <table className="w-full text-xs">
          <thead>
            <tr className="text-left text-stone-400 border-b border-stone-200/60">
              <th className="pb-2 font-medium">特性</th>
              <th className="pb-2 font-medium">{"<Link>"}</th>
              <th className="pb-2 font-medium">{"<a>"}</th>
            </tr>
          </thead>
          <tbody className="text-stone-500">
            <tr className="border-b border-stone-100">
              <td className="py-2">客户端导航</td>
              <td className="py-2 text-emerald-500">支持</td>
              <td className="py-2 text-rose-400">不支持（整页刷新）</td>
            </tr>
            <tr className="border-b border-stone-100">
              <td className="py-2">预取</td>
              <td className="py-2 text-emerald-500">自动</td>
              <td className="py-2 text-rose-400">无</td>
            </tr>
            <tr className="border-b border-stone-100">
              <td className="py-2">保留布局状态</td>
              <td className="py-2 text-emerald-500">保留</td>
              <td className="py-2 text-rose-400">丢失</td>
            </tr>
            <tr>
              <td className="py-2">适用场景</td>
              <td className="py-2">应用内部导航</td>
              <td className="py-2">外部链接</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}
