export default function ActivityDefault() {
  return (
    <div className="border-2 border-dashed border-teal-200 rounded-xl p-4 bg-teal-50/10 h-full">
      <div className="flex items-center gap-2 mb-2">
        <span className="bg-teal-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          default.tsx
        </span>
        <span className="text-xs text-stone-400">@activity 默认回退</span>
      </div>
      <p className="text-sm text-stone-400">
        默认活动视图 - 当 @activity 插槽没有匹配当前 URL 的页面时显示此内容
      </p>
    </div>
  );
}
