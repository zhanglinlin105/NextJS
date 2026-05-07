import Link from "next/link";

export default function StreamingPage() {
  return (
    <div className="border-2 border-emerald-200 rounded-lg p-4 bg-emerald-50/20">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-emerald-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          page.tsx
        </span>
        <span className="text-xs text-stone-400">
          /streaming/page.tsx — Streaming & Suspense 概念说明
        </span>
      </div>

      <h2 className="text-lg font-semibold mb-3 text-stone-700">
        Streaming & Suspense 流式渲染
      </h2>

      {/* 什么是 Streaming */}
      <div className="bg-sky-50/60 border border-sky-200/60 rounded-lg p-4 mb-4">
        <h3 className="text-sm font-semibold text-sky-600 mb-2">
          什么是 Streaming（流式渲染）？
        </h3>
        <ul className="text-sm text-stone-500 space-y-1.5">
          <li>
            <strong>传统 SSR</strong>
            ：服务器必须等所有数据准备好后，才能发送完整的 HTML 给浏览器。一个慢查询会阻塞整个页面。
          </li>
          <li>
            <strong>Streaming SSR</strong>
            ：服务器可以把页面拆成多个块（chunks），准备好一块就发送一块。浏览器边收到边渲染。
          </li>
          <li>
            React 的 <code className="bg-stone-100 px-1.5 py-0.5 rounded text-xs">{`<Suspense>`}</code>{" "}
            边界就是每个独立的流式传输点，各边界之间互不阻塞。
          </li>
        </ul>
      </div>

      {/* 为什么重要 */}
      <div className="bg-sky-50/60 border border-sky-200/60 rounded-lg p-4 mb-4">
        <h3 className="text-sm font-semibold text-sky-600 mb-2">
          为什么 Streaming 很重要？
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-white/60 rounded-lg p-3 border border-sky-100">
            <div className="text-sky-500 font-bold text-lg mb-1">TTFB</div>
            <p className="text-xs text-stone-500">
              首字节时间大幅降低：静态外壳（导航、骨架屏）立即发送，不等数据
            </p>
          </div>
          <div className="bg-white/60 rounded-lg p-3 border border-sky-100">
            <div className="text-sky-500 font-bold text-lg mb-1">FCP</div>
            <p className="text-xs text-stone-500">
              首次内容绘制更快：用户立刻看到页面框架和加载状态，而不是白屏
            </p>
          </div>
          <div className="bg-white/60 rounded-lg p-3 border border-sky-100">
            <div className="text-sky-500 font-bold text-lg mb-1">INP</div>
            <p className="text-xs text-stone-500">
              交互响应更好：Suspense 实现选择性水合（selective hydration），分块水合不阻塞主线程
            </p>
          </div>
        </div>
      </div>

      {/* ASCII 图表：传统 vs Streaming */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">
          传统渲染 vs 流式渲染对比
        </h3>
        <pre className="bg-stone-800 text-stone-300 rounded-xl p-4 text-xs overflow-x-auto leading-relaxed">
          {`传统 SSR（阻塞式）
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

服务器:  [====== 获取全部数据 ======][== 生成 HTML ==]
                                                    |
浏览器:  [............ 白屏等待 ............][ 一次性渲染 ]

时间线:  0s ─────────────── 4s ────────── 5s


流式渲染 Streaming SSR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

服务器:  [壳][快组件][──── 中组件 ────][────── 慢组件 ──────]
           ↓    ↓              ↓                    ↓
浏览器:  [壳] → [快] → ─── [中] ──── → ───── [慢] ─────

时间线:  0s    0.5s         2s                4s
         ↑     ↑            ↑                 ↑
       立即    快数据      中等数据          慢数据
       可见    流入        流入              流入`}
        </pre>
      </div>

      {/* 工作原理 */}
      <div className="bg-sky-50/60 border border-sky-200/60 rounded-lg p-4 mb-4">
        <h3 className="text-sm font-semibold text-sky-600 mb-2">
          Streaming 工作原理
        </h3>
        <pre className="bg-white/80 rounded-lg p-3 text-xs text-stone-600 overflow-x-auto leading-relaxed">
          {`┌─────────────────────────────────────────────┐
│  服务器开始渲染                                │
│                                              │
│  1. 发送 Static Shell（静态外壳）               │
│     ├── <html>, <head>, CSS/JS 链接           │
│     ├── Layout（导航栏、侧边栏）                │
│     └── Suspense Fallback（骨架屏/加载指示器）   │
│                                               │
│  2. 异步组件开始并行获取数据                     │
│     ├── FastComponent   → 500ms 后完成          │
│     ├── MediumComponent → 2000ms 后完成         │
│     └── SlowComponent   → 4000ms 后完成         │
│                                               │
│  3. 每个组件完成后，立即流式替换对应的 Fallback    │
│     ├── 0.5s: 快组件 HTML 替换骨架屏 ✓           │
│     ├── 2.0s: 中组件 HTML 替换骨架屏 ✓           │
│     └── 4.0s: 慢组件 HTML 替换骨架屏 ✓           │
└─────────────────────────────────────────────┘`}
        </pre>
      </div>

      {/* loading.tsx vs <Suspense> */}
      <div className="bg-white/50 border border-stone-200/60 rounded-lg p-4 mb-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">
          <Link href="/demo" className="text-blue-500 hover:underline">loading.tsx</Link> vs {`<Suspense>`} 对比
        </h3>
        <p className="text-xs text-stone-400 mb-2">
          loading.tsx 是 Next.js{" "}
          <Link href="/demo" className="text-blue-500 hover:underline">特殊文件</Link>之一，
          Next.js 会自动将其包裹为 Suspense 边界。
          Streaming 中的异步组件需要{" "}
          <Link href="/client-server" className="text-violet-500 hover:underline">Server Component</Link>{" "}
          才能使用 async/await（→{" "}
          <Link href="/client-server/async-boundary" className="text-violet-500 hover:underline">async 限制</Link>）。
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-stone-500">
            <thead>
              <tr className="border-b border-stone-200">
                <th className="text-left py-2 pr-4 text-stone-600">特性</th>
                <th className="text-left py-2 pr-4 text-stone-600">loading.tsx</th>
                <th className="text-left py-2 text-stone-600">{`<Suspense>`}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-stone-100">
                <td className="py-2 pr-4 font-medium">作用范围</td>
                <td className="py-2 pr-4">整个页面</td>
                <td className="py-2">任意组件</td>
              </tr>
              <tr className="border-b border-stone-100">
                <td className="py-2 pr-4 font-medium">使用方式</td>
                <td className="py-2 pr-4">放置文件即可</td>
                <td className="py-2">手动包裹组件</td>
              </tr>
              <tr className="border-b border-stone-100">
                <td className="py-2 pr-4 font-medium">预获取</td>
                <td className="py-2 pr-4">作为即时回退被预获取</td>
                <td className="py-2">默认不预获取</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-medium">适合场景</td>
                <td className="py-2 pr-4">页面所有数据都需等待时</td>
                <td className="py-2">大多数页面，精细控制</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 核心代码示例 */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">
          核心代码模式
        </h3>
        <pre className="bg-stone-800 text-stone-300 rounded-xl p-4 text-xs overflow-x-auto leading-relaxed">
          {`// app/streaming/demo/page.tsx
import { Suspense } from 'react';
import { FastComponent, MediumComponent, SlowComponent } from '../components';

export default function StreamingDemo() {
  return (
    <div>
      <h1>Streaming Demo</h1>

      {/* 每个 Suspense 边界是独立的流式传输点 */}
      <Suspense fallback={<Skeleton label="快速组件" />}>
        <FastComponent />     {/* 500ms 后流入 */}
      </Suspense>

      <Suspense fallback={<Skeleton label="中速组件" />}>
        <MediumComponent />   {/* 2000ms 后流入 */}
      </Suspense>

      <Suspense fallback={<Skeleton label="慢速组件" />}>
        <SlowComponent />     {/* 4000ms 后流入 */}
      </Suspense>
    </div>
  );
}

// 异步 Server Component
async function FastComponent() {
  await new Promise(r => setTimeout(r, 500));
  return <div>快速数据加载完成！</div>;
}`}
        </pre>
      </div>

      {/* 关键概念 */}
      <div className="bg-amber-50/60 border border-amber-200/60 rounded-lg p-3 mb-4">
        <h4 className="text-xs font-semibold text-amber-600 mb-1">
          关键概念
        </h4>
        <ul className="text-xs text-stone-500 space-y-1">
          <li>
            <strong>Static Shell（静态外壳）</strong>：Layout、导航和 Suspense fallback 组成，立即发送给浏览器
          </li>
          <li>
            <strong>Suspense Boundary</strong>：每个 {`<Suspense>`} 都是一个独立的流式传输点，互不阻塞
          </li>
          <li>
            <strong>选择性水合</strong>：React 会优先水合用户正在交互的组件，提升响应速度
          </li>
          <li>
            <strong>HTTP 约束</strong>：一旦开始流式传输，HTTP 状态码（200）已发送，无法更改为 4xx/5xx
          </li>
        </ul>
      </div>

      {/* 跳转到演示 */}
      <Link
        href="/streaming/demo"
        className="inline-block px-4 py-2 bg-sky-400 text-white text-sm rounded-lg hover:bg-sky-500 transition-colors"
      >
        查看交互式演示 &rarr;
      </Link>
    </div>
  );
}
