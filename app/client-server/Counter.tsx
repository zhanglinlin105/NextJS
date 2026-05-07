"use client";

import { useState, useEffect } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return (
    <div className="border-l-4 border-orange-400 bg-orange-50/40 rounded-r-lg p-5">
      <div className="flex items-center gap-2 mb-3">
        <span className="bg-orange-400 text-white text-xs font-bold px-2 py-0.5 rounded">
          Client Component
        </span>
        <span className="text-xs text-stone-400">
          Counter.tsx — 使用了 &quot;use client&quot; 指令
        </span>
      </div>

      <p className="text-sm text-stone-600 font-semibold mb-1">
        这是客户端组件
      </p>
      <p className="text-sm text-stone-500 mb-4">
        客户端组件可以使用 <code className="bg-orange-100 px-1.5 rounded text-xs">useState</code>、
        <code className="bg-orange-100 px-1.5 rounded text-xs">useEffect</code> 等 React Hooks，
        能够响应用户交互。
      </p>

      {/* 交互式计数器 */}
      <div className="bg-white/60 rounded-lg p-4 mb-4">
        <h4 className="text-sm font-semibold text-stone-600 mb-3">交互式计数器</h4>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setCount((c) => c - 1)}
            className="w-9 h-9 rounded-lg bg-orange-400 text-white font-bold text-lg hover:bg-orange-500 transition-colors cursor-pointer"
          >
            -
          </button>
          <span className="text-2xl font-bold text-stone-700 min-w-[3ch] text-center">
            {count}
          </span>
          <button
            onClick={() => setCount((c) => c + 1)}
            className="w-9 h-9 rounded-lg bg-orange-400 text-white font-bold text-lg hover:bg-orange-500 transition-colors cursor-pointer"
          >
            +
          </button>
          <button
            onClick={() => setCount(0)}
            className="ml-2 px-3 py-1.5 rounded-lg bg-stone-200 text-stone-500 text-sm hover:bg-stone-300 transition-colors cursor-pointer"
          >
            重置
          </button>
        </div>
      </div>

      {/* Hooks 信息 */}
      <div className="bg-white/60 rounded-lg p-4">
        <h4 className="text-sm font-semibold text-stone-600 mb-2">Hooks 状态</h4>
        <ul className="text-sm text-stone-500 space-y-1.5">
          <li>
            <code className="bg-orange-100 px-1 rounded text-xs">useState</code>
            {" "}当前值：<strong className="text-stone-700">{count}</strong>
          </li>
          <li>
            <code className="bg-orange-100 px-1 rounded text-xs">useEffect</code>
            {" "}已在客户端执行：
            <strong className={hydrated ? "text-green-600" : "text-stone-400"}>
              {hydrated ? "是 (hydrated)" : "否 (SSR)"}
            </strong>
          </li>
        </ul>
      </div>

      {/* 代码示例 */}
      <div className="mt-4">
        <h4 className="text-sm font-semibold text-stone-600 mb-2">关键代码</h4>
        <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`"use client";  // 必须在文件顶部声明

import { useState, useEffect } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);    // 状态管理
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {        // 副作用 Hook
    setHydrated(true);     // 仅在客户端执行
  }, []);

  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}`}
        </pre>
      </div>
    </div>
  );
}
