export default function ParallelDefault() {
  return (
    <div className="border-2 border-dashed border-stone-200 rounded-xl p-5 bg-white/20">
      <div className="flex items-center gap-2 mb-2">
        <span className="bg-stone-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          default.tsx
        </span>
        <span className="text-xs text-stone-400">
          @children 默认回退视图
        </span>
      </div>
      <p className="text-sm text-stone-400">
        当 children 插槽没有匹配的页面时，显示此默认内容。
        这在硬导航（直接输入 URL）恢复时非常重要。
      </p>
    </div>
  );
}
