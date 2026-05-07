export default function DemoLoading() {
  return (
    <div className="border-2 border-amber-200 rounded-lg p-6 bg-amber-50/30">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-amber-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          loading.tsx
        </span>
        <span className="text-xs text-stone-400">
          /demo/loading.tsx — Suspense 加载中...
        </span>
      </div>
      <div className="flex items-center gap-3">
        <div className="h-5 w-5 border-2 border-amber-300 border-t-transparent rounded-full animate-spin" />
        <span className="text-amber-500 text-sm">Demo 区域加载中...</span>
      </div>
    </div>
  );
}
