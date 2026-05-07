export default function ParallelLayout({
  children,
  metrics,
  activity,
}: {
  children: React.ReactNode;
  metrics: React.ReactNode;
  activity: React.ReactNode;
}) {
  return (
    <div className="max-w-5xl mx-auto py-8 px-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="module-badge">layout.tsx</span>
        <span className="module-desc">
          /parallel/layout.tsx - 接收并行路由插槽
        </span>
      </div>

      <div className="gh-prose">
        {/* children 插槽（@children 隐式） */}
        <div className="mb-4">{children}</div>

        {/* 并行插槽网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>{metrics}</div>
          <div>{activity}</div>
        </div>
      </div>
    </div>
  );
}
