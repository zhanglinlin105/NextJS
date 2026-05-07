"use client";

import Link from "next/link";

export default function PostError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="border-2 border-rose-200 rounded-lg p-6 bg-rose-50/30">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-rose-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          error.tsx
        </span>
        <span className="text-xs text-stone-400">
          /demo/posts/[id]/error.tsx — 嵌套错误边界
        </span>
      </div>
      <div className="bg-rose-50/50 rounded-lg p-4">
        <h3 className="text-rose-600 font-semibold mb-2">文章加载出错了</h3>
        <p className="text-rose-500 text-sm mb-1 font-mono">
          {error.message}
        </p>
        <p className="text-stone-400 text-xs mb-4">
          这个错误被 /demo/posts/[id]/error.tsx 捕获，
          不会影响上层的 layout 和 template
        </p>
        <div className="flex gap-2">
          <button
            onClick={reset}
            className="px-4 py-2 bg-rose-400 text-white text-sm rounded-lg hover:bg-rose-500 transition-colors"
          >
            重试
          </button>
          <Link
            href="/demo"
            className="px-4 py-2 bg-stone-100 text-stone-600 text-sm rounded-lg hover:bg-stone-200 transition-colors"
          >
            返回 Demo
          </Link>
        </div>
      </div>
    </div>
  );
}
