export default function StreamingDemoLoading() {
  return (
    <div className="border-2 border-amber-200 rounded-lg p-6 bg-amber-50/30">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-amber-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          loading.tsx
        </span>
        <span className="text-xs text-stone-400">
          /streaming/demo/loading.tsx — 页面级 Suspense 加载中...
        </span>
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div className="h-5 w-5 border-2 border-sky-300 border-t-transparent rounded-full animate-spin" />
        <span className="text-sky-500 text-sm">Streaming 演示页面加载中...</span>
      </div>

      {/* 骨架屏：模拟三个组件的加载状态 */}
      <div className="space-y-3">
        {/* FastComponent 骨架 */}
        <div className="border-2 border-green-200 rounded-lg p-4 bg-green-50/30 animate-pulse">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-4 w-4 border-2 border-green-300 border-t-transparent rounded-full animate-spin" />
            <div className="h-4 bg-green-100 rounded w-32" />
          </div>
          <div className="space-y-2">
            <div className="h-3 bg-stone-100 rounded w-3/4" />
            <div className="h-3 bg-stone-100 rounded w-full" />
            <div className="h-3 bg-stone-100 rounded w-5/6" />
          </div>
        </div>

        {/* MediumComponent 骨架 */}
        <div className="border-2 border-amber-200 rounded-lg p-4 bg-amber-50/30 animate-pulse">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-4 w-4 border-2 border-amber-300 border-t-transparent rounded-full animate-spin" />
            <div className="h-4 bg-amber-100 rounded w-32" />
          </div>
          <div className="space-y-2">
            <div className="h-3 bg-stone-100 rounded w-3/4" />
            <div className="h-3 bg-stone-100 rounded w-full" />
            <div className="h-3 bg-stone-100 rounded w-5/6" />
          </div>
        </div>

        {/* SlowComponent 骨架 */}
        <div className="border-2 border-rose-200 rounded-lg p-4 bg-rose-50/30 animate-pulse">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-4 w-4 border-2 border-rose-300 border-t-transparent rounded-full animate-spin" />
            <div className="h-4 bg-rose-100 rounded w-32" />
          </div>
          <div className="space-y-2">
            <div className="h-3 bg-stone-100 rounded w-3/4" />
            <div className="h-3 bg-stone-100 rounded w-full" />
            <div className="h-3 bg-stone-100 rounded w-5/6" />
          </div>
        </div>
      </div>
    </div>
  );
}
