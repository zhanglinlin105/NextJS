import Link from "next/link";

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: { name: string };
}

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export default async function SequentialFetchPage() {
  const totalStart = Date.now();

  // ---- 第一步：获取用户信息 ----
  const step1Start = Date.now();
  const userRes = await fetch(
    "https://jsonplaceholder.typicode.com/users/1"
  );
  const user: User = await userRes.json();
  const step1Duration = Date.now() - step1Start;

  // ---- 第二步：根据用户 ID 获取该用户的文章 ----
  // 这个请求依赖第一步的结果（user.id），所以必须顺序执行
  const step2Start = Date.now();
  const postsRes = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${user.id}&_limit=4`
  );
  const posts: Post[] = await postsRes.json();
  const step2Duration = Date.now() - step2Start;

  const totalDuration = Date.now() - totalStart;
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
          /data-fetching/sequential/page.tsx
        </span>
      </div>

      <h2 className="text-lg font-semibold mb-3 text-stone-700">
        顺序数据获取（瀑布流 Waterfall）
      </h2>

      {/* 原理说明 */}
      <div className="bg-indigo-50/60 border border-indigo-200/60 rounded-lg p-4 mb-4">
        <h3 className="text-sm font-semibold text-indigo-600 mb-2">
          核心概念
        </h3>
        <ul className="text-sm text-stone-500 space-y-1.5">
          <li>
            <strong>顺序获取（Waterfall）</strong>
            ：当后续请求依赖前一个请求的结果时，必须按顺序执行
          </li>
          <li>
            本例中：先获取用户信息，再用用户 ID 获取该用户的文章
          </li>
          <li>
            总耗时 = 请求1 + 请求2 + ...（每一步都在等待上一步完成）
          </li>
          <li>
            如果数据间<strong>没有依赖关系</strong>，应改用{" "}
            <code className="bg-stone-100 px-1.5 py-0.5 rounded text-xs">
              Promise.all
            </code>{" "}
            并行获取以提升性能
          </li>
        </ul>
      </div>

      {/* 瀑布流时序图 */}
      <div className="bg-white/50 border border-stone-200/60 rounded-lg p-4 mb-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          请求时序（Waterfall）
        </h3>

        <div className="space-y-2">
          {/* 时间轴标尺 */}
          <div className="flex items-center gap-2 text-xs text-stone-400 mb-1">
            <span className="w-28 shrink-0">请求</span>
            <span>0ms</span>
            <span className="ml-auto">{totalDuration}ms</span>
          </div>

          {/* 请求1 */}
          <div className="flex items-center gap-2">
            <span className="w-28 shrink-0 text-xs text-stone-500 font-medium">
              1. 获取用户
            </span>
            <div className="flex-1 bg-stone-100 rounded-full h-6 relative">
              <div
                className="bg-indigo-400 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{
                  width: `${Math.max(
                    20,
                    (step1Duration / totalDuration) * 100
                  )}%`,
                }}
              >
                {step1Duration}ms
              </div>
            </div>
          </div>

          {/* 请求2 */}
          <div className="flex items-center gap-2">
            <span className="w-28 shrink-0 text-xs text-stone-500 font-medium">
              2. 获取文章
            </span>
            <div className="flex-1 bg-stone-100 rounded-full h-6 relative">
              <div
                className="bg-violet-400 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{
                  width: `${Math.max(
                    20,
                    (step2Duration / totalDuration) * 100
                  )}%`,
                  marginLeft: `${(step1Duration / totalDuration) * 100}%`,
                }}
              >
                {step2Duration}ms
              </div>
            </div>
          </div>

          {/* 总计 */}
          <div className="flex items-center gap-2 border-t border-stone-200/60 pt-2 mt-2">
            <span className="w-28 shrink-0 text-xs text-stone-600 font-semibold">
              总耗时
            </span>
            <div className="text-sm font-bold text-stone-600">
              {totalDuration}ms
              <span className="text-xs text-stone-400 font-normal ml-2">
                = {step1Duration}ms + {step2Duration}ms
              </span>
            </div>
          </div>
        </div>

        <p className="text-xs text-stone-400 mt-3">
          服务端渲染时间：{fetchedAt}
        </p>
      </div>

      {/* 获取到的数据 */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">
          第 1 步结果：用户信息
        </h3>
        <div className="bg-white/60 border border-stone-200/40 rounded-lg p-3 mb-3">
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
            <div>
              <span className="text-stone-400">姓名：</span>
              <span className="text-stone-600 font-medium">{user.name}</span>
            </div>
            <div>
              <span className="text-stone-400">用户名：</span>
              <span className="text-stone-600 font-medium">
                @{user.username}
              </span>
            </div>
            <div>
              <span className="text-stone-400">邮箱：</span>
              <span className="text-stone-600 font-medium">{user.email}</span>
            </div>
            <div>
              <span className="text-stone-400">公司：</span>
              <span className="text-stone-600 font-medium">
                {user.company.name}
              </span>
            </div>
          </div>
        </div>

        <h3 className="text-sm font-semibold text-stone-600 mb-2">
          第 2 步结果：用户 #{user.id} 的文章
          <span className="text-xs text-stone-400 font-normal ml-1">
            （依赖用户 ID）
          </span>
        </h3>
        <div className="space-y-2">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white/60 border border-stone-200/40 rounded-lg p-3"
            >
              <div className="flex items-start gap-2">
                <span className="shrink-0 bg-violet-100 text-violet-600 text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  {post.id}
                </span>
                <div className="min-w-0">
                  <h4 className="text-xs font-medium text-stone-600 mb-1 leading-snug">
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
      </div>

      {/* 代码示例 */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">
          核心代码
        </h3>
        <pre className="bg-stone-800 text-stone-300 rounded-xl p-4 text-xs overflow-x-auto leading-relaxed">
          {`// 顺序获取 —— 当请求之间存在数据依赖时
export default async function Page() {
  // 第 1 步：先获取用户
  const userRes = await fetch('/api/users/1');
  const user = await userRes.json();

  // 第 2 步：用 user.id 获取该用户的文章
  // 必须等第 1 步完成才能执行（数据依赖）
  const postsRes = await fetch(
    \`/api/posts?userId=\${user.id}\`
  );
  const posts = await postsRes.json();

  // 总耗时 = 请求1 + 请求2（瀑布流）
}

// 优化：用 Suspense 让用户先看到部分内容
// 参见 Next.js 文档中的 Streaming 章节`}
        </pre>
      </div>

      {/* 何时使用 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        <div className="bg-green-50/60 border border-green-200/60 rounded-lg p-3">
          <h4 className="text-xs font-semibold text-green-600 mb-1">
            何时必须用顺序获取
          </h4>
          <ul className="text-xs text-stone-500 space-y-1">
            <li>- 后续请求依赖前一个请求的结果</li>
            <li>- 需要根据条件决定是否发起下一个请求</li>
            <li>- 数据间存在先后关系（如认证后才能获取数据）</li>
          </ul>
        </div>
        <div className="bg-red-50/60 border border-red-200/60 rounded-lg p-3">
          <h4 className="text-xs font-semibold text-red-500 mb-1">
            何时应该避免顺序获取
          </h4>
          <ul className="text-xs text-stone-500 space-y-1">
            <li>- 请求之间没有数据依赖</li>
            <li>- 可以用已知参数同时发起多个请求</li>
            <li>- 不必要的 waterfall 是性能杀手</li>
          </ul>
        </div>
      </div>

      <div className="flex gap-2">
        <Link
          href="/data-fetching/parallel"
          className="inline-block px-4 py-2 bg-white border border-indigo-300 text-indigo-600 text-sm rounded-lg hover:bg-indigo-50 transition-colors"
        >
          &larr; 并行获取
        </Link>
        <Link
          href="/data-fetching"
          className="inline-block px-4 py-2 bg-indigo-400 text-white text-sm rounded-lg hover:bg-indigo-500 transition-colors"
        >
          &larr; 基础获取
        </Link>
      </div>
    </div>
  );
}
