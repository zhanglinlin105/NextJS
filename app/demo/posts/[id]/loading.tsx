export default function PostLoading() {
  return (
    <div className="border-2 border-amber-200 rounded-lg p-6 bg-amber-50/25">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-amber-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          loading.tsx
        </span>
        <span className="text-xs text-stone-400">
          /demo/posts/[id]/loading.tsx — 嵌套加载状态
        </span>
      </div>
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="h-5 w-5 border-2 border-amber-300 border-t-transparent rounded-full animate-spin" />
          <span className="text-amber-500 text-sm">文章加载中...</span>
        </div>
        <div className="space-y-2 animate-pulse">
          <div className="h-4 bg-stone-200/60 rounded w-3/4" />
          <div className="h-4 bg-stone-200/60 rounded w-1/2" />
          <div className="h-4 bg-stone-200/60 rounded w-5/6" />
        </div>
      </div>
    </div>
  );
}
