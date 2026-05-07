import Link from "next/link";

export default async function ParamsSearchParamsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const demoQuery = sp.q ?? "(未设置)";
  const demoPage = sp.page ?? "(未设置)";

  return (
    <div className="py-8 px-6">
      <h1 className="text-3xl font-bold mb-2 text-stone-700">
        params 与 searchParams
      </h1>
      <p className="text-stone-400 mb-8">
        Next.js 16 的重大变化：params 和 searchParams 都变成了 Promise，必须 await 后使用
      </p>

      {/* ============================================================ */}
      {/* 核心变化 */}
      {/* ============================================================ */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4 text-stone-600">
          Next.js 16 重大破坏性变更
        </h2>
        <div className="bg-red-50/60 border border-red-200 rounded-xl p-5 mb-4">
          <p className="text-sm text-red-600 font-bold mb-2">
            Breaking Change: params & searchParams 从同步对象变为 Promise
          </p>
          <p className="text-sm text-stone-500 leading-relaxed">
            在 Next.js 15+ (包括 16) 中，<code className="bg-red-100 px-1.5 rounded text-xs">params</code> 和{" "}
            <code className="bg-red-100 px-1.5 rounded text-xs">searchParams</code>{" "}
            不再是直接可用的对象，而是被包裹在 <strong>Promise</strong> 中。
            你必须先 <code className="bg-red-100 px-1.5 rounded text-xs">await</code> 才能访问其中的值。
          </p>
        </div>

        {/* 新旧对比 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-red-400 text-white text-xs font-bold px-2 py-0.5 rounded">
                旧版 (Next.js 14 及之前)
              </span>
            </div>
            <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`// ❌ Next.js 14 的写法 — 现已不可用

// page.tsx
export default function Page({
  params,
  searchParams,
}: {
  params: { id: string };       // 直接是对象
  searchParams: { q?: string }; // 直接是对象
}) {
  // 直接访问，不需要 await
  const id = params.id;
  const query = searchParams.q;

  return <p>ID: {id}, 搜索: {query}</p>;
}`}
            </pre>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded">
                新版 (Next.js 15/16)
              </span>
            </div>
            <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`// ✅ Next.js 16 的正确写法

// page.tsx
export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;        // Promise!
  searchParams: Promise<{ q?: string }>;  // Promise!
}) {
  // 必须 await 解包
  const { id } = await params;
  const { q } = await searchParams;

  return <p>ID: {id}, 搜索: {q}</p>;
}`}
            </pre>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* params 详解 */}
      {/* ============================================================ */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4 text-stone-600">
          <span className="inline-block w-3 h-3 bg-blue-500 rounded-sm mr-2" />
          params — 动态路由参数
        </h2>
        <p className="text-sm text-stone-500 mb-4">
          <code className="bg-blue-100 px-1.5 rounded text-xs">params</code> 包含从 URL 中提取的动态路由段参数。
          它出现在 <strong>page.tsx</strong>、<strong>layout.tsx</strong>、<strong>generateMetadata</strong>、
          <strong>route.ts</strong> 等所有接收动态参数的位置。
        </p>

        {/* 各种路由模式对照表 */}
        <div className="overflow-x-auto rounded-xl border border-stone-200/60 mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-stone-100/60">
                <th className="text-left p-3 font-semibold text-stone-600 border-b border-stone-200/60">
                  路由文件路径
                </th>
                <th className="text-left p-3 font-semibold text-stone-600 border-b border-stone-200/60">
                  示例 URL
                </th>
                <th className="text-left p-3 font-semibold text-stone-600 border-b border-stone-200/60">
                  await params 的值
                </th>
              </tr>
            </thead>
            <tbody className="bg-white/40">
              <tr className="border-b border-stone-100">
                <td className="p-3 font-mono text-xs text-blue-600">app/blog/[slug]/page.tsx</td>
                <td className="p-3 font-mono text-xs text-stone-500">/blog/hello</td>
                <td className="p-3 font-mono text-xs text-emerald-600">{`{ slug: "hello" }`}</td>
              </tr>
              <tr className="border-b border-stone-100">
                <td className="p-3 font-mono text-xs text-blue-600">app/shop/[...slug]/page.tsx</td>
                <td className="p-3 font-mono text-xs text-stone-500">/shop/a/b/c</td>
                <td className="p-3 font-mono text-xs text-emerald-600">{`{ slug: ["a","b","c"] }`}</td>
              </tr>
              <tr className="border-b border-stone-100">
                <td className="p-3 font-mono text-xs text-blue-600">app/shop/[[...slug]]/page.tsx</td>
                <td className="p-3 font-mono text-xs text-stone-500">/shop</td>
                <td className="p-3 font-mono text-xs text-emerald-600">{`{ slug: undefined }`}</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-xs text-blue-600">app/[category]/[id]/page.tsx</td>
                <td className="p-3 font-mono text-xs text-stone-500">/tech/42</td>
                <td className="p-3 font-mono text-xs text-emerald-600">{`{ category: "tech", id: "42" }`}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* params 在不同文件中的用法 */}
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          params 在各类文件中的写法
        </h3>
        <div className="space-y-3">
          {/* page.tsx */}
          <div className="border-l-4 border-emerald-400 bg-emerald-50/30 rounded-r-lg p-4">
            <p className="text-sm text-stone-600 font-semibold mb-2">page.tsx</p>
            <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto">
{`export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  return <p>文章 ID: {id}</p>;
}`}
            </pre>
          </div>

          {/* layout.tsx */}
          <div className="border-l-4 border-blue-400 bg-blue-50/30 rounded-r-lg p-4">
            <p className="text-sm text-stone-600 font-semibold mb-2">layout.tsx</p>
            <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto">
{`export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params;
  return (
    <div>
      <h1>分类: {slug}</h1>
      {children}
    </div>
  );
}`}
            </pre>
          </div>

          {/* generateMetadata */}
          <div className="border-l-4 border-purple-400 bg-purple-50/30 rounded-r-lg p-4">
            <p className="text-sm text-stone-600 font-semibold mb-2">generateMetadata</p>
            <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto">
{`import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params;
  const post = await getPost(id);
  return { title: post.title };
}`}
            </pre>
          </div>

          {/* route.ts */}
          <div className="border-l-4 border-teal-400 bg-teal-50/30 rounded-r-lg p-4">
            <p className="text-sm text-stone-600 font-semibold mb-2">route.ts (API 路由)</p>
            <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto">
{`export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  return Response.json({ id });
}`}
            </pre>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* searchParams 详解 */}
      {/* ============================================================ */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4 text-stone-600">
          <span className="inline-block w-3 h-3 bg-amber-500 rounded-sm mr-2" />
          searchParams — URL 查询参数
        </h2>
        <p className="text-sm text-stone-500 mb-4">
          <code className="bg-amber-100 px-1.5 rounded text-xs">searchParams</code> 包含 URL 中{" "}
          <code className="bg-stone-200/60 px-1 rounded text-xs">?</code> 后面的查询参数。
          它<strong>只出现在 page.tsx</strong> 中（layout.tsx 不接收 searchParams）。
        </p>

        {/* 实时演示 */}
        <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-5 mb-4">
          <h3 className="text-sm font-semibold text-amber-700 mb-3">
            实时演示：当前页面的 searchParams
          </h3>
          <div className="bg-stone-800 rounded-lg p-3 mb-3">
            <div className="text-xs text-stone-400 mb-1">当前 await searchParams 的值：</div>
            <pre className="text-sm font-mono text-amber-300">
{JSON.stringify(sp, null, 2)}
            </pre>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/client-server/params-searchparams?q=hello&page=1"
              className="text-xs px-3 py-1.5 rounded-full border border-amber-300 bg-amber-50 text-amber-700 hover:bg-amber-100 transition-colors"
            >
              ?q=hello&page=1
            </Link>
            <Link
              href="/client-server/params-searchparams?q=nextjs&page=2&sort=desc"
              className="text-xs px-3 py-1.5 rounded-full border border-amber-300 bg-amber-50 text-amber-700 hover:bg-amber-100 transition-colors"
            >
              ?q=nextjs&page=2&sort=desc
            </Link>
            <Link
              href="/client-server/params-searchparams"
              className="text-xs px-3 py-1.5 rounded-full border border-stone-300 bg-stone-50 text-stone-600 hover:bg-stone-100 transition-colors"
            >
              清除参数
            </Link>
          </div>
          <p className="text-xs text-stone-400 mt-2">
            点击上面的链接，观察 searchParams 的值如何变化（页面会重新渲染）
          </p>
        </div>

        {/* 代码 */}
        <pre className="bg-stone-800 text-stone-300 rounded-xl p-4 text-xs overflow-x-auto leading-relaxed mb-4">
{`// 本页面的代码 — Server Component 中使用 searchParams

export default async function Page({
  searchParams,   // ← 只有 page.tsx 能接收
}: {
  searchParams: Promise<{                      // Promise！
    [key: string]: string | string[] | undefined
  }>
}) {
  const sp = await searchParams;    // 必须 await
  const query = sp.q ?? "(未设置)";
  const page = sp.page ?? "(未设置)";

  return <p>搜索: {query}, 页码: {page}</p>;
}

// 当前读取到的值:
// q = "${demoQuery}"
// page = "${demoPage}"`}
        </pre>
      </section>

      {/* ============================================================ */}
      {/* Server vs Client 中的不同用法 */}
      {/* ============================================================ */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4 text-stone-600">
          Server 组件 vs Client 组件中的不同用法
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border-2 border-green-200 rounded-xl p-4 bg-green-50/20">
            <p className="text-sm font-semibold text-green-700 mb-3">
              Server Component 中
            </p>
            <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`// ✅ 直接 await
export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { id } = await params;
  const { q } = await searchParams;

  return <p>{id} - {q}</p>;
}`}
            </pre>
          </div>
          <div className="border-2 border-orange-200 rounded-xl p-4 bg-orange-50/20">
            <p className="text-sm font-semibold text-orange-600 mb-3">
              Client Component 中
            </p>
            <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`// ✅ Client 组件不能直接接收 params
// 需要由 Server 组件传递解包后的值

// page.tsx (Server Component)
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ClientComponent id={id} />;
}

// ClientComponent.tsx
"use client";
// 或者用 useParams() / useSearchParams()
import { useParams, useSearchParams }
  from "next/navigation";

export function ClientComponent() {
  const params = useParams();  // 同步！
  const searchParams = useSearchParams();
  // ...
}`}
            </pre>
          </div>
        </div>

        <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-4 mt-4">
          <h3 className="text-sm font-semibold text-blue-700 mb-2">关键区别</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-blue-200/60">
                  <th className="text-left p-2 text-blue-600">方式</th>
                  <th className="text-left p-2 text-blue-600">在哪里用</th>
                  <th className="text-left p-2 text-blue-600">是否 Promise</th>
                  <th className="text-left p-2 text-blue-600">说明</th>
                </tr>
              </thead>
              <tbody className="text-stone-600">
                <tr className="border-b border-blue-100/60">
                  <td className="p-2 font-mono">props.params</td>
                  <td className="p-2">Server Component</td>
                  <td className="p-2 text-red-500 font-semibold">Promise</td>
                  <td className="p-2">需要 await</td>
                </tr>
                <tr className="border-b border-blue-100/60">
                  <td className="p-2 font-mono">props.searchParams</td>
                  <td className="p-2">Server Component (page.tsx only)</td>
                  <td className="p-2 text-red-500 font-semibold">Promise</td>
                  <td className="p-2">需要 await</td>
                </tr>
                <tr className="border-b border-blue-100/60">
                  <td className="p-2 font-mono">useParams()</td>
                  <td className="p-2">Client Component</td>
                  <td className="p-2 text-green-500 font-semibold">同步对象</td>
                  <td className="p-2">直接使用</td>
                </tr>
                <tr>
                  <td className="p-2 font-mono">useSearchParams()</td>
                  <td className="p-2">Client Component</td>
                  <td className="p-2 text-green-500 font-semibold">同步对象</td>
                  <td className="p-2">返回 URLSearchParams</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 为什么改成 Promise？ */}
      {/* ============================================================ */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4 text-stone-600">
          为什么改成 Promise？
        </h2>
        <div className="space-y-3">
          <div className="border-l-4 border-indigo-400 bg-indigo-50/30 rounded-r-lg p-4">
            <p className="text-sm text-stone-600 font-semibold mb-1">1. 支持流式渲染 (Streaming)</p>
            <p className="text-xs text-stone-500">
              将 params/searchParams 包装为 Promise 允许 Next.js 在参数解析完成之前就开始渲染页面的静态部分。
              框架可以先发送不依赖参数的 HTML，然后在参数就绪时流式发送动态内容。
            </p>
          </div>
          <div className="border-l-4 border-indigo-400 bg-indigo-50/30 rounded-r-lg p-4">
            <p className="text-sm text-stone-600 font-semibold mb-1">2. 更好的预渲染优化</p>
            <p className="text-xs text-stone-500">
              Promise 让 Next.js 能够更精确地追踪哪些组件依赖动态参数。
              不访问 params 的组件部分可以被静态预渲染，实现更细粒度的渲染策略（部分预渲染 PPR）。
            </p>
          </div>
          <div className="border-l-4 border-indigo-400 bg-indigo-50/30 rounded-r-lg p-4">
            <p className="text-sm text-stone-600 font-semibold mb-1">3. 统一异步模型</p>
            <p className="text-xs text-stone-500">
              与 cookies()、headers() 等其他运行时 API 保持一致，它们也都变成了异步函数。
              统一的异步模型让整个框架的心智模型更加简洁。
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 常见陷阱 */}
      {/* ============================================================ */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4 text-stone-600">常见陷阱</h2>
        <div className="space-y-4">
          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <p className="text-sm text-red-600 font-semibold mb-2">陷阱 1：忘记 await</p>
            <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto">
{`// ❌ 常见错误 — 忘记 await
export default async function Page({ params }) {
  // params 是 Promise，不是 { id: string }
  return <p>ID: {params.id}</p>;
  //                    ↑ undefined! 因为 Promise 没有 .id 属性
}

// ✅ 正确写法
export default async function Page({ params }) {
  const { id } = await params;
  return <p>ID: {id}</p>;
}`}
            </pre>
          </div>

          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <p className="text-sm text-red-600 font-semibold mb-2">陷阱 2：在 layout 中读取 searchParams</p>
            <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto">
{`// ❌ layout.tsx 不接收 searchParams
export default async function Layout({
  searchParams,   // 这里拿不到！
}: {
  searchParams: Promise<{ q?: string }>;
}) { ... }

// ✅ searchParams 只在 page.tsx 中可用
// 如果 layout 需要查询参数，让 page 传给 Client 组件，
// 或在 Client 组件中使用 useSearchParams()`}
            </pre>
          </div>

          <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
            <p className="text-sm text-red-600 font-semibold mb-2">陷阱 3：非 async 组件中使用 await</p>
            <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto">
{`// ❌ 组件不是 async，无法使用 await
export default function Page({ params }) {
  const { id } = await params;  // SyntaxError!
}

// ✅ 记得加 async 关键字
export default async function Page({ params }) {
  const { id } = await params;
}`}
            </pre>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 完整对照速查 */}
      {/* ============================================================ */}
      <section>
        <h2 className="text-xl font-semibold mb-4 text-stone-600">速查表</h2>
        <pre className="bg-stone-800 text-stone-300 rounded-xl p-4 text-xs overflow-x-auto leading-relaxed">
{`┌──────────────────────────────────────────────────────────────┐
│  获取 params / searchParams 的方式速查                         │
├──────────────────────┬───────────────────────────────────────┤
│  Server Component    │  props.params → Promise → await       │
│  (page / layout)     │  props.searchParams → Promise → await │
│                      │  (searchParams 仅 page.tsx 可用)       │
├──────────────────────┼───────────────────────────────────────┤
│  Client Component    │  useParams() → 同步对象                │
│                      │  useSearchParams() → URLSearchParams  │
│                      │  (需要 "use client" + Suspense 边界)   │
├──────────────────────┼───────────────────────────────────────┤
│  generateMetadata    │  同 Server Component (await params)   │
├──────────────────────┼───────────────────────────────────────┤
│  route.ts            │  第二个参数 { params } → Promise      │
│  (API 路由)          │  searchParams 从 request.nextUrl 获取 │
└──────────────────────┴───────────────────────────────────────┘`}
        </pre>
      </section>
    </div>
  );
}
