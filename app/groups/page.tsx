export default function GroupsPage() {
  return (
    <div className="border-2 border-stone-200 rounded-xl p-5 bg-white/30">
      <h2 className="text-lg font-semibold mb-3 text-stone-700">路由分组 (Route Groups)</h2>
      <p className="text-sm text-stone-500 mb-4">
        使用 <code className="bg-stone-200/60 px-1.5 rounded text-xs">(folderName)</code> 语法创建路由分组。
        圆括号内的文件夹名<strong className="text-stone-600">不会出现在 URL 中</strong>，
        但可以为分组内的路由提供共享的 layout。
      </p>

      <div className="bg-white/40 rounded-lg p-4 mb-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">文件结构</h3>
        <pre className="text-xs text-stone-500 leading-relaxed">
{`app/groups/
├── layout.tsx          ← 所有分组的公共导航
├── page.tsx            ← 本页面
├── (shop)/             ← 购物分组（不影响 URL）
│   ├── layout.tsx      ← 购物分组专属布局（粉色边框）
│   ├── cart/
│   │   └── page.tsx    ← URL: /groups/cart
│   └── checkout/
│       └── page.tsx    ← URL: /groups/checkout
└── (marketing)/        ← 营销分组（不影响 URL）
    ├── layout.tsx      ← 营销分组专属布局（青色边框）
    ├── about/
    │   └── page.tsx    ← URL: /groups/about
    └── blog/
        └── page.tsx    ← URL: /groups/blog`}
        </pre>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-pink-50/30 border border-pink-200 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-pink-500 mb-2">(shop) 分组</h3>
          <p className="text-xs text-stone-500">
            购物车和结算页共享粉色主题布局，URL 中不包含 &quot;shop&quot;
          </p>
        </div>
        <div className="bg-cyan-50/30 border border-cyan-200 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-cyan-500 mb-2">(marketing) 分组</h3>
          <p className="text-xs text-stone-500">
            关于和博客页共享青色主题布局，URL 中不包含 &quot;marketing&quot;
          </p>
        </div>
      </div>

      <div className="bg-white/40 rounded-lg p-4 mt-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">使用场景</h3>
        <ul className="text-sm text-stone-500 space-y-1.5">
          <li>• 按功能或团队组织路由，不影响 URL 结构</li>
          <li>• 为不同分组的路由使用不同的 layout</li>
          <li>• 在同一路由段层级创建多个嵌套 layout</li>
        </ul>
      </div>
    </div>
  );
}
