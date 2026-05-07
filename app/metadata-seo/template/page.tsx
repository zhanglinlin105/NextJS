import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Title Template 演示",
  // 最终生成的 <title> 会是: "Title Template 演示 | Next.js Demo"
  // 因为父 layout 定义了 template: "%s | Next.js Demo"
};

export default function TemplatePage() {
  return (
    <div className="space-y-6">
      {/* 标题 */}
      <div>
        <h2 className="text-xl font-semibold mb-2 text-stone-700">
          Title Template（标题模板）
        </h2>
        <p className="text-sm text-stone-500 leading-relaxed">
          使用{" "}
          <code className="bg-purple-100/60 px-1.5 rounded text-xs text-purple-700">
            title.template
          </code>{" "}
          可以为所有子页面的标题自动添加统一的前缀或后缀（如站点名称），无需在每个页面手动拼接。
        </p>
      </div>

      {/* 本页面设置 */}
      <div className="bg-purple-50/40 border border-purple-200 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-purple-700 mb-2">
          本页面的 Metadata
        </h3>
        <pre className="text-xs bg-stone-800 text-stone-300 rounded-lg p-3 overflow-x-auto">
{`// metadata-seo/template/page.tsx
export const metadata: Metadata = {
  title: "Title Template 演示",
  // 注意：这里只设置了简单字符串 title
};`}
        </pre>
      </div>

      {/* 合并过程可视化 */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          Template 合并过程
        </h3>
        <div className="space-y-3">
          {/* Step 1 */}
          <div className="flex items-start gap-3">
            <span className="bg-purple-400 text-white text-xs font-bold px-2 py-0.5 rounded shrink-0 mt-0.5">
              1
            </span>
            <div>
              <div className="text-xs font-semibold text-stone-600 mb-0.5">
                父 layout 定义模板
              </div>
              <code className="text-xs bg-purple-50 px-2 py-1 rounded text-purple-700">
                {`template: "%s | Next.js Demo"`}
              </code>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-start gap-3">
            <span className="bg-pink-400 text-white text-xs font-bold px-2 py-0.5 rounded shrink-0 mt-0.5">
              2
            </span>
            <div>
              <div className="text-xs font-semibold text-stone-600 mb-0.5">
                子页面定义标题
              </div>
              <code className="text-xs bg-pink-50 px-2 py-1 rounded text-pink-700">
                {`title: "Title Template 演示"`}
              </code>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex items-start gap-3">
            <span className="bg-fuchsia-400 text-white text-xs font-bold px-2 py-0.5 rounded shrink-0 mt-0.5">
              3
            </span>
            <div>
              <div className="text-xs font-semibold text-stone-600 mb-0.5">
                最终结果
              </div>
              <code className="text-xs bg-fuchsia-50 px-2 py-1 rounded text-fuchsia-700 font-semibold">
                {`<title>Title Template 演示 | Next.js Demo</title>`}
              </code>
            </div>
          </div>
        </div>
        <p className="text-xs text-stone-400 mt-3">
          模板中的{" "}
          <code className="bg-stone-100 px-1 rounded">%s</code>{" "}
          占位符会被子页面的 title 字符串替换。
          你可以打开浏览器标签页查看实际效果。
        </p>
      </div>

      {/* 搜索结果预览 */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          搜索引擎结果预览
        </h3>
        <div className="bg-white rounded-lg border border-stone-200 p-4 max-w-lg">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center text-[10px] text-purple-600 font-bold">
              N
            </div>
            <span className="text-xs text-stone-400">
              example.com &rsaquo; metadata-seo &rsaquo; template
            </span>
          </div>
          <h4 className="text-blue-700 text-base font-medium mb-1 hover:underline cursor-pointer">
            Title Template 演示 | Next.js Demo
          </h4>
          <p className="text-sm text-stone-500 leading-relaxed">
            使用 title.template 为所有子页面自动添加站点名称后缀的演示页面
          </p>
        </div>
      </div>

      {/* title 三种形式对比 */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          title 的三种形式对比
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-200">
                <th className="text-left py-2 pr-4 text-stone-500 font-medium">
                  形式
                </th>
                <th className="text-left py-2 px-4 text-stone-500 font-medium">
                  用法
                </th>
                <th className="text-left py-2 pl-4 text-stone-500 font-medium">
                  效果
                </th>
              </tr>
            </thead>
            <tbody className="text-xs text-stone-500">
              <tr className="border-b border-stone-100">
                <td className="py-2.5 pr-4">
                  <code className="bg-purple-50 px-1.5 rounded text-purple-600 font-semibold">
                    string
                  </code>
                </td>
                <td className="py-2.5 px-4">
                  <code>{`title: "About"`}</code>
                </td>
                <td className="py-2.5 pl-4">
                  应用 template &rarr;{" "}
                  <code className="text-fuchsia-600">{`"About | My Site"`}</code>
                </td>
              </tr>
              <tr className="border-b border-stone-100">
                <td className="py-2.5 pr-4">
                  <code className="bg-purple-50 px-1.5 rounded text-purple-600 font-semibold">
                    default
                  </code>
                </td>
                <td className="py-2.5 px-4">
                  <code>{`{ default: "Fallback" }`}</code>
                </td>
                <td className="py-2.5 pl-4">
                  子页面未定义 title 时使用此值
                </td>
              </tr>
              <tr className="border-b border-stone-100">
                <td className="py-2.5 pr-4">
                  <code className="bg-purple-50 px-1.5 rounded text-purple-600 font-semibold">
                    template
                  </code>
                </td>
                <td className="py-2.5 px-4">
                  <code>{`{ template: "%s | Site" }`}</code>
                </td>
                <td className="py-2.5 pl-4">
                  仅作用于<strong className="text-stone-600">子级</strong>路由段
                </td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4">
                  <code className="bg-purple-50 px-1.5 rounded text-purple-600 font-semibold">
                    absolute
                  </code>
                </td>
                <td className="py-2.5 px-4">
                  <code>{`{ absolute: "Fixed" }`}</code>
                </td>
                <td className="py-2.5 pl-4">
                  忽略所有父级 template &rarr;{" "}
                  <code className="text-fuchsia-600">{`"Fixed"`}</code>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 重要规则 */}
      <div className="bg-purple-50/40 border border-purple-200 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-purple-700 mb-2">
          Template 规则
        </h3>
        <ul className="text-xs text-stone-500 space-y-1.5">
          <li>
            <strong className="text-stone-600">仅作用于子级：</strong>
            template 只影响<strong className="text-stone-600">子路由段</strong>的 title，不影响定义它的那个 layout 自身
          </li>
          <li>
            <strong className="text-stone-600">需要 default：</strong>
            使用 template 时必须同时提供{" "}
            <code className="bg-stone-100 px-1 rounded">default</code>
            ，作为子页面未定义 title 时的回退
          </li>
          <li>
            <strong className="text-stone-600">page.js 中无效：</strong>
            在 page.js 中定义 template 没有意义，因为 page 不会有子路由段
          </li>
          <li>
            <strong className="text-stone-600">absolute 可跳过：</strong>
            子页面使用{" "}
            <code className="bg-stone-100 px-1 rounded">title.absolute</code>{" "}
            可以忽略父级 template
          </li>
        </ul>
      </div>

      {/* 典型使用场景 */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">
          典型使用场景
        </h3>
        <pre className="text-xs bg-stone-800 text-stone-300 rounded-lg p-4 overflow-x-auto leading-relaxed">
{`// app/layout.tsx — 根 layout 定义全站模板
export const metadata: Metadata = {
  title: {
    template: "%s | 我的网站",
    default: "我的网站",      // 首页标题
  },
};

// app/about/page.tsx
export const metadata = { title: "关于我们" };
// → <title>关于我们 | 我的网站</title>

// app/blog/page.tsx
export const metadata = { title: "博客" };
// → <title>博客 | 我的网站</title>

// app/special/page.tsx — 跳过 template
export const metadata = {
  title: { absolute: "特殊页面 - 独立标题" },
};
// → <title>特殊页面 - 独立标题</title>`}
        </pre>
      </div>

      {/* 返回链接 */}
      <div className="flex gap-3">
        <Link
          href="/metadata-seo"
          className="text-xs px-3 py-1.5 rounded-full border border-fuchsia-200 bg-fuchsia-50/40 text-fuchsia-700 hover:bg-fuchsia-100/60 transition-colors"
        >
          &larr; 静态 Metadata
        </Link>
        <Link
          href="/metadata-seo/dynamic/my-blog-post"
          className="text-xs px-3 py-1.5 rounded-full border border-pink-200 bg-pink-50/40 text-pink-700 hover:bg-pink-100/60 transition-colors"
        >
          动态 Metadata &rarr;
        </Link>
      </div>
    </div>
  );
}
