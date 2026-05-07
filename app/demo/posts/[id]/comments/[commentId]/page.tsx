import Link from "next/link";
import { notFound } from "next/navigation";

const COMMENTS: Record<string, Record<string, { author: string; text: string }>> = {
  "1": {
    c1: { author: "Alice", text: "Layout 的状态保持真的很方便，不用担心导航时丢失数据！" },
    c2: { author: "Bob", text: "请问 layout 可以是异步的吗？可以在 layout 里 fetch 数据吗？" },
    c3: { author: "Charlie", text: "可以的！layout 支持 async/await，可以直接 fetch。" },
  },
  "2": {
    c1: { author: "David", text: "Template 每次导航重新挂载，适合做进入动画。" },
    c2: { author: "Eve", text: "终于搞懂 template 和 layout 的区别了。" },
  },
  "999": {
    c1: { author: "Frank", text: "动态路由太灵活了！" },
  },
};

export default async function CommentPage({
  params,
}: {
  params: Promise<{ id: string; commentId: string }>;
}) {
  const { id, commentId } = await params;
  const postComments = COMMENTS[id];
  const comment = postComments?.[commentId];

  if (!comment) {
    notFound();
  }

  const allComments = postComments ? Object.entries(postComments) : [];

  return (
    <div className="border-2 border-amber-200 rounded-lg p-4 bg-amber-50/20">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-amber-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          page.tsx
        </span>
        <span className="text-xs text-stone-400">
          /demo/posts/[id]/comments/[commentId]/page.tsx
        </span>
      </div>

      <h2 className="text-lg font-semibold mb-2 text-stone-700">
        动态路由嵌套
      </h2>
      <p className="text-sm text-stone-500 mb-4">
        本页面的 URL 包含<strong className="text-stone-600">两个动态参数</strong>：
        <code className="bg-stone-200/60 px-1 rounded text-xs mx-1">id=&quot;{id}&quot;</code>
        和
        <code className="bg-stone-200/60 px-1 rounded text-xs mx-1">commentId=&quot;{commentId}&quot;</code>
      </p>

      <div className="bg-white/40 rounded-lg p-4 mb-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">当前评论</h3>
        <div className="bg-amber-50/50 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium text-stone-700">{comment.author}</span>
            <span className="text-xs text-stone-400">#{commentId}</span>
          </div>
          <p className="text-sm text-stone-500">{comment.text}</p>
        </div>
      </div>

      <div className="bg-white/40 rounded-lg p-4 mb-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">路由结构</h3>
        <pre className="text-xs text-stone-500 leading-relaxed">
{`/demo/posts/[id]/comments/[commentId]/page.tsx

URL:    /demo/posts/${id}/comments/${commentId}
params: { id: "${id}", commentId: "${commentId}" }

嵌套的动态段可以捕获多级参数，
子路由通过 params 同时获取所有父级的动态参数。`}
        </pre>
      </div>

      <div className="mb-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">该文章的所有评论</h3>
        <div className="flex flex-wrap gap-2">
          {allComments.map(([cId, c]) => (
            <Link
              key={cId}
              href={`/demo/posts/${id}/comments/${cId}`}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                cId === commentId
                  ? "border-amber-300 bg-amber-100/60 text-amber-600"
                  : "border-stone-200/60 bg-white/50 text-stone-500 hover:border-amber-300 hover:text-amber-600"
              }`}
            >
              {c.author}: {c.text.slice(0, 12)}...
            </Link>
          ))}
        </div>
      </div>

      <Link
        href={`/demo/posts/${id}`}
        className="inline-block px-4 py-2 bg-stone-100 text-stone-600 text-sm rounded-lg hover:bg-stone-200 transition-colors"
      >
        ← 返回文章 #{id}
      </Link>
    </div>
  );
}
