import { notFound } from "next/navigation";

const POSTS: Record<string, { title: string; content: string; delay?: number }> = {
  "1": {
    title: "理解 Next.js Layout",
    content:
      "Layout 是最外层的 UI 包裹器。它在同级路由间共享，导航时不会重新渲染，状态得以保留。这使得它非常适合放置导航栏、侧边栏等持久化 UI 元素。",
  },
  "2": {
    title: "Template vs Layout",
    content:
      "Template 和 Layout 很相似，都会包裹子组件。关键区别在于：Template 在每次导航时都会创建新实例（重新挂载），而 Layout 会保持挂载不变。这意味着 Template 的 state 和 effect 会在每次导航时重置。",
    delay: 3000,
  },
  "999": {
    title: "动态路由的力量",
    content:
      "这是第 999 篇文章！通过 [id] 文件夹名，Next.js 可以匹配任意路径段。你可以在 URL 中使用任何 id 值，页面组件通过 params 获取它。",
  },
};

async function getPost(id: string) {
  const post = POSTS[id];

  if (id === "error") {
    throw new Error(`文章加载失败！这是一个模拟的运行时错误 (id="${id}")`);
  }

  if (id === "404" || !post) {
    notFound();
  }

  if (post.delay) {
    await new Promise((resolve) => setTimeout(resolve, post.delay));
  }

  return post;
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPost(id);

  return (
    <div className="border-2 border-emerald-200 rounded-lg p-4 bg-emerald-50/25">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-emerald-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          page.tsx
        </span>
        <span className="text-xs text-stone-400">
          /demo/posts/[id]/page.tsx — 动态路由页面，id=&quot;{id}&quot;
        </span>
      </div>

      <article>
        <h1 className="text-xl font-bold mb-3 text-stone-700">{post.title}</h1>
        <p className="text-stone-500 leading-relaxed mb-4">{post.content}</p>

        <div className="bg-white/40 rounded-lg p-3">
          <h3 className="text-sm font-semibold mb-2 text-stone-600">当前渲染层级（从外到内）：</h3>
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: "根 layout", color: "bg-blue-100/60 text-blue-600" },
              { label: "根 template", color: "bg-purple-100/60 text-purple-600" },
              { label: "[id] layout", color: "bg-sky-100/60 text-sky-600" },
              { label: "[id] template", color: "bg-violet-100/60 text-violet-600" },
              { label: "page", color: "bg-emerald-100/60 text-emerald-600" },
            ].map((item, i) => (
              <span key={item.label} className="flex items-center gap-1">
                {i > 0 && <span className="text-stone-300">→</span>}
                <span className={`text-xs px-2 py-0.5 rounded ${item.color}`}>
                  {item.label}
                </span>
              </span>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
