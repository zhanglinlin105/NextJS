import Link from "next/link";

export default function CartPage() {
  return (
    <div className="border-2 border-emerald-200 rounded-lg p-4 bg-emerald-50/20">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-emerald-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          page.tsx
        </span>
        <span className="text-xs text-stone-400">
          /groups/(shop)/cart/page.tsx → URL: /groups/cart
        </span>
      </div>

      <h2 className="text-lg font-semibold mb-3 text-stone-700">购物车页面</h2>
      <p className="text-sm text-stone-500 mb-4">
        本页面属于 <code className="bg-pink-100/60 px-1 rounded text-xs text-pink-500">(shop)</code> 路由分组。
        注意 URL 是 <code className="bg-stone-200/60 px-1 rounded text-xs">/groups/cart</code>，
        而不是 <code className="bg-stone-200/60 px-1 rounded text-xs line-through">/groups/shop/cart</code>。
      </p>

      <div className="bg-white/40 rounded-lg p-4 mb-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">模拟购物车</h3>
        <div className="space-y-2">
          {[
            { name: "Next.js 实战指南", price: "¥99" },
            { name: "React 设计模式", price: "¥79" },
          ].map((item) => (
            <div
              key={item.name}
              className="flex justify-between items-center bg-pink-50/40 rounded p-2 text-sm"
            >
              <span className="text-stone-600">{item.name}</span>
              <span className="text-pink-500 font-medium">{item.price}</span>
            </div>
          ))}
        </div>
      </div>

      <Link
        href="/groups/checkout"
        className="inline-block px-4 py-2 bg-pink-400 text-white text-sm rounded-lg hover:bg-pink-500 transition-colors"
      >
        去结算 →
      </Link>
    </div>
  );
}
