"use client";

import Link from "next/link";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { useCallback, Suspense } from "react";

/* ------------------------------------------------------------------ */
/* 活跃链接演示组件                                                      */
/* ------------------------------------------------------------------ */
const NAV_ITEMS = [
  { href: "/navigation-demo", label: "导航概览" },
  { href: "/navigation-demo/link-demo", label: "Link 组件" },
  { href: "/navigation-demo/use-router", label: "useRouter" },
  { href: "/navigation-demo/use-pathname", label: "usePathname" },
  { href: "/navigation-demo/redirect-demo", label: "redirect()" },
];

function ActiveLinkDemo() {
  const pathname = usePathname();

  return (
    <div className="flex flex-wrap gap-2">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
              isActive
                ? "border-sky-400 bg-sky-400 text-white font-bold"
                : "border-stone-200/60 bg-white/50 text-stone-500 hover:border-sky-300 hover:text-sky-600"
            }`}
          >
            {item.label}
            {isActive && " (当前)"}
          </Link>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* SearchParams 交互演示组件                                             */
/* ------------------------------------------------------------------ */
function SearchParamsDemo() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const currentParams = Object.fromEntries(searchParams.entries());

  const updateParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(key, value);
      router.push(`${pathname}?${params.toString()}`);
    },
    [searchParams, pathname, router]
  );

  const removeParam = useCallback(
    (key: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.delete(key);
      const qs = params.toString();
      router.push(qs ? `${pathname}?${qs}` : pathname);
    },
    [searchParams, pathname, router]
  );

  const clearAll = useCallback(() => {
    router.push(pathname);
  }, [pathname, router]);

  return (
    <div className="space-y-4">
      {/* 当前参数展示 */}
      <div className="bg-stone-800 rounded-lg p-3">
        <div className="text-xs text-stone-400 mb-1">当前 URL：</div>
        <div className="text-sm font-mono text-sky-300 break-all">
          {pathname}
          {searchParams.toString() && (
            <span className="text-amber-300">?{searchParams.toString()}</span>
          )}
        </div>
      </div>

      {/* 当前参数表 */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-stone-500 font-medium">
            当前查询参数：
          </span>
          {Object.keys(currentParams).length > 0 && (
            <button
              onClick={clearAll}
              className="text-xs text-rose-400 hover:text-rose-600 transition-colors cursor-pointer"
            >
              清除全部
            </button>
          )}
        </div>
        {Object.keys(currentParams).length === 0 ? (
          <p className="text-xs text-stone-400 italic">暂无查询参数</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {Object.entries(currentParams).map(([key, value]) => (
              <span
                key={key}
                className="inline-flex items-center gap-1.5 text-xs bg-sky-50/50 border border-sky-200 text-sky-600 px-2.5 py-1 rounded-full"
              >
                <span className="font-mono font-bold">{key}</span>
                <span className="text-stone-300">=</span>
                <span className="font-mono">{value}</span>
                <button
                  onClick={() => removeParam(key)}
                  className="ml-0.5 text-sky-300 hover:text-rose-500 transition-colors cursor-pointer"
                  title="删除此参数"
                >
                  x
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* 添加参数按钮组 */}
      <div>
        <span className="text-xs text-stone-500 font-medium block mb-2">
          点击添加/修改参数：
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          <button
            onClick={() => updateParam("page", "1")}
            className="text-xs px-3 py-2 rounded-lg border border-sky-200 bg-sky-50/30 text-sky-600 hover:bg-sky-100/50 transition-all cursor-pointer"
          >
            page=1
          </button>
          <button
            onClick={() =>
              updateParam(
                "page",
                String(Number(searchParams.get("page") || "0") + 1)
              )
            }
            className="text-xs px-3 py-2 rounded-lg border border-sky-200 bg-sky-50/30 text-sky-600 hover:bg-sky-100/50 transition-all cursor-pointer"
          >
            page +1
          </button>
          <button
            onClick={() => updateParam("sort", "desc")}
            className="text-xs px-3 py-2 rounded-lg border border-cyan-200 bg-cyan-50/30 text-cyan-600 hover:bg-cyan-100/50 transition-all cursor-pointer"
          >
            sort=desc
          </button>
          <button
            onClick={() => updateParam("sort", "asc")}
            className="text-xs px-3 py-2 rounded-lg border border-cyan-200 bg-cyan-50/30 text-cyan-600 hover:bg-cyan-100/50 transition-all cursor-pointer"
          >
            sort=asc
          </button>
          <button
            onClick={() => updateParam("category", "tech")}
            className="text-xs px-3 py-2 rounded-lg border border-teal-200 bg-teal-50/30 text-teal-600 hover:bg-teal-100/50 transition-all cursor-pointer"
          >
            category=tech
          </button>
          <button
            onClick={() => updateParam("q", "Next.js")}
            className="text-xs px-3 py-2 rounded-lg border border-emerald-200 bg-emerald-50/30 text-emerald-600 hover:bg-emerald-100/50 transition-all cursor-pointer"
          >
            q=Next.js
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 主页面                                                               */
/* ------------------------------------------------------------------ */
export default function UsePathnamePage() {
  const pathname = usePathname();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-2 text-stone-700">
          usePathname() & useSearchParams() 演示
        </h2>
        <p className="text-sm text-stone-500">
          这两个 Hook 允许在客户端组件中读取当前 URL 的路径和查询参数，并实时响应变化。
        </p>
      </div>

      {/* usePathname 演示 */}
      <section className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          1. usePathname() — 获取当前路径
        </h3>
        <p className="text-xs text-stone-400 mb-3">
          <code className="bg-teal-100/60 px-1 rounded text-teal-700">
            usePathname()
          </code>{" "}
          返回当前 URL 的路径部分（不包含查询参数和 hash）。常用于判断当前页面来高亮导航项。
        </p>
        <div className="bg-stone-800 rounded-lg p-3 mb-3">
          <span className="text-xs text-stone-400">当前 pathname：</span>
          <span className="text-sm font-mono text-emerald-300 ml-2">
            {pathname}
          </span>
        </div>
        <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto mb-3">
{`"use client";
import { usePathname } from "next/navigation";

export default function MyComponent() {
  const pathname = usePathname();
  // pathname = "/navigation-demo/use-pathname"
  return <p>当前路径: {pathname}</p>;
}`}
        </pre>
      </section>

      {/* Active Link 演示 */}
      <section className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          2. 活跃链接高亮（基于 usePathname）
        </h3>
        <p className="text-xs text-stone-400 mb-3">
          通过比较 pathname 和链接的 href，可以实现导航项的高亮效果。当前页面的链接会显示为实心蓝色。
        </p>
        <ActiveLinkDemo />
        <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto mt-3">
{`const pathname = usePathname();
const isActive = pathname === href;

<Link className={isActive ? "bg-sky-400 text-white" : "text-stone-500"}>
  {label} {isActive && "(当前)"}
</Link>`}
        </pre>
      </section>

      {/* useSearchParams 演示 */}
      <section className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          3. useSearchParams() — 读取和修改查询参数
        </h3>
        <p className="text-xs text-stone-400 mb-3">
          <code className="bg-teal-100/60 px-1 rounded text-teal-700">
            useSearchParams()
          </code>{" "}
          返回一个只读的{" "}
          <code className="bg-stone-200/60 px-1 rounded text-xs">
            URLSearchParams
          </code>{" "}
          对象。修改参数需要配合 useRouter 或 Link 来更新 URL。
        </p>
        <Suspense
          fallback={
            <div className="text-xs text-stone-400 p-4">加载中...</div>
          }
        >
          <SearchParamsDemo />
        </Suspense>
      </section>

      {/* 代码示例 */}
      <section className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          4. 修改 SearchParams 的完整示例
        </h3>
        <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`"use client";
import { useSearchParams, usePathname, useRouter } from "next/navigation";

export default function Filters() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  // 读取参数
  const currentPage = searchParams.get("page");  // "1" 或 null
  const sort = searchParams.get("sort");          // "desc" 或 null

  // 修改参数
  function updateParam(key: string, value: string) {
    // 1. 基于当前参数创建新的 URLSearchParams
    const params = new URLSearchParams(searchParams.toString());
    // 2. 设置新值
    params.set(key, value);
    // 3. 使用 router.push 更新 URL
    router.push(\`\${pathname}?\${params.toString()}\`);
  }

  // 删除参数
  function removeParam(key: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.delete(key);
    const qs = params.toString();
    router.push(qs ? \`\${pathname}?\${qs}\` : pathname);
  }

  return (/* ... */);
}`}
        </pre>
      </section>

      {/* 注意事项 */}
      <section className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          注意事项
        </h3>
        <ul className="text-xs text-stone-500 space-y-2">
          <li className="flex items-start gap-2">
            <span className="text-amber-400 mt-0.5">*</span>
            <span>
              <code className="bg-stone-200/60 px-1 rounded">
                useSearchParams()
              </code>{" "}
              返回的是只读对象，不能直接修改。需要创建新的 URLSearchParams 来构造新的 URL。
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400 mt-0.5">*</span>
            <span>
              在使用{" "}
              <code className="bg-stone-200/60 px-1 rounded">
                useSearchParams()
              </code>{" "}
              的组件外层需要添加{" "}
              <code className="bg-stone-200/60 px-1 rounded">
                {"<Suspense>"}
              </code>{" "}
              边界，否则在静态渲染时会报错。
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400 mt-0.5">*</span>
            <span>
              这两个 Hook 都只能在客户端组件（&apos;use client&apos;）中使用。
              在服务端组件中可以通过 page 的{" "}
              <code className="bg-stone-200/60 px-1 rounded">
                searchParams
              </code>{" "}
              prop 获取查询参数。
            </span>
          </li>
        </ul>
      </section>
    </div>
  );
}
