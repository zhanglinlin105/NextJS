export default function MetricsPage() {
  const stats = [
    {
      label: "活跃用户",
      value: "12,847",
      change: "+12.5%",
      positive: true,
    },
    {
      label: "总收入",
      value: "\u00a5384,291",
      change: "+8.2%",
      positive: true,
    },
    {
      label: "新订单",
      value: "1,024",
      change: "-3.1%",
      positive: false,
    },
  ];

  return (
    <div className="border-2 border-violet-300 rounded-xl p-4 bg-violet-50/20 h-full">
      <div className="flex items-center gap-2 mb-3">
        <span className="bg-violet-400 text-white text-xs font-bold px-2 py-0.5 rounded">
          @metrics slot
        </span>
        <span className="text-xs text-stone-400">@metrics/page.tsx</span>
      </div>

      <h3 className="text-sm font-semibold text-stone-600 mb-3">
        核心指标概览
      </h3>

      <div className="space-y-2.5">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white/50 rounded-lg p-3 border border-violet-100"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-stone-400">{stat.label}</span>
              <span
                className={`text-xs font-medium ${
                  stat.positive ? "text-emerald-500" : "text-rose-500"
                }`}
              >
                {stat.change}
              </span>
            </div>
            <div className="text-lg font-bold text-stone-700 mt-1">
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-stone-400 mt-3">
        此插槽独立于其他插槽渲染，URL 不受 @metrics 文件夹影响
      </p>
    </div>
  );
}
