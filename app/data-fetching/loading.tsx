export default function DataFetchingLoading() {
  return (
    <div className="border-2 border-amber-200 rounded-lg p-6 bg-amber-50/30">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-amber-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          loading.tsx
        </span>
        <span className="text-xs text-stone-400">
          /data-fetching/loading.tsx — Suspense 加载中...
        </span>
      </div>

      {/* 骨架屏 */}
      <div className="space-y-3">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-5 w-5 border-2 border-indigo-300 border-t-transparent rounded-full animate-spin" />
          <span className="text-indigo-500 text-sm">正在从服务器获取数据...</span>
        </div>

        {/* 模拟卡片骨架 */}
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white/60 rounded-lg p-4 animate-pulse">
            <div className="h-4 bg-indigo-100 rounded w-3/4 mb-2" />
            <div className="h-3 bg-stone-100 rounded w-full mb-1" />
            <div className="h-3 bg-stone-100 rounded w-5/6" />
          </div>
        ))}
      </div>
    </div>
  );
}
