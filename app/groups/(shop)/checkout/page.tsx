import Link from "next/link";

export default function CheckoutPage() {
  return (
    <div className="border-2 border-emerald-200 rounded-lg p-4 bg-emerald-50/20">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-emerald-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          page.tsx
        </span>
        <span className="text-xs text-stone-400">
          /groups/(shop)/checkout/page.tsx → URL: /groups/checkout
        </span>
      </div>

      <h2 className="text-lg font-semibold mb-3 text-stone-700">结算页面</h2>
      <p className="text-sm text-stone-500 mb-4">
        和购物车页面共享同一个 <code className="bg-pink-100/60 px-1 rounded text-xs text-pink-500">(shop)/layout.tsx</code>（粉色边框），
        但「关于」和「博客」页面不会使用这个布局。
      </p>

      <div className="bg-white/40 rounded-lg p-4 mb-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">订单摘要</h3>
        <div className="text-sm text-stone-500 space-y-1">
          <div className="flex justify-between">
            <span>商品小计</span>
            <span>¥178</span>
          </div>
          <div className="flex justify-between">
            <span>运费</span>
            <span>¥0</span>
          </div>
          <div className="border-t border-stone-200/60 pt-1 flex justify-between font-medium text-stone-700">
            <span>合计</span>
            <span>¥178</span>
          </div>
        </div>
      </div>

      <Link
        href="/groups/cart"
        className="inline-block px-4 py-2 bg-stone-100 text-stone-600 text-sm rounded-lg hover:bg-stone-200 transition-colors"
      >
        ← 返回购物车
      </Link>
    </div>
  );
}
