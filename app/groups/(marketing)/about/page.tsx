import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="border-2 border-emerald-200 rounded-lg p-4 bg-emerald-50/20">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-emerald-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          page.tsx
        </span>
        <span className="text-xs text-stone-400">
          /groups/(marketing)/about/page.tsx → URL: /groups/about
        </span>
      </div>

      <h2 className="text-lg font-semibold mb-3 text-stone-700">关于我们</h2>
      <p className="text-sm text-stone-500 mb-4">
        本页面属于 <code className="bg-cyan-100/60 px-1 rounded text-xs text-cyan-500">(marketing)</code> 路由分组。
        注意它使用的是<strong className="text-stone-600">青色边框</strong>布局，
        与购物分组的粉色布局完全不同。
      </p>

      <div className="bg-white/40 rounded-lg p-4 mb-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">对比两个分组</h3>
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="bg-pink-50/40 rounded p-2 text-center">
            <div className="text-pink-500 font-medium mb-1">(shop) 分组</div>
            <div className="text-stone-400">/groups/cart</div>
            <div className="text-stone-400">/groups/checkout</div>
          </div>
          <div className="bg-cyan-50/40 rounded p-2 text-center">
            <div className="text-cyan-500 font-medium mb-1">(marketing) 分组</div>
            <div className="text-stone-400">/groups/about ← 你在这里</div>
            <div className="text-stone-400">/groups/blog</div>
          </div>
        </div>
      </div>

      <Link
        href="/groups/blog"
        className="inline-block px-4 py-2 bg-cyan-400 text-white text-sm rounded-lg hover:bg-cyan-500 transition-colors"
      >
        查看博客 →
      </Link>
    </div>
  );
}
