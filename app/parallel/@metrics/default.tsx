export default function MetricsDefault() {
  return (
    <div className="border-2 border-dashed border-violet-200 rounded-xl p-4 bg-violet-50/10 h-full">
      <div className="flex items-center gap-2 mb-2">
        <span className="bg-violet-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          default.tsx
        </span>
        <span className="text-xs text-stone-400">@metrics 默认回退</span>
      </div>
      <p className="text-sm text-stone-400">
        默认指标视图 - 当 @metrics 插槽没有匹配当前 URL 的页面时显示此内容
      </p>
    </div>
  );
}
