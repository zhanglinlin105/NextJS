export default function MetricsDetailsPage() {
  const detailedStats = [
    { label: "日活用户 (DAU)", value: "4,283", trend: "stable" },
    { label: "周活用户 (WAU)", value: "9,621", trend: "up" },
    { label: "月活用户 (MAU)", value: "12,847", trend: "up" },
    { label: "平均会话时长", value: "6m 42s", trend: "up" },
    { label: "跳出率", value: "32.4%", trend: "down" },
    { label: "转化率", value: "4.8%", trend: "up" },
  ];

  return (
    <div className="border-2 border-violet-300 rounded-xl p-4 bg-violet-50/20 h-full">
      <div className="flex items-center gap-2 mb-3">
        <span className="bg-violet-400 text-white text-xs font-bold px-2 py-0.5 rounded">
          @metrics slot
        </span>
        <span className="text-xs text-stone-400">
          @metrics/details/page.tsx
        </span>
      </div>

      <h3 className="text-sm font-semibold text-stone-600 mb-3">
        详细指标数据
      </h3>

      <div className="space-y-2">
        {detailedStats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white/50 rounded-lg px-3 py-2 border border-violet-100 flex items-center justify-between"
          >
            <span className="text-xs text-stone-500">{stat.label}</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-stone-700">
                {stat.value}
              </span>
              <span className="text-xs">
                {stat.trend === "up" && (
                  <span className="text-emerald-500">&#9650;</span>
                )}
                {stat.trend === "down" && (
                  <span className="text-rose-500">&#9660;</span>
                )}
                {stat.trend === "stable" && (
                  <span className="text-stone-400">&#8212;</span>
                )}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 p-2.5 bg-violet-100/40 rounded-lg">
        <p className="text-xs text-violet-600">
          这是 @metrics 插槽的子路由页面。注意：此页面在{" "}
          <code className="bg-violet-200/60 px-1 rounded">
            @metrics/details/page.tsx
          </code>{" "}
          中定义，URL 为 /parallel/details，但只有 @metrics 插槽的内容发生了变化。
        </p>
      </div>
    </div>
  );
}
