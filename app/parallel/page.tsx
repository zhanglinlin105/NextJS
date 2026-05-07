export default function ParallelPage() {
  return (
    <div className="border-2 border-stone-200 rounded-xl p-5 bg-white/30">
      <div className="flex items-center gap-2 mb-3">
        <span className="bg-stone-400 text-white text-xs font-bold px-2 py-0.5 rounded">
          @children
        </span>
        <span className="text-xs text-stone-400">
          page.tsx - 隐式 @children 插槽
        </span>
      </div>

      <h2 className="text-lg font-semibold mb-3 text-stone-700">
        并行路由 (Parallel Routes)
      </h2>

      <p className="text-sm text-stone-500 mb-4">
        并行路由允许你在同一个{" "}
        <a href="/demo" className="text-blue-500 hover:underline">layout</a>{" "}
        中<strong className="text-stone-600">同时渲染多个页面</strong>。
        每个插槽使用{" "}
        <code className="bg-stone-200/60 px-1.5 rounded text-xs">@folder</code>{" "}
        约定定义，并作为 props 传递给父级 layout（→{" "}
        <a href="/nesting" className="text-teal-500 hover:underline">嵌套布局</a>）。
      </p>

      <div className="bg-white/40 rounded-lg p-4 mb-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">文件结构</h3>
        <pre className="text-xs text-stone-500 leading-relaxed">
{`app/parallel/
├── layout.tsx              ← 接收 children, @metrics, @activity 作为 props
├── page.tsx                ← 隐式 @children 插槽（本页面）
├── default.tsx             ← children 的默认回退
│
├── @metrics/               ← 指标插槽（不影响 URL）
│   ├── page.tsx            ← 指标概览内容
│   ├── default.tsx         ← 默认回退
│   └── details/
│       └── page.tsx        ← 指标详情子页面
│
└── @activity/              ← 活动插槽（不影响 URL）
    ├── page.tsx            ← 活动列表内容
    ├── default.tsx         ← 默认回退
    └── details/
        └── page.tsx        ← 活动详情子页面`}
        </pre>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        <div className="bg-purple-50/30 border border-purple-200 rounded-lg p-3">
          <h3 className="text-sm font-semibold text-purple-500 mb-1.5">
            @folder 约定
          </h3>
          <p className="text-xs text-stone-500">
            以 @ 开头的文件夹定义一个"插槽"。插槽<strong className="text-stone-600">不会影响 URL 结构</strong>，
            例如 /@metrics/page.tsx 的 URL 仍然是 /parallel
          </p>
        </div>
        <div className="bg-amber-50/30 border border-amber-200 rounded-lg p-3">
          <h3 className="text-sm font-semibold text-amber-500 mb-1.5">
            default.tsx 回退
          </h3>
          <p className="text-xs text-stone-500">
            当插槽内没有匹配当前 URL 的页面时，Next.js 会渲染{" "}
            <code className="bg-stone-200/60 px-1 rounded text-xs">default.tsx</code>{" "}
            作为回退内容，避免 404 错误
          </p>
        </div>
      </div>

      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">核心概念</h3>
        <ul className="text-sm text-stone-500 space-y-1.5">
          <li>
            <span className="text-purple-400 mr-1">1.</span>
            每个 @slot 文件夹自动成为 layout 的一个 prop
          </li>
          <li>
            <span className="text-purple-400 mr-1">2.</span>
            page.tsx 是隐式的 @children 插槽
          </li>
          <li>
            <span className="text-purple-400 mr-1">3.</span>
            插槽可以有自己的嵌套路由，各自独立导航
          </li>
          <li>
            <span className="text-purple-400 mr-1">4.</span>
            适合仪表盘、模态框、条件渲染等场景
          </li>
          <li>
            <span className="text-purple-400 mr-1">5.</span>
            点击上方导航 &quot;指标详情&quot; / &quot;活动详情&quot; 可查看插槽独立导航效果
          </li>
        </ul>
      </div>
    </div>
  );
}
