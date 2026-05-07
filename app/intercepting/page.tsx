import Link from "next/link";

const PHOTOS = [
  { id: "1", name: "日落", gradient: "from-orange-400 via-pink-500 to-purple-600" },
  { id: "2", name: "海洋", gradient: "from-cyan-400 via-blue-500 to-indigo-600" },
  { id: "3", name: "森林", gradient: "from-emerald-400 via-green-500 to-teal-600" },
  { id: "4", name: "星空", gradient: "from-indigo-400 via-purple-500 to-pink-600" },
  { id: "5", name: "沙漠", gradient: "from-amber-400 via-orange-500 to-red-600" },
  { id: "6", name: "极光", gradient: "from-green-400 via-cyan-500 to-blue-600" },
  { id: "7", name: "薰衣草", gradient: "from-violet-400 via-purple-500 to-fuchsia-600" },
  { id: "8", name: "朝霞", gradient: "from-rose-400 via-pink-500 to-orange-600" },
];

const CONVENTIONS = [
  { pattern: "(.) ", desc: "匹配同一层级的路由段", example: "@modal/(.)photo — 拦截同级的 photo" },
  { pattern: "(..)", desc: "匹配上一层级的路由段", example: "@modal/(..)settings — 拦截父级的 settings" },
  { pattern: "(..)(..)", desc: "匹配上两层级的路由段", example: "向上跨越两个层级进行拦截" },
  { pattern: "(...)", desc: "从根路由（app）开始匹配", example: "@modal/(...)photo — 从根目录拦截 photo" },
];

export default function InterceptingPage() {
  return (
    <div className="space-y-6">
      {/* 概念说明 */}
      <div className="border-2 border-amber-100 rounded-lg p-4 bg-amber-50/20">
        <div className="flex items-center gap-2 mb-3">
          <span className="bg-amber-300 text-white text-xs font-bold px-2 py-0.5 rounded">
            page.tsx
          </span>
          <span className="text-xs text-stone-400">
            /intercepting/page.tsx — 照片画廊 + 拦截路由说明
          </span>
        </div>

        <h2 className="text-lg font-semibold mb-2 text-stone-700">
          拦截路由 (Intercepting Routes)
        </h2>
        <p className="text-sm text-stone-500 mb-3">
          拦截路由允许你在当前布局内「拦截」另一个路由并在其中展示内容。
          当用户通过 <code className="bg-amber-100/60 px-1.5 rounded text-xs">Link</code> 组件进行
          <strong className="text-stone-600">软导航</strong>时，路由被拦截并以模态框形式显示；
          当用户<strong className="text-stone-600">直接访问 URL 或刷新页面</strong>时，则显示完整的独立页面。
        </p>

        <div className="bg-white/50 rounded-lg p-3 mb-3 text-xs text-stone-500">
          <strong className="text-stone-600 block mb-1">工作原理：</strong>
          <ol className="list-decimal list-inside space-y-1">
            <li>Layout 通过 <code className="bg-amber-100/60 px-1 rounded">@modal</code>{" "}
              <Link href="/parallel" className="text-purple-500 hover:underline">并行路由</Link>插槽接收模态框内容</li>
            <li>点击 Link 时，Next.js 匹配 <code className="bg-amber-100/60 px-1 rounded">@modal/(.)photo/[id]</code> 而不是 <code className="bg-amber-100/60 px-1 rounded">photo/[id]</code></li>
            <li>拦截路由中的模态框组件被渲染在当前页面之上</li>
            <li>直接访问 <code className="bg-amber-100/60 px-1 rounded">/intercepting/photo/1</code> 则正常渲染完整页面</li>
          </ol>
        </div>
      </div>

      {/* 约定语法表 */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">拦截路由约定语法</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-200">
                <th className="text-left py-2 px-3 text-stone-500 font-medium">约定</th>
                <th className="text-left py-2 px-3 text-stone-500 font-medium">说明</th>
                <th className="text-left py-2 px-3 text-stone-500 font-medium">示例</th>
              </tr>
            </thead>
            <tbody>
              {CONVENTIONS.map((item) => (
                <tr key={item.pattern} className="border-b border-stone-100">
                  <td className="py-2 px-3">
                    <code className="bg-amber-100/80 text-amber-700 px-1.5 py-0.5 rounded text-xs font-bold">
                      {item.pattern}
                    </code>
                  </td>
                  <td className="py-2 px-3 text-stone-500 text-xs">{item.desc}</td>
                  <td className="py-2 px-3 text-stone-400 text-xs">{item.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 文件结构 */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">文件结构</h3>
        <pre className="text-xs text-stone-500 leading-relaxed">
{`app/intercepting/
├── layout.tsx              ← 接收 children + @modal 两个插槽
├── page.tsx                ← 照片画廊（本页面）
├── default.tsx             ← children 插槽的默认回退
├── Modal.tsx               ← 可复用的模态框客户端组件
│
├── photo/
│   └── [id]/
│       └── page.tsx        ← 完整照片页（直接访问/刷新时显示）
│
└── @modal/                 ← 并行路由插槽（见「并行路由」Demo）
    ├── default.tsx         ← 模态框插槽的默认值（返回 null）
    └── (.)photo/           ← (.) 拦截同级 photo 路由
        └── [id]/
            └── page.tsx    ← 拦截后以模态框显示的内容`}
        </pre>
      </div>

      {/* 照片画廊 */}
      <div>
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          点击下方照片查看拦截路由效果（模态框）
        </h3>
        <p className="text-xs text-stone-400 mb-3">
          点击照片 = 软导航（显示模态框） | 直接访问 URL 或刷新 = 完整页面
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {PHOTOS.map((photo) => (
            <Link
              key={photo.id}
              href={`/intercepting/photo/${photo.id}`}
              className="group block"
            >
              <div
                className={`aspect-square rounded-xl bg-gradient-to-br ${photo.gradient} flex items-end p-3 shadow-sm hover:shadow-lg hover:scale-[1.03] transition-all duration-200`}
              >
                <span className="text-white text-sm font-medium drop-shadow-md">
                  {photo.name}
                </span>
              </div>
              <p className="text-xs text-stone-400 mt-1.5 text-center group-hover:text-amber-500 transition-colors">
                Photo #{photo.id}
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* 提示 */}
      <div className="bg-amber-50/50 border border-amber-200 rounded-lg p-3 text-xs text-stone-500">
        <strong className="text-amber-600">提示：</strong>
        试试右键某个照片 → 「在新标签页中打开」，或者复制链接直接在地址栏粘贴访问。
        你会看到<strong className="text-stone-600">完整页面视图</strong>而非模态框，
        这就是拦截路由的核心价值 —— 同一个 URL 在不同导航方式下呈现不同的 UI。
      </div>
    </div>
  );
}
