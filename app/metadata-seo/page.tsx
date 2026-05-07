import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Metadata & SEO 演示 - 静态元数据",
  description:
    "学习如何在 Next.js 中使用静态 metadata 对象配置页面标题、描述、Open Graph 等 SEO 信息",
  keywords: ["Next.js", "Metadata", "SEO", "Open Graph", "React"],
  openGraph: {
    title: "Metadata & SEO 演示",
    description: "Next.js App Router 中的 Metadata API 完全指南",
    type: "website",
    siteName: "Next.js Demo",
    locale: "zh_CN",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function StaticMetadataPage() {
  return (
    <div className="space-y-6">
      {/* 标题 */}
      <div>
        <h2 className="text-xl font-semibold mb-2 text-stone-700">
          静态 Metadata（元数据）
        </h2>
        <p className="text-sm text-stone-500 leading-relaxed">
          通过导出一个{" "}
          <code className="bg-fuchsia-100/60 px-1.5 rounded text-xs text-fuchsia-700">
            metadata
          </code>{" "}
          对象来为页面设置静态元数据。Next.js 会自动将这些信息转换为{" "}
          <code className="bg-fuchsia-100/60 px-1.5 rounded text-xs text-fuchsia-700">
            {"<head>"}
          </code>{" "}
          标签，用于搜索引擎优化（SEO）和社交媒体分享。
        </p>
      </div>

      {/* 当前页面的 metadata 展示 */}
      <div className="bg-fuchsia-50/40 border border-fuchsia-200 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-fuchsia-700 mb-2">
          本页面设置的 Metadata
        </h3>
        <p className="text-xs text-stone-500 mb-3">
          下面是本页面通过{" "}
          <code className="bg-fuchsia-100/60 px-1 rounded">
            export const metadata
          </code>{" "}
          导出的元数据。你可以打开浏览器开发者工具查看{" "}
          <code className="bg-stone-100 px-1 rounded">{"<head>"}</code>{" "}
          标签来验证。
        </p>
        <pre className="text-xs bg-stone-800 text-stone-300 rounded-lg p-4 overflow-x-auto leading-relaxed">
{`import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Metadata & SEO 演示 - 静态元数据",
  description: "学习如何在 Next.js 中使用静态 metadata 对象...",
  keywords: ["Next.js", "Metadata", "SEO", "Open Graph", "React"],
  openGraph: {
    title: "Metadata & SEO 演示",
    description: "Next.js App Router 中的 Metadata API 完全指南",
    type: "website",
    siteName: "Next.js Demo",
    locale: "zh_CN",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};`}
        </pre>
      </div>

      {/* Metadata 字段详解 */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          Metadata API 常用字段
        </h3>
        <div className="space-y-3">
          {/* title */}
          <div className="border-l-4 border-fuchsia-300 pl-3">
            <h4 className="text-sm font-semibold text-fuchsia-700 mb-1">
              title
            </h4>
            <p className="text-xs text-stone-500 mb-1.5">
              页面标题，显示在浏览器标签栏和搜索结果中。支持三种形式：
            </p>
            <div className="space-y-1 text-xs text-stone-500">
              <div className="flex items-start gap-2">
                <code className="bg-fuchsia-50 px-1.5 rounded text-fuchsia-600 shrink-0">
                  string
                </code>
                <span>直接设置标题，如 {`title: "首页"`}</span>
              </div>
              <div className="flex items-start gap-2">
                <code className="bg-fuchsia-50 px-1.5 rounded text-fuchsia-600 shrink-0">
                  template
                </code>
                <span>
                  模板模式，为子路由添加前后缀，如{" "}
                  {`{ template: "%s | My Site" }`}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <code className="bg-fuchsia-50 px-1.5 rounded text-fuchsia-600 shrink-0">
                  default
                </code>
                <span>子路由未定义 title 时的回退标题</span>
              </div>
            </div>
          </div>

          {/* description */}
          <div className="border-l-4 border-pink-300 pl-3">
            <h4 className="text-sm font-semibold text-pink-700 mb-1">
              description
            </h4>
            <p className="text-xs text-stone-500">
              页面描述，显示在搜索结果的标题下方。建议 50-160
              个字符，简明描述页面内容。
            </p>
          </div>

          {/* keywords */}
          <div className="border-l-4 border-rose-300 pl-3">
            <h4 className="text-sm font-semibold text-rose-700 mb-1">
              keywords
            </h4>
            <p className="text-xs text-stone-500">
              关键词数组。虽然现代搜索引擎对 keywords
              权重较低，但仍建议设置，如{" "}
              <code className="bg-stone-100 px-1 rounded">
                {`["Next.js", "React"]`}
              </code>
              。
            </p>
          </div>

          {/* openGraph */}
          <div className="border-l-4 border-purple-300 pl-3">
            <h4 className="text-sm font-semibold text-purple-700 mb-1">
              openGraph
            </h4>
            <p className="text-xs text-stone-500 mb-1.5">
              Open Graph 协议配置，控制页面在社交媒体（微信、微博、Twitter、Facebook）分享时的展示样式。
            </p>
            <div className="text-xs text-stone-500 space-y-0.5">
              <div>
                <code className="bg-purple-50 px-1 rounded text-purple-600">
                  title
                </code>{" "}
                — 分享标题
              </div>
              <div>
                <code className="bg-purple-50 px-1 rounded text-purple-600">
                  description
                </code>{" "}
                — 分享描述
              </div>
              <div>
                <code className="bg-purple-50 px-1 rounded text-purple-600">
                  images
                </code>{" "}
                — 分享预览图（建议 1200x630）
              </div>
              <div>
                <code className="bg-purple-50 px-1 rounded text-purple-600">
                  type
                </code>{" "}
                — 内容类型（website / article / ...）
              </div>
              <div>
                <code className="bg-purple-50 px-1 rounded text-purple-600">
                  siteName
                </code>{" "}
                — 站点名称
              </div>
            </div>
          </div>

          {/* robots */}
          <div className="border-l-4 border-amber-300 pl-3">
            <h4 className="text-sm font-semibold text-amber-700 mb-1">
              robots
            </h4>
            <p className="text-xs text-stone-500">
              控制搜索引擎的爬虫行为。{" "}
              <code className="bg-stone-100 px-1 rounded">index</code>{" "}
              控制是否索引页面，{" "}
              <code className="bg-stone-100 px-1 rounded">follow</code>{" "}
              控制是否跟踪页面上的链接。
            </p>
          </div>

          {/* icons */}
          <div className="border-l-4 border-teal-300 pl-3">
            <h4 className="text-sm font-semibold text-teal-700 mb-1">
              icons
            </h4>
            <p className="text-xs text-stone-500">
              网站图标配置，支持 favicon、apple-touch-icon 等。也可以通过在{" "}
              <code className="bg-stone-100 px-1 rounded">app/</code>{" "}
              目录放置 favicon.ico 文件来自动设置。
            </p>
          </div>
        </div>
      </div>

      {/* 模拟搜索结果预览 */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          搜索引擎结果预览（模拟 Google）
        </h3>
        <p className="text-xs text-stone-400 mb-3">
          Metadata 的 title 和 description 决定了页面在搜索结果中的展示方式：
        </p>
        <div className="bg-white rounded-lg border border-stone-200 p-4 max-w-lg">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-5 h-5 rounded-full bg-fuchsia-100 flex items-center justify-center text-[10px] text-fuchsia-600 font-bold">
              N
            </div>
            <span className="text-xs text-stone-400">
              example.com &rsaquo; metadata-seo
            </span>
          </div>
          <h4 className="text-blue-700 text-base font-medium mb-1 hover:underline cursor-pointer">
            Metadata & SEO 演示 - 静态元数据
          </h4>
          <p className="text-sm text-stone-500 leading-relaxed">
            学习如何在 Next.js 中使用静态 metadata
            对象配置页面标题、描述、Open Graph 等 SEO 信息
          </p>
        </div>
      </div>

      {/* 模拟社交媒体卡片预览 */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          社交媒体分享预览（模拟 Open Graph Card）
        </h3>
        <p className="text-xs text-stone-400 mb-3">
          openGraph 配置决定了页面在社交媒体（微信、Twitter
          等）分享时的卡片样式：
        </p>
        <div className="max-w-sm rounded-lg overflow-hidden border border-stone-200 bg-white">
          <div className="bg-gradient-to-br from-fuchsia-400 via-pink-400 to-purple-500 h-40 flex items-center justify-center">
            <div className="text-white text-center">
              <div className="text-2xl font-bold mb-1">Next.js Demo</div>
              <div className="text-sm opacity-80">Metadata & SEO</div>
            </div>
          </div>
          <div className="p-3">
            <div className="text-xs text-stone-400 mb-0.5 uppercase">
              example.com
            </div>
            <h4 className="text-sm font-semibold text-stone-700 mb-0.5">
              Metadata & SEO 演示
            </h4>
            <p className="text-xs text-stone-500">
              Next.js App Router 中的 Metadata API 完全指南
            </p>
          </div>
        </div>
      </div>

      {/* 生成的 HTML head 标签 */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">
          生成的 {"<head>"} 标签
        </h3>
        <p className="text-xs text-stone-400 mb-3">
          Next.js 会将 metadata 对象自动转换为以下 HTML 标签：
        </p>
        <pre className="text-xs bg-stone-800 text-stone-300 rounded-lg p-4 overflow-x-auto leading-relaxed">
{`<head>
  <title>Metadata & SEO 演示 - 静态元数据</title>
  <meta name="description"
    content="学习如何在 Next.js 中使用静态 metadata 对象..." />
  <meta name="keywords" content="Next.js,Metadata,SEO,Open Graph,React" />

  <!-- Open Graph -->
  <meta property="og:title" content="Metadata & SEO 演示" />
  <meta property="og:description"
    content="Next.js App Router 中的 Metadata API 完全指南" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Next.js Demo" />
  <meta property="og:locale" content="zh_CN" />

  <!-- Robots -->
  <meta name="robots" content="index, follow" />
  <meta name="googlebot" content="index, follow" />
</head>`}
        </pre>
      </div>

      {/* 重要规则 */}
      <div className="bg-fuchsia-50/40 border border-fuchsia-200 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-fuchsia-700 mb-2">
          重要规则
        </h3>
        <ul className="text-xs text-stone-500 space-y-1.5">
          <li>
            <strong className="text-stone-600">仅服务端组件：</strong>
            metadata 对象和 generateMetadata 函数只能在 Server Component 中导出
          </li>
          <li>
            <strong className="text-stone-600">二选一：</strong>
            同一个路由段不能同时导出 metadata 对象和 generateMetadata 函数
          </li>
          <li>
            <strong className="text-stone-600">自动合并：</strong>
            子路由的 metadata 会与父路由的 metadata 合并（浅合并），子级优先
          </li>
          <li>
            <strong className="text-stone-600">文件优先：</strong>
            文件形式的 metadata（如 favicon.ico、opengraph-image.jpg）优先级高于对象形式
          </li>
        </ul>
      </div>

      {/* 下一步 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/metadata-seo/dynamic/my-blog-post"
          className="block bg-pink-50/30 border border-pink-200 rounded-lg p-4 hover:bg-pink-50/60 transition-colors"
        >
          <h3 className="text-sm font-semibold text-pink-600 mb-1">
            动态 Metadata &rarr;
          </h3>
          <p className="text-xs text-stone-500">
            使用 generateMetadata 函数根据路由参数动态生成元数据
          </p>
        </Link>
        <Link
          href="/metadata-seo/template"
          className="block bg-purple-50/30 border border-purple-200 rounded-lg p-4 hover:bg-purple-50/60 transition-colors"
        >
          <h3 className="text-sm font-semibold text-purple-600 mb-1">
            Title Template &rarr;
          </h3>
          <p className="text-xs text-stone-500">
            使用 title.template 为所有子页面自动添加站点名称后缀
          </p>
        </Link>
      </div>
    </div>
  );
}
