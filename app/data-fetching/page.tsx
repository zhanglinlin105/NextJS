import Link from "next/link";

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export default async function DataFetchingPage() {
  const startTime = Date.now();

  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5"
  );
  const posts: Post[] = await res.json();

  const duration = Date.now() - startTime;
  const fetchedAt = new Date().toLocaleString("zh-CN", {
    timeZone: "Asia/Shanghai",
  });

  return (
    <div className="border-2 border-emerald-200 rounded-lg p-4 bg-emerald-50/20">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-emerald-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          page.tsx
        </span>
        <span className="text-xs text-stone-400">
          /data-fetching/page.tsx — async Server Component
        </span>
      </div>

      <h2 className="text-lg font-semibold mb-3 text-stone-700">
        Server Component 数据获取
      </h2>

      {/* 核心概念说明 */}
      <div className="bg-indigo-50/60 border border-indigo-200/60 rounded-lg p-4 mb-4">
        <h3 className="text-sm font-semibold text-indigo-600 mb-2">
          核心概念
        </h3>
        <ul className="text-sm text-stone-500 space-y-1.5">
          <li>
            <Link href="/client-server" className="text-violet-500 hover:underline">
              <strong>Server Components</strong>
            </Link>{" "}
            <strong>可以是 async 函数</strong>，直接在组件中使用 await 获取数据（→{" "}
            <Link href="/client-server/async-boundary" className="text-violet-500 hover:underline">为什么只有 SC 能 async？</Link>）
          </li>
          <li>
            <strong>fetch() 在服务端执行</strong>
            ，API 密钥等敏感信息不会暴露到客户端
          </li>
          <li>
            <strong>Next.js 16 中 fetch 默认不缓存</strong>
            ，每次请求都会重新获取最新数据
          </li>
          <li>
            如需缓存，可使用{" "}
            <code className="bg-stone-100 px-1.5 py-0.5 rounded text-xs">
              {`cache: 'force-cache'`}
            </code>{" "}
            或{" "}
            <code className="bg-stone-100 px-1.5 py-0.5 rounded text-xs">
              use cache
            </code>{" "}
            指令
          </li>
        </ul>
      </div>

      {/* 请求信息 */}
      <div className="bg-white/50 border border-stone-200/60 rounded-lg p-3 mb-4">
        <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-stone-500">
          <span>
            请求耗时：
            <strong className="text-indigo-600">{duration}ms</strong>
          </span>
          <span>
            服务端渲染时间：
            <strong className="text-indigo-600">{fetchedAt}</strong>
          </span>
          <span>
            返回数据量：
            <strong className="text-indigo-600">{posts.length} 条</strong>
          </span>
        </div>
        <p className="text-xs text-stone-400 mt-1">
          刷新页面可以看到时间戳变化，说明每次请求都是重新获取的（未缓存）
        </p>
      </div>

      {/* 数据展示 */}
      <div className="space-y-2 mb-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white/60 border border-stone-200/40 rounded-lg p-3"
          >
            <div className="flex items-start gap-2">
              <span className="shrink-0 bg-indigo-100 text-indigo-600 text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                {post.id}
              </span>
              <div className="min-w-0">
                <h4 className="text-sm font-medium text-stone-600 mb-1 leading-snug">
                  {post.title}
                </h4>
                <p className="text-xs text-stone-400 line-clamp-2">
                  {post.body}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 代码示例 */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">
          核心代码
        </h3>
        <pre className="bg-stone-800 text-stone-300 rounded-xl p-4 text-xs overflow-x-auto leading-relaxed">
          {`// app/data-fetching/page.tsx
// Server Component 可以是 async 函数

export default async function Page() {
  // 直接在组件中 await fetch —— 这在服务端执行
  const res = await fetch(
    'https://jsonplaceholder.typicode.com/posts?_limit=5'
  );
  const posts = await res.json();

  // Next.js 16: fetch 默认不缓存（auto no cache）
  // 如需缓存:
  //   fetch(url, { cache: 'force-cache' })
  //   fetch(url, { next: { revalidate: 60 } }) // 60秒后重新验证

  return (
    <ul>
      {posts.map(post => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}`}
        </pre>
      </div>

      {/* 注意事项 */}
      <div className="bg-amber-50/60 border border-amber-200/60 rounded-lg p-3 mb-4">
        <h4 className="text-xs font-semibold text-amber-600 mb-1">
          Next.js 16 重要变化
        </h4>
        <p className="text-xs text-stone-500">
          在 Next.js 15+ 中，<code className="bg-stone-100 px-1 rounded">fetch()</code>{" "}
          默认行为是{" "}
          <strong>auto no cache</strong>
          ，即每次请求都从远程服务器获取数据。这与 Next.js 13/14
          的默认缓存行为不同。相同 URL 的 GET 请求在同一次渲染中仍然会被{" "}
          <strong>memoize</strong>（去重），但不会跨请求缓存。
        </p>
      </div>

      {/* 导航到其他 demo */}
      <div className="flex gap-2">
        <Link
          href="/data-fetching/parallel"
          className="inline-block px-4 py-2 bg-indigo-400 text-white text-sm rounded-lg hover:bg-indigo-500 transition-colors"
        >
          查看并行获取 &rarr;
        </Link>
        <Link
          href="/data-fetching/sequential"
          className="inline-block px-4 py-2 bg-white border border-indigo-300 text-indigo-600 text-sm rounded-lg hover:bg-indigo-50 transition-colors"
        >
          查看顺序获取 &rarr;
        </Link>
      </div>
    </div>
  );
}
