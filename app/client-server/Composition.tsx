"use client";

import { useState } from "react";

export default function Composition({ children }: { children: React.ReactNode }) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="border-l-4 border-blue-500 bg-blue-50/40 rounded-r-lg p-5">
      <div className="flex items-center gap-2 mb-3">
        <span className="bg-blue-500 text-white text-xs font-bold px-2 py-0.5 rounded">
          Client Component (Wrapper)
        </span>
        <span className="text-xs text-stone-400">
          Composition.tsx — 客户端组件通过 children 接收服务端组件
        </span>
      </div>

      <p className="text-sm text-stone-500 mb-4">
        这是一个客户端组件，它通过{" "}
        <code className="bg-blue-100 px-1.5 rounded text-xs">children</code> prop
        接收服务端组件作为子节点。这就是{" "}
        <strong className="text-stone-600">&quot;甜甜圈模式&quot; (Donut Pattern)</strong>。
      </p>

      {/* 交互控制 */}
      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="px-4 py-1.5 rounded-lg bg-blue-500 text-white text-sm hover:bg-blue-600 transition-colors cursor-pointer"
        >
          {isExpanded ? "折叠内容" : "展开内容"}
        </button>
        <span className="text-xs text-stone-400">
          客户端组件控制是否显示子节点（服务端组件）
        </span>
      </div>

      {/* 子节点（Server Component 通过 children 传入） */}
      {isExpanded && (
        <div className="border-2 border-dashed border-blue-300 rounded-lg p-4 bg-white/30">
          <p className="text-xs text-blue-500 mb-3 font-semibold">
            以下内容通过 children 传入（服务端组件）
          </p>
          {children}
        </div>
      )}

      {!isExpanded && (
        <div className="border-2 border-dashed border-blue-300 rounded-lg p-4 bg-white/30 text-center">
          <p className="text-sm text-stone-400">子节点已折叠，点击「展开内容」查看</p>
        </div>
      )}
    </div>
  );
}
