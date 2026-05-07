import Link from "next/link";
import Counter from "./Counter";
import ServerInfo from "./ServerInfo";

export default function ClientServerPage() {
  return (
    <div className="gh-prose">
      <h1>Client vs Server Components</h1>
      <p style={{ color: "var(--text-secondary)" }}>
        理解 Next.js App Router 中服务端组件与客户端组件的区别、使用场景和组合模式
      </p>

      {/* 核心概念 */}
      <h2>核心概念</h2>
      <p>
        在 Next.js App Router 中，所有组件<strong>默认都是服务端组件 (Server Components)</strong>。
        只有在文件顶部添加 <code>&quot;use client&quot;</code> 指令的组件才是客户端组件。
        这是 React Server Components (RSC) 架构的核心设计。
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
        <div className="gh-tip-success gh-tip">
          <p style={{ fontWeight: 600, marginBottom: "0.25rem", color: "var(--success-text)" }}>
            Server Component (默认)
          </p>
          <p style={{ fontSize: "13px", margin: 0, color: "var(--text-secondary)" }}>
            无需指令，在服务器上渲染，不增加客户端 JS 体积
          </p>
        </div>
        <div className="gh-tip-warning gh-tip">
          <p style={{ fontWeight: 600, marginBottom: "0.25rem", color: "var(--warning-text)" }}>
            Client Component
          </p>
          <p style={{ fontSize: "13px", margin: 0, color: "var(--text-secondary)" }}>
            需要 <code>&quot;use client&quot;</code> 指令，可使用 Hooks 和事件处理
          </p>
        </div>
      </div>

      {/* 服务端组件 Demo */}
      <h2>服务端组件演示</h2>
      <p>
        下面的组件是服务端组件，它可以直接访问 Node.js 环境变量和服务端 API。
        这些数据在服务端渲染时获取，浏览器端无法直接访问。
      </p>
      <ServerInfo />

      {/* 客户端组件 Demo */}
      <h2>客户端组件演示</h2>
      <p>
        下面的组件是客户端组件，使用了 <code>useState</code> 和 <code>useEffect</code> Hooks。
        只有客户端组件才能使用 Hooks 和绑定事件处理函数。
      </p>
      <Counter />

      {/* 对比表格 */}
      <h2>对比：何时使用哪种组件？</h2>
      <table>
        <thead>
          <tr>
            <th>功能 / 场景</th>
            <th style={{ textAlign: "center" }}>Server Component</th>
            <th style={{ textAlign: "center" }}>Client Component</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["获取数据 (fetch / DB)", "推荐", "可以 (useEffect)"],
            ["访问后端资源 (env / fs)", "直接访问", "不可以"],
            ["使用 Hooks (useState 等)", "不可以", "必须使用"],
            ["事件处理 (onClick 等)", "不可以", "必须使用"],
            ["浏览器 API (window 等)", "不可以", "可以"],
            ["减少 JS 体积", "零 JS", "增加体积"],
            ["SEO 友好", "天然支持", "需要 SSR"],
            ["流式渲染 (Streaming)", "支持", "有限支持"],
          ].map(([feature, server, client]) => (
            <tr key={feature}>
              <td>{feature}</td>
              <td style={{ textAlign: "center" }}>{server}</td>
              <td style={{ textAlign: "center" }}>{client}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 深入学习入口 */}
      <h2>深入学习</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.75rem" }}>
        <Link href="/client-server/composition" className="hover-lift" style={{ display: "block", padding: "1rem", borderRadius: "6px", textDecoration: "none" }}>
          <p style={{ fontWeight: 600, fontSize: "14px", marginBottom: "0.25rem", color: "var(--text-heading)" }}>
            组合模式
          </p>
          <p style={{ fontSize: "12px", color: "var(--text-secondary)", margin: 0 }}>
            甜甜圈模式：如何在 Client 组件中嵌入 Server 组件
          </p>
        </Link>
        <Link href="/client-server/async-boundary" className="hover-lift" style={{ display: "block", padding: "1rem", borderRadius: "6px", textDecoration: "none" }}>
          <p style={{ fontWeight: 600, fontSize: "14px", marginBottom: "0.25rem", color: "var(--text-heading)" }}>
            async 限制 & 边界传播
          </p>
          <p style={{ fontSize: "12px", color: "var(--text-secondary)", margin: 0 }}>
            为什么 Client Component 不能 async？&quot;use client&quot; 边界如何传播？
          </p>
        </Link>
        <Link href="/client-server/params-searchparams" className="hover-lift" style={{ display: "block", padding: "1rem", borderRadius: "6px", textDecoration: "none" }}>
          <p style={{ fontWeight: 600, fontSize: "14px", marginBottom: "0.25rem", color: "var(--text-heading)" }}>
            params & searchParams
          </p>
          <p style={{ fontSize: "12px", color: "var(--text-secondary)", margin: 0 }}>
            Next.js 16 重大变化：它们都变成了 Promise
          </p>
        </Link>
      </div>

      {/* 最佳实践 */}
      <h2>最佳实践</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <div className="gh-tip-success gh-tip">
          <p style={{ fontWeight: 600, marginBottom: "0.25rem", color: "var(--text-heading)" }}>
            1. 默认使用 Server Component
          </p>
          <p style={{ fontSize: "13px", margin: 0, color: "var(--text-secondary)" }}>
            只有需要交互或使用 Hooks 时才添加 <code>&quot;use client&quot;</code>，保持组件树的服务端渲染范围尽可能大
          </p>
        </div>
        <div className="gh-tip-success gh-tip">
          <p style={{ fontWeight: 600, marginBottom: "0.25rem", color: "var(--text-heading)" }}>
            2. 将 &quot;use client&quot; 边界下推
          </p>
          <p style={{ fontSize: "13px", margin: 0, color: "var(--text-secondary)" }}>
            尽量让 <code>&quot;use client&quot;</code> 出现在组件树的叶子节点，而非根部。
            例如：将交互按钮提取为独立的客户端组件，而非将整个页面标记为客户端组件
          </p>
        </div>
        <div className="gh-tip">
          <p style={{ fontWeight: 600, marginBottom: "0.25rem", color: "var(--text-heading)" }}>
            3. 使用组合模式传递服务端组件
          </p>
          <p style={{ fontSize: "13px", margin: 0, color: "var(--text-secondary)" }}>
            通过 <code>children</code> 或其他 props 将 Server Component 传入 Client Component，
            而不是在 Client Component 中直接 import Server Component
          </p>
        </div>
        <div className="gh-tip-warning gh-tip">
          <p style={{ fontWeight: 600, marginBottom: "0.25rem", color: "var(--text-heading)" }}>
            4. 注意序列化边界
          </p>
          <p style={{ fontSize: "13px", margin: 0, color: "var(--text-secondary)" }}>
            从 Server Component 传递给 Client Component 的 props 必须是可序列化的
            （字符串、数字、布尔值、数组、普通对象）。不能传递函数、类实例、Date 对象等
          </p>
        </div>
      </div>

      {/* 决策流程图 */}
      <h2>决策流程</h2>
      <pre><code>{`你的组件需要...

├─ 用户交互？（onClick, onChange, onSubmit...）
│   └─ 是 → 使用 Client Component ("use client")
│
├─ React Hooks？（useState, useEffect, useRef...）
│   └─ 是 → 使用 Client Component ("use client")
│
├─ 浏览器 API？（window, document, localStorage...）
│   └─ 是 → 使用 Client Component ("use client")
│
├─ 直接获取数据？（fetch, DB query, 读文件...）
│   └─ 是 → 使用 Server Component（默认）
│
├─ 访问敏感数据？（API keys, tokens...）
│   └─ 是 → 使用 Server Component（默认）
│
└─ 仅展示 UI？（静态内容、无交互...）
    └─ 是 → 使用 Server Component（默认）`}</code></pre>
    </div>
  );
}
