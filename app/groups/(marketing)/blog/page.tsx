import Link from "next/link";

export default function BlogPage() {
  return (
    <div className="border-2 border-emerald-200 rounded-lg p-4 bg-emerald-50/20">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-emerald-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          page.tsx
        </span>
        <span className="text-xs text-stone-400">
          /groups/(marketing)/blog/page.tsx → URL: /groups/blog
        </span>
      </div>

      <h2 className="text-lg font-semibold mb-3 text-stone-700">博客</h2>
      <p className="text-sm text-stone-500 mb-4">
        同样属于 <code className="bg-cyan-100/60 px-1 rounded text-xs text-cyan-500">(marketing)</code> 分组，
        共享青色布局。在购物页和营销页之间切换时，观察布局的变化。
      </p>

      <div className="space-y-3 mb-4">
        {[
          { title: "Next.js App Router 入门", date: "2024-01-15" },
          { title: "理解 React Server Components", date: "2024-01-10" },
          { title: "路由分组的最佳实践", date: "2024-01-05" },
        ].map((post) => (
          <div
            key={post.title}
            className="bg-white/40 rounded-lg p-3 border border-stone-100"
          >
            <div className="text-sm font-medium text-stone-600">{post.title}</div>
            <div className="text-xs text-stone-400">{post.date}</div>
          </div>
        ))}
      </div>

      <Link
        href="/groups/about"
        className="inline-block px-4 py-2 bg-stone-100 text-stone-600 text-sm rounded-lg hover:bg-stone-200 transition-colors"
      >
        ← 关于我们
      </Link>
    </div>
  );
}
