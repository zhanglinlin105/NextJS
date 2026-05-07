import { Suspense } from "react";
import Link from "next/link";
import {
  FastComponent,
  MediumComponent,
  SlowComponent,
  SkeletonCard,
} from "../components";

export default function StreamingDemoPage() {
  const renderTime = new Date().toLocaleString("zh-CN", {
    timeZone: "Asia/Shanghai",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    fractionalSecondDigits: 3,
  });

  return (
    <div className="border-2 border-emerald-200 rounded-lg p-4 bg-emerald-50/20">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-emerald-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          page.tsx
        </span>
        <span className="text-xs text-stone-400">
          /streaming/demo/page.tsx — 交互式 Streaming 演示
        </span>
      </div>

      <h2 className="text-lg font-semibold mb-2 text-stone-700">
        Streaming 交互式演示
      </h2>

      {/* 页面渲染时间 */}
      <div className="bg-sky-50/60 border border-sky-200/60 rounded-lg p-3 mb-4">
        <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-stone-500">
          <span>
            页面框架渲染时间：
            <strong className="text-sky-600">{renderTime}</strong>
          </span>
        </div>
        <p className="text-xs text-stone-400 mt-1">
          这个时间戳代表静态外壳（Static Shell）的渲染时刻。
          下方的三个组件会在不同时间流式加载，对比它们的完成时间即可看到 Streaming 效果。
        </p>
      </div>

      {/* 说明 */}
      <div className="bg-amber-50/60 border border-amber-200/60 rounded-lg p-3 mb-4">
        <h4 className="text-xs font-semibold text-amber-600 mb-1">
          观察要点
        </h4>
        <ul className="text-xs text-stone-500 space-y-1">
          <li>
            1. 页面框架和导航<strong>立即</strong>出现（Static Shell）
          </li>
          <li>
            2. 三个骨架屏<strong>立即</strong>出现（Suspense Fallback）
          </li>
          <li>
            3. <strong className="text-green-600">绿色组件</strong>在 ~0.5s 后出现（替换第一个骨架屏）
          </li>
          <li>
            4. <strong className="text-amber-600">橙色组件</strong>在 ~2s 后出现（替换第二个骨架屏）
          </li>
          <li>
            5. <strong className="text-rose-600">红色组件</strong>在 ~4s 后出现（替换最后一个骨架屏）
          </li>
          <li>
            6. 对比每个组件显示的时间戳，它们确实在不同时刻完成！
          </li>
        </ul>
      </div>

      {/* 三个流式组件 */}
      <div className="space-y-3 mb-4">
        <div>
          <div className="text-xs text-stone-400 mb-1 flex items-center gap-2">
            <span className="inline-block w-2 h-2 bg-green-400 rounded-full" />
            Suspense Boundary #1 — FastComponent（500ms）
          </div>
          <Suspense fallback={<SkeletonCard label="FastComponent" color="green" />}>
            <FastComponent />
          </Suspense>
        </div>

        <div>
          <div className="text-xs text-stone-400 mb-1 flex items-center gap-2">
            <span className="inline-block w-2 h-2 bg-amber-400 rounded-full" />
            Suspense Boundary #2 — MediumComponent（2000ms）
          </div>
          <Suspense fallback={<SkeletonCard label="MediumComponent" color="amber" />}>
            <MediumComponent />
          </Suspense>
        </div>

        <div>
          <div className="text-xs text-stone-400 mb-1 flex items-center gap-2">
            <span className="inline-block w-2 h-2 bg-rose-400 rounded-full" />
            Suspense Boundary #3 — SlowComponent（4000ms）
          </div>
          <Suspense fallback={<SkeletonCard label="SlowComponent" color="rose" />}>
            <SlowComponent />
          </Suspense>
        </div>
      </div>

      {/* 渲染层级说明 */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">
          本页面的组件层级
        </h3>
        <pre className="bg-stone-800 text-stone-300 rounded-xl p-4 text-xs overflow-x-auto leading-relaxed">
          {`<StreamingLayout>                    ← 立即渲染（Static Shell）
  <Suspense fallback={<Loading />}>  ← loading.tsx 提供的页面级 Suspense
    <StreamingDemoPage>              ← 本页面，立即渲染
      │
      ├─ <Suspense fallback={<SkeletonCard />}>
      │    └─ <FastComponent />      ← 500ms 后流入
      │
      ├─ <Suspense fallback={<SkeletonCard />}>
      │    └─ <MediumComponent />    ← 2000ms 后流入
      │
      └─ <Suspense fallback={<SkeletonCard />}>
           └─ <SlowComponent />      ← 4000ms 后流入
    </StreamingDemoPage>
  </Suspense>
</StreamingLayout>

// 每个 <Suspense> 边界是独立的流式传输点
// 快组件完成后，无需等待慢组件即可发送给浏览器`}
        </pre>
      </div>

      {/* 提示 */}
      <div className="bg-sky-50/60 border border-sky-200/60 rounded-lg p-3 mb-4">
        <h4 className="text-xs font-semibold text-sky-600 mb-1">
          如何验证 Streaming 正在工作？
        </h4>
        <ul className="text-xs text-stone-500 space-y-1">
          <li>
            1. 打开浏览器 DevTools &rarr; Network 面板 &rarr; 选中文档请求
          </li>
          <li>
            2. 查看 Timing 面板中的 "Content Download" 时间，它应该持续约 4 秒
          </li>
          <li>
            3. TTFB（首字节时间）应该很短，说明服务器立即开始发送响应
          </li>
          <li>
            4. 刷新页面观察组件的"完成时间"时间戳，它们之间有明显的时间差
          </li>
        </ul>
      </div>

      {/* 导航 */}
      <div className="flex gap-2">
        <Link
          href="/streaming"
          className="inline-block px-4 py-2 bg-white border border-sky-300 text-sky-600 text-sm rounded-lg hover:bg-sky-50 transition-colors"
        >
          &larr; 回到概念说明
        </Link>
      </div>
    </div>
  );
}
