import Link from "next/link";

export default async function RequiredCatchAllPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;

  return (
    <div className="border-2 border-emerald-200 rounded-lg p-5 bg-emerald-50/20">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-emerald-400 text-white text-xs font-bold px-2 py-0.5 rounded">
          [...slug]
        </span>
        <span className="text-xs text-stone-400">
          /catch-all/required/[...slug]/page.tsx — 必选 Catch-all 路由
        </span>
      </div>

      {/* 面包屑可视化 */}
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">
          面包屑路径
        </h3>
        <div className="flex flex-wrap items-center gap-1">
          <span className="text-xs px-2 py-1 rounded bg-stone-100 text-stone-400">
            catch-all
          </span>
          <span className="text-stone-300">/</span>
          <span className="text-xs px-2 py-1 rounded bg-stone-100 text-stone-400">
            required
          </span>
          {slug.map((segment, i) => (
            <span key={i} className="flex items-center gap-1">
              <span className="text-stone-300">/</span>
              <span className="text-xs px-2.5 py-1 rounded bg-emerald-100 text-emerald-700 font-medium">
                {segment}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* 参数信息 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        <div className="bg-white/40 rounded-lg p-3">
          <h4 className="text-xs font-semibold text-stone-500 mb-1.5">
            params 对象
          </h4>
          <pre className="text-xs bg-stone-800 text-stone-300 rounded-lg p-3 overflow-x-auto">
{JSON.stringify({ slug }, null, 2)}
          </pre>
        </div>
        <div className="bg-white/40 rounded-lg p-3">
          <h4 className="text-xs font-semibold text-stone-500 mb-1.5">
            路径信息
          </h4>
          <div className="space-y-2 text-xs text-stone-500">
            <div>
              <span className="text-stone-400">当前 URL：</span>
              <code className="bg-emerald-50 px-1.5 rounded text-emerald-700">
                /catch-all/required/{slug.join("/")}
              </code>
            </div>
            <div>
              <span className="text-stone-400">段数量：</span>
              <span className="font-semibold text-emerald-600">
                {slug.length} 段
              </span>
            </div>
            <div>
              <span className="text-stone-400">slug 类型：</span>
              <code className="bg-stone-100 px-1.5 rounded">string[]</code>
            </div>
          </div>
        </div>
      </div>

      {/* 段列表 */}
      <div className="bg-white/40 rounded-lg p-3 mb-5">
        <h4 className="text-xs font-semibold text-stone-500 mb-2">
          各段详情
        </h4>
        <div className="space-y-1.5">
          {slug.map((segment, i) => (
            <div key={i} className="flex items-center gap-2 text-xs">
              <span className="bg-emerald-200/60 text-emerald-700 px-2 py-0.5 rounded font-mono">
                slug[{i}]
              </span>
              <span className="text-stone-300">=</span>
              <span className="text-stone-600 font-medium">
                &quot;{segment}&quot;
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 404 说明 */}
      <div className="bg-red-50/40 border border-red-200 rounded-lg p-3 mb-5">
        <h4 className="text-xs font-semibold text-red-500 mb-1">
          注意：根路径不匹配
        </h4>
        <p className="text-xs text-stone-500">
          访问{" "}
          <code className="bg-red-50 px-1.5 rounded text-red-500">
            /catch-all/required
          </code>{" "}
          将返回 <strong className="text-red-500">404</strong>，因为{" "}
          <code className="bg-stone-100 px-1 rounded">[...slug]</code>{" "}
          要求至少有一个路径段。如果需要匹配根路径，请使用{" "}
          <code className="bg-teal-50 px-1 rounded text-teal-600">
            [[...slug]]
          </code>
          。
        </p>
      </div>

      {/* 测试链接 */}
      <div>
        <h4 className="text-xs font-semibold text-stone-500 mb-2">
          试试不同深度的路径
        </h4>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/catch-all/required/a"
            className="text-xs px-3 py-1.5 rounded-full border border-emerald-200 bg-emerald-50/40 text-emerald-700 hover:bg-emerald-100/60 transition-colors"
          >
            /required/a
          </Link>
          <Link
            href="/catch-all/required/a/b"
            className="text-xs px-3 py-1.5 rounded-full border border-emerald-200 bg-emerald-50/40 text-emerald-700 hover:bg-emerald-100/60 transition-colors"
          >
            /required/a/b
          </Link>
          <Link
            href="/catch-all/required/a/b/c"
            className="text-xs px-3 py-1.5 rounded-full border border-emerald-200 bg-emerald-50/40 text-emerald-700 hover:bg-emerald-100/60 transition-colors"
          >
            /required/a/b/c
          </Link>
          <Link
            href="/catch-all/required/docs/getting-started/installation"
            className="text-xs px-3 py-1.5 rounded-full border border-emerald-200 bg-emerald-50/40 text-emerald-700 hover:bg-emerald-100/60 transition-colors"
          >
            /required/docs/getting-started/installation
          </Link>
        </div>
      </div>
    </div>
  );
}
