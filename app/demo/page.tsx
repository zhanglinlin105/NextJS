import Link from "next/link";

export default function DemoPage() {
  return (
    <div className="border-2 border-emerald-200 rounded-lg p-4 bg-emerald-50/25">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-emerald-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          page.tsx
        </span>
        <span className="text-xs reading-caption">
          /demo/page.tsx — 实际页面内容
        </span>
      </div>

      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold mb-2 reading-strong">
            你正在看到的嵌套层级
          </h2>
          <p className="text-sm reading-subtitle mb-3">
            观察本页面的彩色边框。每个边框代表一个特殊文件的渲染层级，
            从外到内的顺序正是 Next.js 的渲染嵌套顺序：
          </p>
          <ol className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <span className="w-3 h-3 bg-blue-300 rounded-sm shrink-0" />
              <strong className="reading-strong">layout.tsx</strong>
              <span className="reading-caption">— 最外层，包裹所有内容，导航时不重新渲染
                → <Link href="/nesting" className="text-accent hover:underline">嵌套布局演示</Link>
              </span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-3 h-3 bg-purple-300 rounded-sm shrink-0" />
              <strong className="reading-strong">template.tsx</strong>
              <span className="reading-caption">— 第二层，每次导航重新挂载（注意挂载时间变化）</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-3 h-3 bg-rose-300 rounded-sm shrink-0" />
              <strong className="reading-strong">error.tsx</strong>
              <span className="reading-caption">— 第三层（隐藏），出错时替代子组件显示</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-3 h-3 bg-amber-300 rounded-sm shrink-0" />
              <strong className="reading-strong">loading.tsx</strong>
              <span className="reading-caption">— 第四层（隐藏），本质是{" "}
                <code className="bg-[var(--code-inline-bg)] px-1 rounded text-xs">{"<Suspense>"}</code> 语法糖
                → <Link href="/streaming" className="text-accent hover:underline">Streaming 详解</Link>
              </span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-3 h-3 bg-orange-300 rounded-sm shrink-0" />
              <strong className="reading-strong">not-found.tsx</strong>
              <span className="reading-caption">— 第五层（隐藏），调用 notFound() 时显示</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-3 h-3 bg-emerald-300 rounded-sm shrink-0" />
              <strong className="reading-strong">page.tsx</strong>
              <span className="reading-caption">— 最内层，你正在看的实际内容</span>
            </li>
          </ol>
        </div>

        <div className="demo-surface">
          <h3 className="font-semibold text-sm mb-2 reading-strong">试一试</h3>
          <ul className="text-sm reading-subtitle space-y-1.5">
            <li>
              1. 点击上方导航链接在不同页面间切换，观察 template.tsx 的
              <strong className="reading-strong">挂载时间</strong>是否变化（layout 不变，template 每次都变）
            </li>
            <li>
              2. 点击「文章 #2 (慢加载)」查看{" "}
              <strong className="reading-strong">loading.tsx</strong> 的加载状态
            </li>
            <li>
              3. 点击「触发错误」查看{" "}
              <strong className="reading-strong">error.tsx</strong> 错误边界
            </li>
            <li>
              4. 点击「触发 Not Found」查看{" "}
              <strong className="reading-strong">not-found.tsx</strong>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
