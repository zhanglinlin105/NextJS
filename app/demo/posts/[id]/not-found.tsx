import Link from "next/link";

export default function PostNotFound() {
  return (
    <div className="border-2 border-orange-200 rounded-lg p-6 bg-orange-50/30">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-orange-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          not-found.tsx
        </span>
        <span className="text-xs text-stone-400">
          /demo/posts/[id]/not-found.tsx — 嵌套 Not Found
        </span>
      </div>
      <div className="bg-orange-50/50 rounded-lg p-4 text-center">
        <div className="text-4xl mb-2">📄</div>
        <h3 className="text-orange-500 font-semibold mb-2">文章不存在</h3>
        <p className="text-stone-400 text-sm mb-3">
          页面组件调用了 <code className="bg-orange-100/60 px-1 rounded text-orange-500">notFound()</code>，
          触发了最近的 not-found.tsx 边界
        </p>
        <Link
          href="/demo"
          className="inline-block px-4 py-2 bg-orange-400 text-white text-sm rounded-lg hover:bg-orange-500 transition-colors"
        >
          返回 Demo 首页
        </Link>
      </div>
    </div>
  );
}
