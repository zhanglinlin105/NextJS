import Link from "next/link";
import Composition from "../Composition";
import ServerInfo from "../ServerInfo";

export default function CompositionPage() {
  return (
    <div className="py-8 px-6">
      <h1 className="text-3xl font-bold mb-2 text-stone-700">
        组合模式 (Composition Pattern)
      </h1>
      <p className="text-stone-400 mb-8">
        学习如何在客户端组件中正确使用服务端组件 —— &quot;甜甜圈模式&quot;
      </p>

      {/* 核心问题 */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4 text-stone-600">
          为什么需要组合模式？
        </h2>
        <div className="bg-white/40 rounded-xl p-5 border border-stone-200/60">
          <p className="text-sm text-stone-500 leading-relaxed mb-4">
            在 Client Component 中<strong className="text-red-500">不能直接 import</strong>{" "}
            一个 Server Component。这是因为一旦组件被标记为{" "}
            <code className="bg-stone-200/60 px-1.5 rounded text-xs">&quot;use client&quot;</code>，
            它 import 的所有子模块都会被包含在客户端 bundle 中，失去了服务端组件的优势。
          </p>

          {/* 错误方式 */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-red-400 text-white text-xs font-bold px-2 py-0.5 rounded">
                错误
              </span>
              <span className="text-sm text-stone-600 font-semibold">
                在 Client Component 中 import Server Component
              </span>
            </div>
            <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`"use client";

// 错误！ServerInfo 会被拉入客户端 bundle
import ServerInfo from "./ServerInfo";

export default function ClientWrapper() {
  const [show, setShow] = useState(true);
  return (
    <div>
      <button onClick={() => setShow(!show)}>切换</button>
      {show && <ServerInfo />}  {/* 变成了客户端渲染 */}
    </div>
  );
}`}
            </pre>
          </div>

          {/* 正确方式 */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded">
                正确
              </span>
              <span className="text-sm text-stone-600 font-semibold">
                通过 children prop 传入 Server Component
              </span>
            </div>
            <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`// Composition.tsx (Client Component)
"use client";

export default function Composition({ children }) {
  const [show, setShow] = useState(true);
  return (
    <div>
      <button onClick={() => setShow(!show)}>切换</button>
      {show && children}  {/* children 仍然是服务端渲染的 */}
    </div>
  );
}

// page.tsx (Server Component)
import Composition from "./Composition";
import ServerInfo from "./ServerInfo";

export default function Page() {
  return (
    <Composition>        {/* 客户端组件作为容器 */}
      <ServerInfo />     {/* 服务端组件通过 children 传入 */}
    </Composition>
  );
}`}
            </pre>
          </div>
        </div>
      </section>

      {/* 甜甜圈模式图示 */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4 text-stone-600">
          <span className="inline-block w-3 h-3 bg-blue-500 rounded-sm mr-2" />
          甜甜圈模式 (Donut Pattern)
        </h2>
        <p className="text-sm text-stone-500 mb-4">
          想象一个甜甜圈：外层（面包）是 Client Component，内层（填馅）是 Server Component。
          Client Component 包裹 Server Component，但不直接 import 它。
        </p>
        <pre className="bg-stone-800 text-stone-300 rounded-xl p-4 text-sm overflow-x-auto leading-relaxed mb-4">
{`┌─────────────────────────────────────────────┐
│  Page (Server Component)                    │
│  ┌───────────────────────────────────────┐   │
│  │  Composition (Client Component)       │   │
│  │  - 可以使用 useState, onClick 等      │   │
│  │  ┌─────────────────────────────────┐  │   │
│  │  │  children (Server Component)    │  │   │
│  │  │  - 在服务端渲染                  │  │   │
│  │  │  - 不增加 JS 体积               │  │   │
│  │  │  - 可以访问服务端资源            │  │   │
│  │  └─────────────────────────────────┘  │   │
│  └───────────────────────────────────────┘   │
└─────────────────────────────────────────────┘`}
        </pre>
      </section>

      {/* 实际演示 */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4 text-stone-600">
          实际演示
        </h2>
        <p className="text-sm text-stone-500 mb-4">
          下面是组合模式的实际效果：
          <code className="bg-blue-100 px-1.5 rounded text-xs mx-1">Composition</code>
          (客户端组件) 通过 children 接收
          <code className="bg-green-100 px-1.5 rounded text-xs mx-1">ServerInfo</code>
          (服务端组件)。点击「折叠/展开」按钮，观察客户端组件如何控制服务端组件的显示。
        </p>

        {/* 组合模式实例 */}
        <Composition>
          <ServerInfo />
        </Composition>
      </section>

      {/* 渲染边界说明 */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4 text-stone-600">
          &quot;use client&quot; 边界规则
        </h2>
        <div className="space-y-3">
          <div className="border-l-4 border-orange-400 bg-orange-50/30 rounded-r-lg p-4">
            <p className="text-sm text-stone-600 font-semibold mb-1">
              规则 1：&quot;use client&quot; 创建一个边界
            </p>
            <p className="text-xs text-stone-500">
              一旦一个文件标记了 &quot;use client&quot;，该文件及其所有 import 的模块都将成为客户端代码
            </p>
          </div>
          <div className="border-l-4 border-orange-400 bg-orange-50/30 rounded-r-lg p-4">
            <p className="text-sm text-stone-600 font-semibold mb-1">
              规则 2：不能在 Client Component 中 import Server Component
            </p>
            <p className="text-xs text-stone-500">
              但可以通过 children 或其他 ReactNode 类型的 props 将 Server Component 传入
            </p>
          </div>
          <div className="border-l-4 border-green-400 bg-green-50/30 rounded-r-lg p-4">
            <p className="text-sm text-stone-600 font-semibold mb-1">
              规则 3：Server Component 可以 import Client Component
            </p>
            <p className="text-xs text-stone-500">
              这是最常见的方式 —— 在服务端组件页面中引入需要交互的客户端组件
            </p>
          </div>
          <div className="border-l-4 border-blue-400 bg-blue-50/30 rounded-r-lg p-4">
            <p className="text-sm text-stone-600 font-semibold mb-1">
              规则 4：Props 必须可序列化
            </p>
            <p className="text-xs text-stone-500">
              从 Server Component 传递到 Client Component 的 props 必须是 JSON 可序列化的值。
              不能传递函数、类实例等。但 children (JSX) 是可以传递的！
            </p>
          </div>
        </div>
      </section>

      {/* 完整代码 */}
      <section>
        <h2 className="text-xl font-semibold mb-4 text-stone-600">本页面的完整结构</h2>
        <pre className="bg-stone-800 text-stone-300 rounded-xl p-4 text-sm overflow-x-auto leading-relaxed">
{`app/client-server/
├── page.tsx              ← Server Component（主页面）
│                            可以 import 和渲染 Client + Server 组件
├── Counter.tsx           ← Client Component ("use client")
│                            使用 useState, useEffect, onClick
├── ServerInfo.tsx        ← Server Component（无指令）
│                            访问 process.env, Node.js API
├── Composition.tsx       ← Client Component ("use client")
│                            通过 children 接收 Server Component
└── composition/
    └── page.tsx          ← Server Component（本页面）
                             演示 <Composition><ServerInfo /></Composition>`}
        </pre>
      </section>
    </div>
  );
}
