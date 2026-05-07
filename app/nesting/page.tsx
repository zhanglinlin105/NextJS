import Link from "next/link";

export default function NestingPage() {
  return (
    <div className="border-2 border-emerald-200 rounded-lg p-4 bg-emerald-50/20">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-emerald-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          page.tsx
        </span>
        <span className="text-xs reading-caption">/nesting/page.tsx</span>
      </div>

      <h2 className="text-lg font-semibold mb-3 reading-title">路由嵌套演示</h2>
      <p className="text-sm reading-subtitle mb-4">
        Next.js App Router 中，子文件夹的 layout 会嵌套在父文件夹的 layout 内部。
        每一层 layout 都会包裹其下的所有内容，形成从外到内的层级结构。
      </p>

      <div className="demo-surface mb-4">
        <h3 className="text-sm font-semibold reading-strong mb-2">当前层级</h3>
        <pre className="text-xs reading-subtitle leading-relaxed">
{`/nesting/layout.tsx    ← 你看到的蓝色边框（第 1 层）
  └─ /nesting/page.tsx  ← 你看到的绿色边框（本页面）`}
        </pre>
      </div>

      <p className="text-sm reading-subtitle">
        点击上方「第 2 层」或「第 3 层」导航，观察 layout 是如何逐层嵌套的。
        注意：父级 layout（蓝色边框）始终保持，不会因导航而重新渲染。
      </p>

      <Link
        href="/nesting/child"
        className="inline-block mt-4 px-4 py-2 bg-teal-400 text-white text-sm rounded-lg hover:bg-teal-500 transition-colors"
      >
        进入第 2 层 →
      </Link>
    </div>
  );
}
