import Link from "next/link";
import AsyncClientDemo from "./AsyncClientDemo";

// 演示：Server Component 可以是 async
async function SlowDataComponent() {
  await new Promise((resolve) => setTimeout(resolve, 100));
  const now = new Date().toLocaleTimeString("zh-CN", { timeZone: "Asia/Shanghai" });

  return (
    <div className="bg-green-50/50 border border-green-200 rounded-lg p-3">
      <p className="text-xs text-green-600 font-semibold mb-1">
        我是 async Server Component
      </p>
      <p className="text-xs text-stone-500">
        服务端获取时间: <strong className="text-green-700">{now}</strong>（模拟了 100ms 延迟）
      </p>
    </div>
  );
}

export default function AsyncBoundaryPage() {
  return (
    <div className="py-8 px-6">
      <h1 className="text-3xl font-bold mb-2 text-stone-700">
        async 限制与 &quot;use client&quot; 边界
      </h1>
      <p className="text-stone-400 mb-8">
        两个最容易困惑的概念：为什么 Client Component 不能 async？&quot;use client&quot; 的边界到底影响了什么？
      </p>

      {/* ============================================================ */}
      {/* Part 1: 为什么 Client Component 不能 async */}
      {/* ============================================================ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-stone-700 border-b border-stone-200/60 pb-2">
          Part 1：为什么 Client Component 不能是 async？
        </h2>

        {/* 现象 */}
        <div className="bg-red-50/60 border border-red-200 rounded-xl p-5 mb-6">
          <p className="text-sm text-red-600 font-bold mb-2">
            如果你尝试写 async Client Component...
          </p>
          <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`"use client";

// ❌ 这会报错！
export default async function MyClientComponent() {
  const data = await fetch("/api/data").then(r => r.json());
  return <p>{data.message}</p>;
}

// 错误信息类似：
// Error: async/await is not yet supported in Client Components,
// only Server Components.`}
          </pre>
        </div>

        {/* 根本原因 */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4 text-stone-600">根本原因</h3>
          <div className="space-y-3">
            <div className="border-l-4 border-blue-400 bg-blue-50/30 rounded-r-lg p-4">
              <p className="text-sm text-stone-600 font-semibold mb-2">
                1. React 的渲染模型不同
              </p>
              <p className="text-xs text-stone-500 leading-relaxed">
                <strong>Server Component</strong> 只在服务端执行一次，产出 HTML/RSC Payload。
                它是"一次性"的——执行完 async 函数就结束了，不需要重新运行。
              </p>
              <p className="text-xs text-stone-500 leading-relaxed mt-1">
                <strong>Client Component</strong> 在浏览器中运行，需要<strong>多次重新渲染</strong>
                （当 state 变化、props 更新时）。每次 re-render 都要调用组件函数。
                如果组件是 async 的，每次 re-render 都意味着要等待异步操作完成，
                React 无法同步地计算出 UI 该如何更新。
              </p>
            </div>
            <div className="border-l-4 border-blue-400 bg-blue-50/30 rounded-r-lg p-4">
              <p className="text-sm text-stone-600 font-semibold mb-2">
                2. Hooks 要求同步执行
              </p>
              <p className="text-xs text-stone-500 leading-relaxed">
                React 的 Hooks 规则要求在每次渲染中以<strong>完全相同的顺序、同步地</strong>调用所有 Hooks。
                如果组件是 async 的，Hooks 的调用顺序可能因为 await 的时机不同而混乱，
                破坏 React 内部的 Hooks 链表结构。
              </p>
            </div>
            <div className="border-l-4 border-blue-400 bg-blue-50/30 rounded-r-lg p-4">
              <p className="text-sm text-stone-600 font-semibold mb-2">
                3. 流式渲染 (Streaming) 只在服务端可用
              </p>
              <p className="text-xs text-stone-500 leading-relaxed">
                async Server Component 能"暂停"渲染、等待数据、然后"继续"，
                这依赖服务端的流式 HTTP 响应（chunked transfer）。
                浏览器中的 React 运行时不具备这种"暂停-恢复"的流式能力。
              </p>
            </div>
          </div>
        </div>

        {/* 对比图 */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-stone-600 mb-3">渲染流程对比</h3>
          <pre className="bg-stone-800 text-stone-300 rounded-xl p-4 text-xs overflow-x-auto leading-relaxed">
{`Server Component (async ✅)
────────────────────────────────────────────
请求到达 → 执行 async 函数 → await 数据 → 生成 HTML → 流式发送
              只执行一次，无需 re-render
              ↓
              用户看到完整的页面

Client Component (async ❌)
────────────────────────────────────────────
浏览器加载 JS → 执行组件函数 → 得到 VNode → 渲染到 DOM
                    ↑
                 state 更新 → 重新执行组件函数 → 对比 VNode → 更新 DOM
                    ↑
                 props 更新 → 重新执行组件函数 → ...

              需要反复执行，每次都必须同步返回 JSX
              如果 async，React 无法知道"何时完成"`}
          </pre>
        </div>

        {/* 替代方案 */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4 text-stone-600">
            Client Component 中如何异步获取数据？
          </h3>
          <div className="space-y-4">
            {/* 方案 1 */}
            <div className="border-2 border-emerald-200 rounded-xl p-4 bg-emerald-50/20">
              <p className="text-sm font-semibold text-emerald-700 mb-2">
                方案 1：useEffect + useState（传统方式）
              </p>
              <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`"use client";
import { useState, useEffect } from "react";

export default function MyComponent() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/data")
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false); });
  }, []);

  if (loading) return <p>加载中...</p>;
  return <p>{data.message}</p>;
}`}
              </pre>
            </div>

            {/* 方案 2 */}
            <div className="border-2 border-emerald-200 rounded-xl p-4 bg-emerald-50/20">
              <p className="text-sm font-semibold text-emerald-700 mb-2">
                方案 2：React 19 的 use() Hook（推荐）
              </p>
              <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`// page.tsx (Server Component)
export default function Page() {
  // 创建 Promise 但不 await
  const dataPromise = fetch("/api/data").then(r => r.json());

  return (
    <Suspense fallback={<p>加载中...</p>}>
      <ClientComponent dataPromise={dataPromise} />
    </Suspense>
  );
}

// ClientComponent.tsx (Client Component)
"use client";
import { use } from "react";

export default function ClientComponent({
  dataPromise,
}: {
  dataPromise: Promise<{ message: string }>;
}) {
  const data = use(dataPromise);  // 在 Client 中"消费" Promise
  return <p>{data.message}</p>;
}`}
              </pre>
            </div>

            {/* 方案 3 */}
            <div className="border-2 border-emerald-200 rounded-xl p-4 bg-emerald-50/20">
              <p className="text-sm font-semibold text-emerald-700 mb-2">
                方案 3：在 Server Component 中获取后传递
              </p>
              <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`// page.tsx (Server Component) — 推荐！
export default async function Page() {
  const data = await fetch("/api/data").then(r => r.json());

  // 将已获取的数据作为 props 传给 Client Component
  return <InteractiveChart data={data} />;
}

// InteractiveChart.tsx (Client Component)
"use client";
export default function InteractiveChart({ data }) {
  // data 已经是解析好的对象，无需异步操作
  const [filter, setFilter] = useState("all");
  return <div>...</div>;
}`}
              </pre>
            </div>
          </div>
        </div>

        {/* 实时演示 */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-stone-600 mb-3">实时演示</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-stone-500 mb-2">async Server Component（正常工作）</p>
              <SlowDataComponent />
            </div>
            <div>
              <p className="text-xs text-stone-500 mb-2">Client Component 用 useEffect 获取数据</p>
              <AsyncClientDemo />
            </div>
          </div>
        </div>

        {/* 总结 */}
        <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-4">
          <h3 className="text-sm font-semibold text-amber-700 mb-2">一句话总结</h3>
          <p className="text-sm text-stone-600 leading-relaxed">
            <strong>Server Component</strong> 在服务端执行一次就结束，天然支持 async/await。
            <strong>Client Component</strong> 需要在浏览器中反复 re-render，
            React 的渲染机制要求组件函数同步返回 JSX，所以不能是 async。
            替代方案是用 <code className="bg-stone-200/60 px-1 rounded text-xs">useEffect</code>、
            <code className="bg-stone-200/60 px-1 rounded text-xs">use()</code> Hook 或从
            Server Component 传递已获取的数据。
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* Part 2: "use client" 边界传播 */}
      {/* ============================================================ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-stone-700 border-b border-stone-200/60 pb-2">
          Part 2：理解 &quot;use client&quot; 边界传播
        </h2>

        {/* 核心概念 */}
        <div className="bg-orange-50/60 border border-orange-200 rounded-xl p-5 mb-6">
          <p className="text-sm text-orange-700 font-bold mb-2">核心规则</p>
          <p className="text-sm text-stone-600 leading-relaxed">
            一旦文件顶部标记了 <code className="bg-orange-100 px-1.5 rounded text-xs font-bold">&quot;use client&quot;</code>，
            该文件中 <strong>import 的所有模块</strong>都会被视为客户端代码的一部分——
            即使那些模块自身没有 &quot;use client&quot; 指令。
            这意味着你<strong>不需要</strong>为每个面向客户端的组件都添加该指令。
          </p>
        </div>

        {/* 视觉化 import 树 */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4 text-stone-600">
            &quot;use client&quot; 是一道分界线，不是一个标签
          </h3>
          <pre className="bg-stone-800 text-stone-300 rounded-xl p-4 text-sm overflow-x-auto leading-relaxed mb-4">
{`组件 import 树：

┌─────────────────────────────────────────────────────────────┐
│  🖥️  服务端领地 (Server)                                    │
│                                                             │
│  page.tsx (Server Component，无指令)                        │
│    ├── import Header    → Header.tsx  (Server Component)    │
│    ├── import Footer    → Footer.tsx  (Server Component)    │
│    │                                                        │
│    └── import Dashboard → Dashboard.tsx                     │
│         ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓  │
│         ┃ "use client"  ← 这里就是边界线！                ┃  │
│  ═══════╋═══════════════════════════════════════════════╋══│
│         ┃ 🌐 客户端领地 (Client)                        ┃  │
│         ┃                                               ┃  │
│         ┃ Dashboard.tsx  ← 有 "use client"              ┃  │
│         ┃   ├── import Chart     → Chart.tsx    ← 无指令 ┃  │
│         ┃   ├── import Sidebar   → Sidebar.tsx  ← 无指令 ┃  │
│         ┃   └── import utils     → utils.ts     ← 无指令 ┃  │
│         ┃                                               ┃  │
│         ┃   ↑ 这三个都没有 "use client"，但因为被       ┃  │
│         ┃     Dashboard import 了，所以自动成为客户端代码 ┃  │
│         ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛  │
└─────────────────────────────────────────────────────────────┘`}
          </pre>
        </div>

        {/* 代码示例 */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-stone-600 mb-3">具体例子</h3>
          <div className="space-y-4">
            {/* 入口文件 */}
            <div className="border-2 border-orange-200 rounded-xl p-4 bg-orange-50/20">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-orange-400 text-white text-xs font-bold px-2 py-0.5 rounded">
                  入口
                </span>
                <span className="text-sm text-stone-600 font-semibold">
                  Dashboard.tsx — 标记了 &quot;use client&quot;
                </span>
              </div>
              <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`"use client";  // ← 边界在这里

import Chart from "./Chart";       // Chart 没有 "use client"
import Sidebar from "./Sidebar";   // Sidebar 没有 "use client"
import { formatDate } from "./utils"; // utils 没有 "use client"

export default function Dashboard() {
  const [filter, setFilter] = useState("week");
  return (
    <div>
      <Sidebar onFilter={setFilter} />  {/* 可以传函数！因为都在客户端 */}
      <Chart data={...} />
      <p>{formatDate(new Date())}</p>
    </div>
  );
}`}
              </pre>
            </div>

            {/* 子组件 */}
            <div className="border-2 border-stone-200 rounded-xl p-4 bg-stone-50/20">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-stone-500 text-white text-xs font-bold px-2 py-0.5 rounded">
                  子组件
                </span>
                <span className="text-sm text-stone-600 font-semibold">
                  Chart.tsx — 没有 &quot;use client&quot;，但仍然是客户端组件
                </span>
              </div>
              <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`// Chart.tsx
// 注意：没有 "use client" 指令！
// 但因为被 Dashboard.tsx (有 "use client") import 了，
// 所以它会被打包到客户端 bundle 中。

import { useState } from "react";  // ← 可以用 Hooks！

export default function Chart({ data }) {
  const [hoveredBar, setHoveredBar] = useState(null);
  // 这完全合法，因为 Chart 实际运行在客户端
  return <div onMouseEnter={() => setHoveredBar(0)}>...</div>;
}`}
              </pre>
            </div>
          </div>
        </div>

        {/* 核心理解 */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4 text-stone-600">
            怎么理解这个机制？
          </h3>
          <div className="space-y-3">
            <div className="border-l-4 border-purple-400 bg-purple-50/30 rounded-r-lg p-4">
              <p className="text-sm text-stone-600 font-semibold mb-2">
                1. &quot;use client&quot; 是一个<em>入口标记</em>，不是<em>组件标签</em>
              </p>
              <p className="text-xs text-stone-500 leading-relaxed">
                它告诉打包器（Webpack/Turbopack）：&quot;从这个文件开始，以及它 import 的所有东西，
                都需要打包到发送给浏览器的 JavaScript bundle 中。&quot;
                它划定的是<strong>服务端代码和客户端代码之间的边界</strong>。
              </p>
            </div>
            <div className="border-l-4 border-purple-400 bg-purple-50/30 rounded-r-lg p-4">
              <p className="text-sm text-stone-600 font-semibold mb-2">
                2. 就像 JavaScript 的 import 链
              </p>
              <p className="text-xs text-stone-500 leading-relaxed">
                想象打包器从 &quot;use client&quot; 文件出发，沿着所有 import 路径走一遍。
                走到的每一个文件，无论它有没有 &quot;use client&quot; 指令，
                都会被<strong>包含在客户端 bundle 中</strong>。
                这和普通的模块打包逻辑完全一致——只是起点由 &quot;use client&quot; 决定。
              </p>
            </div>
            <div className="border-l-4 border-purple-400 bg-purple-50/30 rounded-r-lg p-4">
              <p className="text-sm text-stone-600 font-semibold mb-2">
                3. 不加 &quot;use client&quot; ≠ 一定是 Server Component
              </p>
              <p className="text-xs text-stone-500 leading-relaxed">
                一个文件是 Server Component 还是 Client Component，
                取决于<strong>谁 import 了它</strong>：
              </p>
              <ul className="text-xs text-stone-500 mt-2 space-y-1 ml-4">
                <li className="flex items-start gap-1.5">
                  <span className="text-green-500 mt-0.5">●</span>
                  如果被 Server Component import → 它是 Server Component
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-orange-500 mt-0.5">●</span>
                  如果被 Client Component import → 它是 Client Component
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-blue-500 mt-0.5">●</span>
                  同一个文件可以在不同场景下扮演不同角色！（但通常不推荐）
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 实际推论 */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4 text-stone-600">
            实际推论：何时需要写 &quot;use client&quot;？
          </h3>
          <div className="overflow-x-auto rounded-xl border border-stone-200/60">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-stone-100/60">
                  <th className="text-left p-3 font-semibold text-stone-600 border-b border-stone-200/60">
                    场景
                  </th>
                  <th className="text-center p-3 font-semibold text-stone-600 border-b border-stone-200/60">
                    需要 &quot;use client&quot;？
                  </th>
                  <th className="text-left p-3 font-semibold text-stone-600 border-b border-stone-200/60">
                    原因
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white/40 text-xs">
                <tr className="border-b border-stone-100">
                  <td className="p-3 text-stone-600">
                    组件 A 使用 useState，被 Server Component 直接引入
                  </td>
                  <td className="p-3 text-center text-orange-500 font-bold">需要</td>
                  <td className="p-3 text-stone-500">
                    A 是从服务端进入客户端的边界入口
                  </td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="p-3 text-stone-600">
                    组件 B 使用 onClick，被有 &quot;use client&quot; 的组件 A import
                  </td>
                  <td className="p-3 text-center text-green-500 font-bold">不需要</td>
                  <td className="p-3 text-stone-500">
                    B 已经通过 A 的 import 链进入客户端 bundle
                  </td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="p-3 text-stone-600">
                    工具函数 utils.ts，被客户端组件 import
                  </td>
                  <td className="p-3 text-center text-green-500 font-bold">不需要</td>
                  <td className="p-3 text-stone-500">
                    会自动被打包进客户端 bundle
                  </td>
                </tr>
                <tr>
                  <td className="p-3 text-stone-600">
                    组件 C 使用 useRouter，被另一个使用 useState 但没有 &quot;use client&quot; 的组件 D import，
                    而 D 被 Server Component import
                  </td>
                  <td className="p-3 text-center text-red-500 font-bold">D 需要!</td>
                  <td className="p-3 text-stone-500">
                    D 是从服务端到客户端的实际边界点，必须标记
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 常见误区 */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4 text-stone-600">
            常见误区
          </h3>
          <div className="space-y-4">
            <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
              <p className="text-sm text-red-600 font-semibold mb-2">
                误区 1：给每个客户端组件都加 &quot;use client&quot;
              </p>
              <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`// ❌ 过度标记 — 没有必要
// Button.tsx
"use client";          // 不需要！
export function Button() { ... }

// Input.tsx
"use client";          // 不需要！
export function Input() { ... }

// Form.tsx
"use client";          // ← 只需要在入口文件写一次
import { Button } from "./Button";
import { Input } from "./Input";
export function Form() {
  const [val, setVal] = useState("");
  return <form><Input /><Button /></form>;
}

// ✅ 正确做法：只在 Form.tsx 写 "use client"
// Button 和 Input 因为被 Form import，自动成为客户端代码`}
              </pre>
              <p className="text-xs text-stone-500 mt-2">
                过度标记虽然不会报错，但表达了错误的心智模型，并且让代码更难维护。
              </p>
            </div>

            <div className="bg-red-50/60 border border-red-200 rounded-xl p-4">
              <p className="text-sm text-red-600 font-semibold mb-2">
                误区 2：认为 &quot;use client&quot; 只影响当前文件
              </p>
              <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`// ❌ 错误理解
"use client";

// 以为只有 Dashboard 是客户端组件，
// 但实际上 HeavyServerLogic 也被拉进了客户端！
import { HeavyServerLogic } from "./server-stuff";
//         ↑ 这个文件里可能有数据库查询、fs 操作等，
//           全部被打包到浏览器端，导致：
//           1. 运行时报错（fs/db 在浏览器不可用）
//           2. 客户端 bundle 体积暴增
//           3. 敏感逻辑暴露

export default function Dashboard() {
  const data = HeavyServerLogic();  // 💥
  // ...
}`}
              </pre>
            </div>

            <div className="bg-green-50/60 border border-green-200 rounded-xl p-4">
              <p className="text-sm text-green-600 font-semibold mb-2">
                正确理解：&quot;use client&quot; 的影响范围
              </p>
              <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`"use client" 的影响 = 该文件 + 该文件 import 的所有文件
                      + 那些文件 import 的所有文件
                      + ...（递归直到 import 链的末端）

唯一的"逃生通道"：通过 props (children/render props) 传入的 JSX
→ 这些 JSX 在父级（Server Component）中已经渲染好了
→ 不经过 import 链，所以不受 "use client" 边界影响
→ 这就是"甜甜圈模式"的原理！`}
              </pre>
            </div>
          </div>
        </div>

        {/* 最佳实践总结 */}
        <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-blue-700 mb-3">最佳实践总结</h3>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <span className="text-blue-500 font-bold mt-0.5">1.</span>
              <p className="text-sm text-stone-600">
                <strong>将 &quot;use client&quot; 尽量下推到组件树的叶子节点</strong>。
                只在真正需要交互的最小组件上标记，让更多组件保持在服务端。
              </p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-blue-500 font-bold mt-0.5">2.</span>
              <p className="text-sm text-stone-600">
                <strong>每个 &quot;use client&quot; 入口只需标记一次</strong>。
                它 import 的子组件和工具函数会自动成为客户端代码。
              </p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-blue-500 font-bold mt-0.5">3.</span>
              <p className="text-sm text-stone-600">
                <strong>避免在 &quot;use client&quot; 文件中 import 纯服务端逻辑</strong>。
                数据库操作、文件系统访问、密钥等不应出现在客户端 import 链中。
              </p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-blue-500 font-bold mt-0.5">4.</span>
              <p className="text-sm text-stone-600">
                <strong>用 children/props 跨越边界</strong>。
                需要在 Client 容器中嵌入 Server 内容时，使用甜甜圈模式。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 决策流程图 */}
      {/* ============================================================ */}
      <section>
        <h2 className="text-xl font-semibold mb-4 text-stone-600">
          需要加 &quot;use client&quot; 吗？决策流程
        </h2>
        <pre className="bg-stone-800 text-stone-300 rounded-xl p-4 text-sm overflow-x-auto leading-relaxed">
{`你的文件...

├─ 使用了 useState / useEffect / useRef 等 Hooks？
│   ├─ 是，且被 Server Component 直接 import
│   │   └─ ✅ 加 "use client"
│   └─ 是，但被另一个已标记 "use client" 的文件 import
│       └─ ❌ 不需要加（已经在客户端边界内）
│
├─ 使用了 onClick / onChange 等事件处理？
│   ├─ 是，且是 import 链的入口
│   │   └─ ✅ 加 "use client"
│   └─ 是，但已在客户端 import 链内
│       └─ ❌ 不需要加
│
├─ 是纯展示组件（无交互、无 Hooks）？
│   └─ ❌ 不需要加（保持为 Server Component）
│
└─ 是工具函数 / 常量 / 类型定义？
    └─ ❌ 不需要加（被谁 import 就跟谁走）`}
        </pre>
      </section>
    </div>
  );
}
