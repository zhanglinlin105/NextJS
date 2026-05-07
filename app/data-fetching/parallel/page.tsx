import Link from "next/link";

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: { name: string };
}

async function getPosts(): Promise<Post[]> {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=3"
  );
  return res.json();
}

async function getUsers(): Promise<User[]> {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/users?_limit=3"
  );
  return res.json();
}

export default async function ParallelFetchPage() {
  // ---- 并行获取：两个请求同时发起 ----
  const parallelStart = Date.now();

  // 关键：先调用函数获取 Promise，不要立即 await
  const postsPromise = getPosts();
  const usersPromise = getUsers();

  // 用 Promise.all 同时等待
  const [posts, users] = await Promise.all([postsPromise, usersPromise]);

  const parallelDuration = Date.now() - parallelStart;

  // ---- 模拟顺序获取（用于对比，仅计时） ----
  const sequentialStart = Date.now();
  await getPosts();
  await getUsers();
  const sequentialDuration = Date.now() - sequentialStart;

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
          /data-fetching/parallel/page.tsx
        </span>
      </div>

      <h2 className="text-lg font-semibold mb-3 text-stone-700">
        并行数据获取（Promise.all）
      </h2>

      {/* 原理说明 */}
      <div className="bg-indigo-50/60 border border-indigo-200/60 rounded-lg p-4 mb-4">
        <h3 className="text-sm font-semibold text-indigo-600 mb-2">
          核心概念
        </h3>
        <ul className="text-sm text-stone-500 space-y-1.5">
          <li>
            <strong>并行获取</strong>：多个不相关的请求同时发起，总耗时 =
            最慢的那个请求
          </li>
          <li>
            <strong>顺序获取</strong>：一个接一个发起，总耗时 = 所有请求耗时之和
          </li>
          <li>
            关键技巧：先调用 fetch 获取 Promise 对象，最后再用{" "}
            <code className="bg-stone-100 px-1.5 py-0.5 rounded text-xs">
              Promise.all
            </code>{" "}
            统一 await
          </li>
        </ul>
      </div>

      {/* 耗时对比 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        <div className="bg-green-50/80 border border-green-200/60 rounded-lg p-3">
          <div className="text-xs text-green-600 font-semibold mb-1">
            并行获取（Promise.all）
          </div>
          <div className="text-2xl font-bold text-green-600">
            {parallelDuration}ms
          </div>
          <div className="text-xs text-stone-400 mt-1">
            两个请求同时发起，总耗时 = max(请求A, 请求B)
          </div>
        </div>
        <div className="bg-red-50/80 border border-red-200/60 rounded-lg p-3">
          <div className="text-xs text-red-500 font-semibold mb-1">
            顺序获取（逐个 await）
          </div>
          <div className="text-2xl font-bold text-red-500">
            {sequentialDuration}ms
          </div>
          <div className="text-xs text-stone-400 mt-1">
            依次等待，总耗时 = 请求A + 请求B
          </div>
        </div>
      </div>

      <div className="bg-white/50 border border-stone-200/60 rounded-lg p-3 mb-4">
        <div className="text-xs text-stone-500">
          服务端渲染时间：
          <strong className="text-indigo-600">{fetchedAt}</strong>
          <span className="text-stone-400 ml-2">
            （并行获取节省了约{" "}
            <strong className="text-green-600">
              {Math.max(0, sequentialDuration - parallelDuration)}ms
            </strong>
            ）
          </span>
        </div>
      </div>

      {/* 获取到的数据 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        {/* Posts */}
        <div>
          <h3 className="text-sm font-semibold text-stone-600 mb-2">
            Posts（文章列表）
          </h3>
          <div className="space-y-2">
            {posts.map((post) => (
              <div
                key={post.id}
                className="bg-white/60 border border-stone-200/40 rounded-lg p-3"
              >
                <span className="inline-block bg-indigo-100 text-indigo-600 text-xs font-bold px-1.5 py-0.5 rounded mb-1">
                  #{post.id}
                </span>
                <h4 className="text-xs font-medium text-stone-600 leading-snug">
                  {post.title}
                </h4>
              </div>
            ))}
          </div>
        </div>

        {/* Users */}
        <div>
          <h3 className="text-sm font-semibold text-stone-600 mb-2">
            Users（用户列表）
          </h3>
          <div className="space-y-2">
            {users.map((user) => (
              <div
                key={user.id}
                className="bg-white/60 border border-stone-200/40 rounded-lg p-3"
              >
                <span className="inline-block bg-violet-100 text-violet-600 text-xs font-bold px-1.5 py-0.5 rounded mb-1">
                  #{user.id}
                </span>
                <h4 className="text-xs font-medium text-stone-600">
                  {user.name}
                </h4>
                <p className="text-xs text-stone-400">
                  @{user.username} &middot; {user.email}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 代码示例 */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">
          核心代码
        </h3>
        <pre className="bg-stone-800 text-stone-300 rounded-xl p-4 text-xs overflow-x-auto leading-relaxed">
          {`// 并行获取 —— 推荐！当请求之间互不依赖时使用
export default async function Page() {
  // 1. 先调用函数，获取 Promise（此时请求已发出）
  const postsPromise = getPosts();   // 不加 await
  const usersPromise = getUsers();   // 不加 await

  // 2. 用 Promise.all 同时等待所有结果
  const [posts, users] = await Promise.all([
    postsPromise,
    usersPromise,
  ]);

  // 总耗时 = max(请求A, 请求B)，而非 A + B
}

// 错误写法 —— 顺序获取，造成不必要的等待
export default async function Page() {
  const posts = await getPosts();   // 等待完成...
  const users = await getUsers();   // 才开始这个请求
  // 总耗时 = 请求A + 请求B
}`}
        </pre>
      </div>

      {/* 提示 */}
      <div className="bg-amber-50/60 border border-amber-200/60 rounded-lg p-3 mb-4">
        <h4 className="text-xs font-semibold text-amber-600 mb-1">
          使用建议
        </h4>
        <p className="text-xs text-stone-500">
          当多个请求之间<strong>没有数据依赖关系</strong>时，始终使用{" "}
          <code className="bg-stone-100 px-1 rounded">Promise.all</code>{" "}
          并行获取。如果某个请求失败会导致整体失败，可以改用{" "}
          <code className="bg-stone-100 px-1 rounded">Promise.allSettled</code>{" "}
          来分别处理每个请求的结果。
        </p>
      </div>

      <div className="flex gap-2">
        <Link
          href="/data-fetching"
          className="inline-block px-4 py-2 bg-white border border-indigo-300 text-indigo-600 text-sm rounded-lg hover:bg-indigo-50 transition-colors"
        >
          &larr; 基础获取
        </Link>
        <Link
          href="/data-fetching/sequential"
          className="inline-block px-4 py-2 bg-indigo-400 text-white text-sm rounded-lg hover:bg-indigo-500 transition-colors"
        >
          查看顺序获取 &rarr;
        </Link>
      </div>
    </div>
  );
}
