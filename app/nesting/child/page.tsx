import Link from "next/link";

export default function ChildPage() {
  return (
    <div className="border-2 border-emerald-200 rounded-lg p-4 bg-emerald-50/20">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-emerald-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          page.tsx
        </span>
        <span className="text-xs text-stone-400">/nesting/child/page.tsx</span>
      </div>

      <h2 className="text-lg font-semibold mb-3 text-stone-700">第 2 层页面</h2>
      <p className="text-sm text-stone-500 mb-4">
        现在你可以看到两层嵌套：外层蓝色（第 1 层 layout）包裹着青色（第 2 层 layout），
        再包裹着本页面（绿色）。
      </p>

      <div className="bg-white/40 rounded-lg p-4 mb-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">当前层级</h3>
        <pre className="text-xs text-stone-500 leading-relaxed">
{`/nesting/layout.tsx          ← 蓝色边框（第 1 层，保持不变）
  └─ /nesting/child/layout.tsx    ← 青色边框（第 2 层）
       └─ /nesting/child/page.tsx  ← 绿色边框（本页面）`}
        </pre>
      </div>

      <div className="flex gap-2">
        <Link
          href="/nesting"
          className="px-4 py-2 bg-stone-100 text-stone-600 text-sm rounded-lg hover:bg-stone-200 transition-colors"
        >
          ← 回到第 1 层
        </Link>
        <Link
          href="/nesting/child/grandchild"
          className="px-4 py-2 bg-violet-400 text-white text-sm rounded-lg hover:bg-violet-500 transition-colors"
        >
          进入第 3 层 →
        </Link>
      </div>
    </div>
  );
}
