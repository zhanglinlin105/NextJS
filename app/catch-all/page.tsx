import Link from "next/link";

export default function CatchAllPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-2 reading-title">
          Catch-all 路由（捕获所有路由）
        </h2>
        <p className="text-sm reading-subtitle leading-relaxed">
          Catch-all 路由可以匹配<strong className="reading-strong">任意深度</strong>的 URL 段。
          Next.js 提供两种语法：必选的{" "}
          <code className="bg-lime-100/60 px-1.5 rounded text-xs text-lime-700">
            [...slug]
          </code>{" "}
          和可选的{" "}
          <code className="bg-lime-100/60 px-1.5 rounded text-xs text-lime-700">
            [[...slug]]
          </code>
          。它们的核心区别在于<strong className="reading-strong">是否匹配根路径</strong>。
        </p>
      </div>

      {/* 对比表格 */}
      <div className="demo-surface">
        <h3 className="text-sm font-semibold reading-strong mb-3">
          [...slug] vs [[...slug]] 对比
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 pr-4 reading-subtitle font-medium">
                  特性
                </th>
                <th className="text-left py-2 px-4 text-emerald-600 font-medium">
                  [...slug] 必选
                </th>
                <th className="text-left py-2 pl-4 text-teal-600 font-medium">
                  [[...slug]] 可选
                </th>
              </tr>
            </thead>
            <tbody className="reading-subtitle">
              <tr className="border-b border-border-light">
                <td className="py-2 pr-4 font-medium reading-strong">语法</td>
                <td className="py-2 px-4">
                  <code className="text-xs bg-emerald-50 px-1.5 rounded">
                    app/route/[...slug]/page.tsx
                  </code>
                </td>
                <td className="py-2 pl-4">
                  <code className="text-xs bg-teal-50 px-1.5 rounded">
                    app/route/[[...slug]]/page.tsx
                  </code>
                </td>
              </tr>
              <tr className="border-b border-border-light">
                <td className="py-2 pr-4 font-medium reading-strong">
                  匹配根路径
                </td>
                <td className="py-2 px-4 text-red-400">
                  不匹配（404）
                </td>
                <td className="py-2 pl-4 text-green-500">
                  匹配（slug 为 undefined）
                </td>
              </tr>
              <tr className="border-b border-border-light">
                <td className="py-2 pr-4 font-medium reading-strong">
                  /route/a
                </td>
                <td className="py-2 px-4">
                  <code className="text-xs">{`{ slug: ["a"] }`}</code>
                </td>
                <td className="py-2 pl-4">
                  <code className="text-xs">{`{ slug: ["a"] }`}</code>
                </td>
              </tr>
              <tr className="border-b border-border-light">
                <td className="py-2 pr-4 font-medium reading-strong">
                  /route/a/b
                </td>
                <td className="py-2 px-4">
                  <code className="text-xs">{`{ slug: ["a", "b"] }`}</code>
                </td>
                <td className="py-2 pl-4">
                  <code className="text-xs">{`{ slug: ["a", "b"] }`}</code>
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-medium reading-strong">
                  /route/a/b/c
                </td>
                <td className="py-2 px-4">
                  <code className="text-xs">{`{ slug: ["a","b","c"] }`}</code>
                </td>
                <td className="py-2 pl-4">
                  <code className="text-xs">{`{ slug: ["a","b","c"] }`}</code>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 文件结构 */}
      <div className="demo-surface">
        <h3 className="text-sm font-semibold reading-strong mb-2">
          文件结构
        </h3>
        <pre className="text-xs reading-subtitle leading-relaxed">
{`app/catch-all/
├── layout.tsx              ← 本节公共布局（绿色边框）
├── page.tsx                ← 本页面（概念说明）
├── required/
│   └── [...slug]/          ← 必选 catch-all
│       └── page.tsx        ← 至少需要 1 个段才能匹配
└── optional/
    └── [[...slug]]/        ← 可选 catch-all
        └── page.tsx        ← 0 个段也能匹配`}
        </pre>
      </div>

      {/* params 是 Promise */}
      <div className="bg-lime-50/40 border border-lime-200 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-lime-700 mb-2">
          注意：params 是 Promise
        </h3>
        <p className="text-xs reading-subtitle mb-2">
          在 Next.js 16 中，<code className="bg-lime-100/60 px-1 rounded">params</code> 是一个{" "}
          <strong className="reading-strong">Promise</strong>，必须使用{" "}
          <code className="bg-lime-100/60 px-1 rounded">await</code> 来获取值：
        </p>
        <pre className="text-xs demo-code p-3 overflow-x-auto">
{`export default async function Page({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  // slug 是一个字符串数组，如 ["a", "b", "c"]
}`}
        </pre>
      </div>

      {/* 使用场景 */}
      <div className="demo-surface">
        <h3 className="text-sm font-semibold reading-strong mb-2">
          常见使用场景
        </h3>
        <ul className="text-sm reading-subtitle space-y-1.5">
          <li>
            • <strong className="reading-strong">文档系统</strong>：
            /docs/getting-started/installation → 多层级文档导航
          </li>
          <li>
            • <strong className="reading-strong">面包屑导航</strong>：
            /category/electronics/phones/iphone → 自动生成面包屑
          </li>
          <li>
            • <strong className="reading-strong">CMS 页面</strong>：
            /pages/about/team/leadership → 动态 CMS 页面路径
          </li>
          <li>
            • <strong className="reading-strong">文件浏览器</strong>：
            /files/documents/2024/report.pdf → 文件路径映射
          </li>
        </ul>
      </div>

      {/* 快速体验链接 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-emerald-50/30 border border-emerald-200 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-emerald-600 mb-2">
            [...slug] 必选 catch-all
          </h3>
          <p className="text-xs reading-subtitle mb-3">
            至少需要一个路径段。访问 /catch-all/required 将返回 404。
          </p>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/catch-all/required/a"
              className="text-xs px-3 py-1.5 rounded-full bg-emerald-100/60 text-emerald-700 hover:bg-emerald-200/60 transition-colors"
            >
              /required/a
            </Link>
            <Link
              href="/catch-all/required/a/b"
              className="text-xs px-3 py-1.5 rounded-full bg-emerald-100/60 text-emerald-700 hover:bg-emerald-200/60 transition-colors"
            >
              /required/a/b
            </Link>
            <Link
              href="/catch-all/required/a/b/c"
              className="text-xs px-3 py-1.5 rounded-full bg-emerald-100/60 text-emerald-700 hover:bg-emerald-200/60 transition-colors"
            >
              /required/a/b/c
            </Link>
          </div>
        </div>

        <div className="bg-teal-50/30 border border-teal-200 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-teal-600 mb-2">
            [[...slug]] 可选 catch-all
          </h3>
          <p className="text-xs reading-subtitle mb-3">
            零个或多个路径段。访问 /catch-all/optional 也能匹配。
          </p>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/catch-all/optional"
              className="text-xs px-3 py-1.5 rounded-full bg-teal-100/60 text-teal-700 hover:bg-teal-200/60 transition-colors"
            >
              /optional（无段）
            </Link>
            <Link
              href="/catch-all/optional/x"
              className="text-xs px-3 py-1.5 rounded-full bg-teal-100/60 text-teal-700 hover:bg-teal-200/60 transition-colors"
            >
              /optional/x
            </Link>
            <Link
              href="/catch-all/optional/x/y/z"
              className="text-xs px-3 py-1.5 rounded-full bg-teal-100/60 text-teal-700 hover:bg-teal-200/60 transition-colors"
            >
              /optional/x/y/z
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
