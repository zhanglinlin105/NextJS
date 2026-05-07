import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";

// 模拟文章数据
const ARTICLES: Record<string, { title: string; description: string; author: string; date: string }> = {
  "my-blog-post": {
    title: "我的第一篇博客",
    description: "这是一篇关于 Next.js Metadata API 的详细介绍文章",
    author: "张三",
    date: "2024-01-15",
  },
  "nextjs-seo-guide": {
    title: "Next.js SEO 完全指南",
    description: "从零开始学习如何在 Next.js 应用中实现搜索引擎优化",
    author: "李四",
    date: "2024-02-20",
  },
  "react-server-components": {
    title: "React Server Components 深度解析",
    description: "深入理解 RSC 的工作原理、使用场景和最佳实践",
    author: "王五",
    date: "2024-03-10",
  },
};

type Props = {
  params: Promise<{ slug: string }>;
};

// 动态生成 Metadata — params 是 Promise，必须 await
export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { slug } = await params;

  const article = ARTICLES[slug];

  // 获取父级 metadata（演示 parent 合并）
  const parentMetadata = await parent;
  const previousImages = parentMetadata.openGraph?.images || [];

  if (!article) {
    return {
      title: `未找到文章: ${slug}`,
      description: `没有找到 slug 为 "${slug}" 的文章`,
    };
  }

  return {
    title: article.title,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      authors: [article.author],
      publishedTime: article.date,
      images: [`/og/${slug}.png`, ...previousImages],
    },
  };
}

export default async function DynamicMetadataPage({ params }: Props) {
  const { slug } = await params;
  const article = ARTICLES[slug];

  return (
    <div className="space-y-6">
      {/* 标题 */}
      <div>
        <h2 className="text-xl font-semibold mb-2 text-stone-700">
          动态 Metadata（generateMetadata）
        </h2>
        <p className="text-sm text-stone-500 leading-relaxed">
          使用{" "}
          <code className="bg-fuchsia-100/60 px-1.5 rounded text-xs text-fuchsia-700">
            generateMetadata
          </code>{" "}
          函数根据路由参数、外部数据等动态生成元数据。这对于博客文章、产品详情等需要独立
          SEO 信息的页面非常有用。
        </p>
      </div>

      {/* Next.js 16 提醒 */}
      <div className="bg-fuchsia-50/40 border border-fuchsia-200 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-fuchsia-700 mb-2">
          Next.js 16 重要变更：params 是 Promise
        </h3>
        <p className="text-xs text-stone-500 mb-2">
          在 Next.js 16 中，{" "}
          <code className="bg-fuchsia-100/60 px-1 rounded">params</code> 和{" "}
          <code className="bg-fuchsia-100/60 px-1 rounded">searchParams</code>{" "}
          都是{" "}
          <strong className="text-stone-600">Promise</strong>
          ，在 generateMetadata 中必须使用{" "}
          <code className="bg-fuchsia-100/60 px-1 rounded">await</code> 来获取值：
        </p>
        <pre className="text-xs bg-stone-800 text-stone-300 rounded-lg p-3 overflow-x-auto">
{`type Props = {
  params: Promise<{ slug: string }>;  // Promise!
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;      // 必须 await
  // ...
}`}
        </pre>
      </div>

      {/* 当前路由参数 */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">
          当前路由参数
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <h4 className="text-xs font-semibold text-stone-500 mb-1.5">
              params（await 后）
            </h4>
            <pre className="text-xs bg-stone-800 text-stone-300 rounded-lg p-3 overflow-x-auto">
{JSON.stringify({ slug }, null, 2)}
            </pre>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-stone-500 mb-1.5">
              生成的 Metadata
            </h4>
            <pre className="text-xs bg-stone-800 text-stone-300 rounded-lg p-3 overflow-x-auto">
{JSON.stringify(
  article
    ? {
        title: article.title,
        description: article.description,
        "openGraph.type": "article",
        "openGraph.authors": [article.author],
      }
    : { title: `未找到文章: ${slug}` },
  null,
  2
)}
            </pre>
          </div>
        </div>
      </div>

      {/* 文章内容或 404 提示 */}
      {article ? (
        <div className="bg-pink-50/30 border border-pink-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-pink-400 text-white text-xs font-bold px-2 py-0.5 rounded">
              article
            </span>
            <span className="text-xs text-stone-400">
              模拟文章数据（slug: {slug}）
            </span>
          </div>
          <h3 className="text-lg font-semibold text-stone-700 mb-1">
            {article.title}
          </h3>
          <p className="text-sm text-stone-500 mb-2">{article.description}</p>
          <div className="flex items-center gap-3 text-xs text-stone-400">
            <span>作者：{article.author}</span>
            <span>日期：{article.date}</span>
          </div>
        </div>
      ) : (
        <div className="bg-red-50/40 border border-red-200 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-red-500 mb-1">
            未找到文章
          </h3>
          <p className="text-xs text-stone-500">
            slug <code className="bg-red-50 px-1.5 rounded text-red-500">{slug}</code>{" "}
            不在模拟数据中。请尝试下方的链接来查看不同的动态 Metadata。
          </p>
        </div>
      )}

      {/* 模拟搜索结果预览 */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          搜索引擎结果预览（模拟 Google）
        </h3>
        <div className="bg-white rounded-lg border border-stone-200 p-4 max-w-lg">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-5 h-5 rounded-full bg-fuchsia-100 flex items-center justify-center text-[10px] text-fuchsia-600 font-bold">
              N
            </div>
            <span className="text-xs text-stone-400">
              example.com &rsaquo; metadata-seo &rsaquo; dynamic &rsaquo; {slug}
            </span>
          </div>
          <h4 className="text-blue-700 text-base font-medium mb-1 hover:underline cursor-pointer">
            {article ? article.title : `未找到文章: ${slug}`}
          </h4>
          <p className="text-sm text-stone-500 leading-relaxed">
            {article
              ? article.description
              : `没有找到 slug 为 "${slug}" 的文章`}
          </p>
        </div>
      </div>

      {/* 模拟社交卡片 */}
      {article && (
        <div className="bg-white/40 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-stone-600 mb-3">
            社交媒体分享预览（Open Graph Card）
          </h3>
          <div className="max-w-sm rounded-lg overflow-hidden border border-stone-200 bg-white">
            <div className="bg-gradient-to-br from-pink-400 via-fuchsia-400 to-purple-500 h-36 flex items-center justify-center px-4">
              <div className="text-white text-center">
                <div className="text-xl font-bold mb-0.5">{article.title}</div>
                <div className="text-xs opacity-80">by {article.author} | {article.date}</div>
              </div>
            </div>
            <div className="p-3">
              <div className="text-xs text-stone-400 mb-0.5 uppercase">
                example.com
              </div>
              <h4 className="text-sm font-semibold text-stone-700 mb-0.5">
                {article.title}
              </h4>
              <p className="text-xs text-stone-500">{article.description}</p>
            </div>
          </div>
        </div>
      )}

      {/* generateMetadata 完整代码 */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">
          完整代码示例
        </h3>
        <pre className="text-xs bg-stone-800 text-stone-300 rounded-lg p-4 overflow-x-auto leading-relaxed">
{`import type { Metadata, ResolvingMetadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata   // 父级 metadata（可选参数）
): Promise<Metadata> {
  // 1. await params 获取路由参数
  const { slug } = await params;

  // 2. 根据参数获取数据（fetch / 数据库查询等）
  const article = await getArticle(slug);

  // 3. 访问父级 metadata（实现合并而非替换）
  const parentMetadata = await parent;
  const previousImages = parentMetadata.openGraph?.images || [];

  // 4. 返回 Metadata 对象
  return {
    title: article.title,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      authors: [article.author],
      // 合并父级的 OG images
      images: [\`/og/\${slug}.png\`, ...previousImages],
    },
  };
}`}
        </pre>
      </div>

      {/* parent metadata 合并说明 */}
      <div className="bg-purple-50/30 border border-purple-200 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-purple-700 mb-2">
          父级 Metadata 合并（Parent Merging）
        </h3>
        <p className="text-xs text-stone-500 mb-3">
          generateMetadata 的第二个参数{" "}
          <code className="bg-purple-100/60 px-1 rounded text-purple-600">
            parent
          </code>{" "}
          是一个 Promise，resolve 后可以获取父路由段的 metadata。
          这允许你<strong className="text-stone-600">扩展</strong>而不是<strong className="text-stone-600">替换</strong>父级的元数据。
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <h4 className="text-xs font-semibold text-red-500 mb-1.5">
              替换（默认行为）
            </h4>
            <pre className="text-xs bg-stone-800 text-stone-300 rounded-lg p-3 overflow-x-auto">
{`// 子级的 openGraph.images
// 会完全替换父级的
return {
  openGraph: {
    images: ["/new.png"],
  },
};`}
            </pre>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-green-600 mb-1.5">
              合并（使用 parent）
            </h4>
            <pre className="text-xs bg-stone-800 text-stone-300 rounded-lg p-3 overflow-x-auto">
{`const prev = (await parent)
  .openGraph?.images || [];
return {
  openGraph: {
    images: ["/new.png", ...prev],
  },
};`}
            </pre>
          </div>
        </div>
      </div>

      {/* 测试不同 slug */}
      <div>
        <h3 className="text-sm font-semibold text-stone-600 mb-2">
          试试不同的文章（不同 slug 生成不同 Metadata）
        </h3>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/metadata-seo/dynamic/my-blog-post"
            className="text-xs px-3 py-1.5 rounded-full border border-pink-200 bg-pink-50/40 text-pink-700 hover:bg-pink-100/60 transition-colors"
          >
            /dynamic/my-blog-post
          </Link>
          <Link
            href="/metadata-seo/dynamic/nextjs-seo-guide"
            className="text-xs px-3 py-1.5 rounded-full border border-pink-200 bg-pink-50/40 text-pink-700 hover:bg-pink-100/60 transition-colors"
          >
            /dynamic/nextjs-seo-guide
          </Link>
          <Link
            href="/metadata-seo/dynamic/react-server-components"
            className="text-xs px-3 py-1.5 rounded-full border border-pink-200 bg-pink-50/40 text-pink-700 hover:bg-pink-100/60 transition-colors"
          >
            /dynamic/react-server-components
          </Link>
          <Link
            href="/metadata-seo/dynamic/unknown-slug"
            className="text-xs px-3 py-1.5 rounded-full border border-red-200 bg-red-50/40 text-red-600 hover:bg-red-100/60 transition-colors"
          >
            /dynamic/unknown-slug（不存在）
          </Link>
        </div>
      </div>
    </div>
  );
}
