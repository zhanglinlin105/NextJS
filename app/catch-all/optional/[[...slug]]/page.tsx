import Link from "next/link";

export default async function OptionalCatchAllPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const hasSegments = slug && slug.length > 0;

  return (
    <div className="border-2 border-teal-200 rounded-lg p-5 bg-teal-50/20">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-teal-400 text-white text-xs font-bold px-2 py-0.5 rounded">
          [[...slug]]
        </span>
        <span className="text-xs text-stone-400">
          /catch-all/optional/[[...slug]]/page.tsx — 可选 Catch-all 路由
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
            optional
          </span>
          {hasSegments ? (
            slug.map((segment, i) => (
              <span key={i} className="flex items-center gap-1">
                <span className="text-stone-300">/</span>
                <span className="text-xs px-2.5 py-1 rounded bg-teal-100 text-teal-700 font-medium">
                  {segment}
                </span>
              </span>
            ))
          ) : (
            <span className="text-xs px-2.5 py-1 rounded bg-amber-100/60 text-amber-600 font-medium ml-2">
              （无段 — 根路径匹配）
            </span>
          )}
        </div>
      </div>

      {/* 参数信息 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        <div className="bg-white/40 rounded-lg p-3">
          <h4 className="text-xs font-semibold text-stone-500 mb-1.5">
            params 对象
          </h4>
          <pre className="text-xs bg-stone-800 text-stone-300 rounded-lg p-3 overflow-x-auto">
{JSON.stringify({ slug: slug ?? undefined }, null, 2)}
          </pre>
        </div>
        <div className="bg-white/40 rounded-lg p-3">
          <h4 className="text-xs font-semibold text-stone-500 mb-1.5">
            路径信息
          </h4>
          <div className="space-y-2 text-xs text-stone-500">
            <div>
              <span className="text-stone-400">当前 URL：</span>
              <code className="bg-teal-50 px-1.5 rounded text-teal-700">
                /catch-all/optional{hasSegments ? `/${slug.join("/")}` : ""}
              </code>
            </div>
            <div>
              <span className="text-stone-400">段数量：</span>
              <span className="font-semibold text-teal-600">
                {hasSegments ? `${slug.length} 段` : "0 段（根路径）"}
              </span>
            </div>
            <div>
              <span className="text-stone-400">slug 类型：</span>
              <code className="bg-stone-100 px-1.5 rounded">
                {hasSegments ? "string[]" : "undefined"}
              </code>
            </div>
          </div>
        </div>
      </div>

      {/* 段列表 */}
      <div className="bg-white/40 rounded-lg p-3 mb-5">
        <h4 className="text-xs font-semibold text-stone-500 mb-2">
          各段详情
        </h4>
        {hasSegments ? (
          <div className="space-y-1.5">
            {slug.map((segment, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <span className="bg-teal-200/60 text-teal-700 px-2 py-0.5 rounded font-mono">
                  slug[{i}]
                </span>
                <span className="text-stone-300">=</span>
                <span className="text-stone-600 font-medium">
                  &quot;{segment}&quot;
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-xs text-amber-600 bg-amber-50/60 rounded-lg px-3 py-2">
            slug 为{" "}
            <code className="bg-amber-100/60 px-1 rounded">undefined</code>{" "}
            — 没有捕获到任何路径段
          </div>
        )}
      </div>

      {/* 根路径匹配说明 */}
      <div className="bg-green-50/40 border border-green-200 rounded-lg p-3 mb-5">
        <h4 className="text-xs font-semibold text-green-600 mb-1">
          可选 catch-all 的优势
        </h4>
        <p className="text-xs text-stone-500">
          与{" "}
          <code className="bg-emerald-50 px-1 rounded text-emerald-600">
            [...slug]
          </code>{" "}
          不同，
          <code className="bg-teal-50 px-1 rounded text-teal-600">
            [[...slug]]
          </code>{" "}
          <strong className="text-green-600">可以匹配根路径</strong>。访问{" "}
          <code className="bg-teal-50 px-1.5 rounded text-teal-600">
            /catch-all/optional
          </code>{" "}
          时，slug 为{" "}
          <code className="bg-stone-100 px-1 rounded">undefined</code>
          ，页面正常渲染而不是 404。这非常适合需要一个「默认视图」的场景。
        </p>
      </div>

      {/* 测试链接 */}
      <div>
        <h4 className="text-xs font-semibold text-stone-500 mb-2">
          试试不同深度的路径
        </h4>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/catch-all/optional"
            className="text-xs px-3 py-1.5 rounded-full border border-teal-200 bg-teal-50/40 text-teal-700 hover:bg-teal-100/60 transition-colors"
          >
            /optional（无段）
          </Link>
          <Link
            href="/catch-all/optional/x"
            className="text-xs px-3 py-1.5 rounded-full border border-teal-200 bg-teal-50/40 text-teal-700 hover:bg-teal-100/60 transition-colors"
          >
            /optional/x
          </Link>
          <Link
            href="/catch-all/optional/x/y"
            className="text-xs px-3 py-1.5 rounded-full border border-teal-200 bg-teal-50/40 text-teal-700 hover:bg-teal-100/60 transition-colors"
          >
            /optional/x/y
          </Link>
          <Link
            href="/catch-all/optional/x/y/z"
            className="text-xs px-3 py-1.5 rounded-full border border-teal-200 bg-teal-50/40 text-teal-700 hover:bg-teal-100/60 transition-colors"
          >
            /optional/x/y/z
          </Link>
        </div>
      </div>
    </div>
  );
}
