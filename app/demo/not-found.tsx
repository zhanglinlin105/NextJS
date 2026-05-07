import Link from "next/link";

export default function DemoNotFound() {
  return (
    <div className="border-2 border-orange-200 rounded-lg p-6 bg-orange-50/30">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-orange-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          not-found.tsx
        </span>
        <span className="text-xs text-stone-400">
          /demo/not-found.tsx — 未找到页面
        </span>
      </div>
      <div className="bg-orange-50/50 rounded-lg p-4 text-center">
        <div className="text-4xl mb-2">🔍</div>
        <h3 className="text-orange-600 font-semibold mb-2">
          Demo 页面未找到
        </h3>
        <p className="text-orange-400 text-sm mb-3">
          在 demo 区域调用了 notFound()
        </p>
        <Link
          href="/demo"
          className="inline-block px-4 py-2 bg-orange-400 text-white text-sm rounded-lg hover:bg-orange-500 transition-colors"
        >
          返回 Demo 首页
        </Link>
      </div>
    </div>
  );
}
