import Link from "next/link";

export default function GrandchildPage() {
  return (
    <div className="border-2 border-emerald-200 rounded-lg p-4 bg-emerald-50/20">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-emerald-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          page.tsx
        </span>
        <span className="text-xs text-stone-400">
          /nesting/child/grandchild/page.tsx
        </span>
      </div>

      <h2 className="text-lg font-semibold mb-3 text-stone-700">第 3 层页面</h2>
      <p className="text-sm text-stone-500 mb-4">
        三层嵌套全部可见！蓝色 → 青色 → 紫色 → 绿色，
        每一层 layout 都保持渲染，page 是最内层的实际内容。
      </p>

      <div className="bg-white/40 rounded-lg p-4 mb-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">当前层级</h3>
        <pre className="text-xs text-stone-500 leading-relaxed">
{`/nesting/layout.tsx                        ← 蓝色边框（第 1 层）
  └─ /nesting/child/layout.tsx                  ← 青色边框（第 2 层）
       └─ /nesting/child/grandchild/layout.tsx       ← 紫色边框（第 3 层）
            └─ /nesting/child/grandchild/page.tsx     ← 绿色边框（本页面）`}
        </pre>
      </div>

      <div className="bg-white/40 rounded-lg p-4 mb-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">要点总结</h3>
        <ul className="text-sm text-stone-500 space-y-1.5">
          <li>• 每个文件夹可以有自己的 <code className="bg-stone-200/60 px-1 rounded text-xs">layout.tsx</code>，子 layout 嵌套在父 layout 内</li>
          <li>• 父级 layout 在子路由导航时<strong className="text-stone-600">不会重新渲染</strong></li>
          <li>• URL 路径对应文件夹结构：<code className="bg-stone-200/60 px-1 rounded text-xs">/nesting/child/grandchild</code></li>
          <li>• 这种嵌套让你可以在不同层级共享 UI（如侧边栏、面包屑等）</li>
        </ul>
      </div>

      <Link
        href="/nesting/child"
        className="px-4 py-2 bg-stone-100 text-stone-600 text-sm rounded-lg hover:bg-stone-200 transition-colors"
      >
        ← 回到第 2 层
      </Link>
    </div>
  );
}
